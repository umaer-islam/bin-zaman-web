<?php

declare(strict_types=1);

final class PaymentsController
{
    public static function index(PDO $pdo, array $session): void
    {
        Auth::requirePermission($session, 'payments.read');
        $limit = max(1, min(100, (int) ($_GET['limit'] ?? 25)));
        $cursor = isset($_GET['cursor']) && is_numeric($_GET['cursor']) ? (int) $_GET['cursor'] : null;

        $where = $cursor ? 'WHERE py.id < :cursor' : '';
        $sql = "SELECT py.*, c.full_name AS client_name, c.client_code, c.phone AS client_phone,
                       c.address AS client_address, c.nid_number AS client_nid, c.referred_by,
                       p.name AS project_name, u.unit_code
                FROM payments py
                JOIN clients c ON c.id = py.client_id
                JOIN project_units u ON u.id = py.unit_id
                JOIN projects p ON p.id = u.project_id
                {$where}
                ORDER BY py.id DESC
                LIMIT " . ($limit + 1);

        $stmt = $pdo->prepare($sql);
        if ($cursor) {
            $stmt->bindValue(':cursor', $cursor, PDO::PARAM_INT);
        }
        $stmt->execute();
        $rows = $stmt->fetchAll();

        $hasMore = count($rows) > $limit;
        if ($hasMore) {
            array_pop($rows);
        }

        Response::json([
            'items' => $rows,
            'next_cursor' => $hasMore && !empty($rows) ? (int) end($rows)['id'] : null,
            'has_more' => $hasMore,
        ]);
    }

    public static function store(PDO $pdo, array $session): void
    {
        Auth::requirePermission($session, 'payments.write');
        $data = Response::body();

        $clientId = (int) ($data['client_id'] ?? 0);
        $unitId = (int) ($data['unit_id'] ?? 0);
        $shareCount = max(1, (int) ($data['share_count'] ?? 1));
        $amount = (float) ($data['amount_bdt'] ?? 0);
        $method = (string) ($data['method'] ?? 'bank_transfer');
        $installmentId = isset($data['installment_id']) && is_numeric($data['installment_id']) ? (int) $data['installment_id'] : null;

        if ($clientId <= 0 || $unitId <= 0 || $amount <= 0) {
            Response::error('client_id, unit_id, and positive amount_bdt are required.', 422);
        }

        $receiptNo = 'BZ-' . date('Ymd') . '-' . strtoupper(bin2hex(random_bytes(2)));

        $pdo->beginTransaction();
        try {
            $unitStmt = $pdo->prepare('SELECT price_bdt FROM project_units WHERE id = :id LIMIT 1');
            $unitStmt->execute([':id' => $unitId]);
            $unit = $unitStmt->fetch();
            if (!$unit) {
                $pdo->rollBack();
                Response::error('Unit not found.', 404);
            }

            $shareTotal = isset($data['share_total_bdt']) && (float) $data['share_total_bdt'] > 0
                ? (float) $data['share_total_bdt']
                : ((float) $unit['price_bdt'] * $shareCount);

            $prevStmt = $pdo->prepare('SELECT COALESCE(SUM(amount_bdt), 0) FROM payments WHERE client_id = :cid AND unit_id = :uid');
            $prevStmt->execute([':cid' => $clientId, ':uid' => $unitId]);
            $prevPaid = (float) $prevStmt->fetchColumn();

            $totalPaidSnapshot = $prevPaid + $amount;
            $totalDueSnapshot = max(0.0, $shareTotal - $totalPaidSnapshot);

            $stmt = $pdo->prepare(
                'INSERT INTO payments (receipt_no, client_id, unit_id, installment_id, share_count, share_total_bdt,
                  amount_bdt, total_paid_snapshot_bdt, total_due_snapshot_bdt, method, reference_no, paid_at, notes, recorded_by)
                 VALUES (:rcpt, :cid, :uid, :iid, :scount, :stotal, :amt, :tpaid, :tdue, :method, :ref, NOW(), :notes, :rec)'
            );
            $stmt->execute([
                ':rcpt' => $receiptNo,
                ':cid' => $clientId,
                ':uid' => $unitId,
                ':iid' => $installmentId,
                ':scount' => $shareCount,
                ':stotal' => $shareTotal,
                ':amt' => $amount,
                ':tpaid' => $totalPaidSnapshot,
                ':tdue' => $totalDueSnapshot,
                ':method' => $method,
                ':ref' => $data['reference_no'] ?? null,
                ':notes' => $data['notes'] ?? null,
                ':rec' => (int) $session['id'],
            ]);

            if ($installmentId !== null) {
                $instStmt = $pdo->prepare('SELECT amount_due_bdt, amount_paid_bdt FROM installments WHERE id = :id FOR UPDATE');
                $instStmt->execute([':id' => $installmentId]);
                if ($inst = $instStmt->fetch()) {
                    $newPaid = (float) $inst['amount_paid_bdt'] + $amount;
                    $newStatus = $newPaid >= (float) $inst['amount_due_bdt'] ? 'paid' : 'partial';
                    $pdo->prepare('UPDATE installments SET amount_paid_bdt = :p, status = :s WHERE id = :id')
                        ->execute([':p' => $newPaid, ':s' => $newStatus, ':id' => $installmentId]);
                }
            }

            $paymentId = (int) $pdo->lastInsertId();
            AuditLog::record($pdo, (int) $session['id'], 'payment_recorded', 'payment', $paymentId, null, [
                'receipt_no' => $receiptNo,
                'amount_bdt' => $amount,
                'total_paid' => $totalPaidSnapshot,
                'total_due' => $totalDueSnapshot,
            ]);
            $pdo->commit();

            Response::json([
                'id' => $paymentId,
                'receipt_no' => $receiptNo,
                'total_paid_snapshot_bdt' => $totalPaidSnapshot,
                'total_due_snapshot_bdt' => $totalDueSnapshot,
            ], 201);
        } catch (Throwable $e) {
            if ($pdo->inTransaction()) {
                $pdo->rollBack();
            }
            Response::error('Failed to record payment: ' . $e->getMessage(), 500);
        }
    }
}
