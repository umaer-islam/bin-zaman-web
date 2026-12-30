<?php

declare(strict_types=1);

final class ProjectsController
{
    public static function index(PDO $pdo, array $session): void
    {
        $rows = $pdo->query(
            'SELECT p.*,
                    SUM(CASE WHEN u.status = "available" THEN 1 ELSE 0 END) AS available_count,
                    SUM(CASE WHEN u.status = "booked" THEN 1 ELSE 0 END) AS booked_count,
                    SUM(CASE WHEN u.status = "sold_saf_kabla" THEN 1 ELSE 0 END) AS sold_count
             FROM projects p
             LEFT JOIN project_units u ON u.project_id = p.id
             GROUP BY p.id
             ORDER BY p.id ASC'
        )->fetchAll();

        Response::json(['items' => $rows]);
    }

    public static function store(PDO $pdo, array $session): void
    {
        Auth::requirePermission($session, 'units.book');
        $data = Response::body();

        $name = trim((string) ($data['name'] ?? ''));
        $location = trim((string) ($data['location'] ?? ''));
        $description = trim((string) ($data['description'] ?? ''));
        $productLabel = trim((string) ($data['product_label'] ?? 'Land Shares')) ?: 'Land Shares';
        $quantity = max(1, min(500, (int) ($data['total_shares'] ?? 1)));
        $unitPrice = (float) ($data['share_price_bdt'] ?? 0);

        if ($name === '' || $location === '' || $unitPrice <= 0) {
            Response::error('name, location, and positive share_price_bdt are required.', 422);
        }

        $slug = strtolower(trim(preg_replace('/[^a-zA-Z0-9]+/', '-', $name) ?? '', '-'))
            . '-' . substr(bin2hex(random_bytes(2)), 0, 4);
        $prefix = strtoupper(substr(preg_replace('/[^a-zA-Z0-9]/', '', $name) ?? 'BZP', 0, 3));
        $unitType = stripos($productLabel, 'flat') !== false ? 'flat' : 'land_share';

        $pdo->beginTransaction();
        try {
            $stmt = $pdo->prepare(
                'INSERT INTO projects (slug, name, location, description, plot_area, product_label, total_shares, share_price_bdt, lifecycle_stage)
                 VALUES (:slug, :name, :loc, :desc, :area, :plabel, :qty, :price, :stage)'
            );
            $stmt->execute([
                ':slug' => $slug,
                ':name' => $name,
                ':loc' => $location,
                ':desc' => $description !== '' ? $description : null,
                ':area' => trim((string) ($data['plot_area'] ?? 'TBD')) ?: 'TBD',
                ':plabel' => $productLabel,
                ':qty' => $quantity,
                ':price' => $unitPrice,
                ':stage' => $data['lifecycle_stage'] ?? 'land_share_open',
            ]);

            $projectId = (int) $pdo->lastInsertId();
            $unitStmt = $pdo->prepare(
                'INSERT INTO project_units (project_id, unit_code, unit_type, price_bdt, status)
                 VALUES (:pid, :code, :utype, :price, "available")'
            );
            for ($i = 1; $i <= $quantity; $i++) {
                $unitStmt->execute([
                    ':pid' => $projectId,
                    ':code' => sprintf('%s-%02d', $prefix, $i),
                    ':utype' => $unitType,
                    ':price' => $unitPrice,
                ]);
            }

            AuditLog::record($pdo, (int) $session['id'], 'project_created', 'project', $projectId, null, [
                'name' => $name,
                'quantity' => $quantity,
                'share_price_bdt' => $unitPrice,
            ]);
            $pdo->commit();
            Response::json(['id' => $projectId, 'slug' => $slug], 201);
        } catch (Throwable $e) {
            if ($pdo->inTransaction()) {
                $pdo->rollBack();
            }
            Response::error('Failed to create project: ' . $e->getMessage(), 500);
        }
    }

    public static function matrix(PDO $pdo, array $session, int $projectId): void
    {
        $projStmt = $pdo->prepare('SELECT * FROM projects WHERE id = :id LIMIT 1');
        $projStmt->execute([':id' => $projectId]);
        $project = $projStmt->fetch();
        if (!$project) {
            Response::error('Project not found.', 404);
        }

        $unitsStmt = $pdo->prepare(
            'SELECT u.*, c.full_name AS client_name, c.client_code
             FROM project_units u
             LEFT JOIN clients c ON c.id = u.client_id
             WHERE u.project_id = :pid
             ORDER BY u.id ASC'
        );
        $unitsStmt->execute([':pid' => $projectId]);

        $legalStmt = $pdo->prepare('SELECT * FROM project_legal_checklist WHERE project_id = :pid ORDER BY id ASC');
        $legalStmt->execute([':pid' => $projectId]);

        $mileStmt = $pdo->prepare('SELECT * FROM construction_milestones WHERE project_id = :pid ORDER BY id ASC');
        $mileStmt->execute([':pid' => $projectId]);

        Response::json([
            'project' => $project,
            'units' => $unitsStmt->fetchAll(),
            'legal_checklist' => $legalStmt->fetchAll(),
            'milestones' => $mileStmt->fetchAll(),
        ]);
    }

    public static function bookUnit(PDO $pdo, array $session, int $unitId): void
    {
        Auth::requirePermission($session, 'units.book');
        $data = Response::body();
        $clientId = (int) ($data['client_id'] ?? 0);
        $newStatus = $data['status'] ?? 'booked';
        if ($clientId <= 0 || !in_array($newStatus, ['booked', 'sold_saf_kabla', 'reserved'], true)) {
            Response::error('Valid client_id and status are required.', 422);
        }

        $pdo->beginTransaction();
        try {
            $lock = $pdo->prepare('SELECT * FROM project_units WHERE id = :id FOR UPDATE');
            $lock->execute([':id' => $unitId]);
            $unit = $lock->fetch();
            if (!$unit) {
                $pdo->rollBack();
                Response::error('Unit not found.', 404);
            }
            if (!in_array($unit['status'], ['available', 'reserved'], true)) {
                $pdo->rollBack();
                Response::error('Unit is no longer available for booking.', 409);
            }

            $upd = $pdo->prepare(
                'UPDATE project_units
                 SET status = :status, client_id = :cid, booked_at = NOW(), saf_kabla_no = :sk
                 WHERE id = :id'
            );
            $upd->execute([
                ':status' => $newStatus,
                ':cid' => $clientId,
                ':sk' => $data['saf_kabla_no'] ?? null,
                ':id' => $unitId,
            ]);

            $pdo->prepare('UPDATE clients SET pipeline_stage = "booked" WHERE id = :cid AND pipeline_stage IN ("new","contacted","visit_scheduled","visited")')
                ->execute([':cid' => $clientId]);

            AuditLog::record($pdo, (int) $session['id'], 'unit_booked', 'project_unit', $unitId, ['status' => $unit['status']], ['status' => $newStatus, 'client_id' => $clientId]);
            $pdo->commit();
            Response::json(['ok' => true, 'unit_id' => $unitId, 'status' => $newStatus]);
        } catch (Throwable $e) {
            if ($pdo->inTransaction()) {
                $pdo->rollBack();
            }
            Response::error('Booking failed: ' . $e->getMessage(), 500);
        }
    }
}
