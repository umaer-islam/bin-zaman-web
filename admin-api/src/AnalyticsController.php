<?php

declare(strict_types=1);

final class AnalyticsController
{
    public static function overview(PDO $pdo, array $session): void
    {
        Auth::requirePermission($session, 'reports.read');

        $clientStats = $pdo->query(
            'SELECT COUNT(*) AS total_clients,
                    SUM(CASE WHEN created_at >= DATE_SUB(NOW(), INTERVAL 30 DAY) THEN 1 ELSE 0 END) AS new_30d,
                    SUM(CASE WHEN pipeline_stage IN ("booked","converted") THEN 1 ELSE 0 END) AS converted_clients
             FROM clients'
        )->fetch();

        $shareStats = $pdo->query(
            'SELECT COUNT(*) AS total_units,
                    SUM(CASE WHEN status = "available" THEN 1 ELSE 0 END) AS available_units,
                    SUM(CASE WHEN status IN ("booked","sold_saf_kabla") THEN 1 ELSE 0 END) AS sold_or_booked
             FROM project_units'
        )->fetch();

        $paymentStats = $pdo->query(
            'SELECT COALESCE(SUM(amount_bdt), 0) AS total_collected_bdt,
                    COALESCE(SUM(CASE WHEN paid_at >= DATE_FORMAT(NOW(), "%Y-%m-01") THEN amount_bdt ELSE 0 END), 0) AS month_collected_bdt
             FROM payments'
        )->fetch();

        $overdueStats = $pdo->query(
            'SELECT COALESCE(SUM(amount_due_bdt - amount_paid_bdt), 0) AS overdue_bdt,
                    COUNT(*) AS overdue_count
             FROM installments
             WHERE status IN ("pending","partial","overdue") AND due_date < CURDATE()'
        )->fetch();

        $monthlySeries = $pdo->query(
            'SELECT DATE_FORMAT(paid_at, "%Y-%m") AS month, COALESCE(SUM(amount_bdt), 0) AS collected_bdt
             FROM payments
             WHERE paid_at >= DATE_SUB(NOW(), INTERVAL 6 MONTH)
             GROUP BY DATE_FORMAT(paid_at, "%Y-%m")
             ORDER BY month ASC'
        )->fetchAll();

        $leadSources = $pdo->query(
            'SELECT lead_source AS source, COUNT(*) AS total
             FROM clients
             GROUP BY lead_source
             ORDER BY total DESC'
        )->fetchAll();

        Response::json([
            'kpis' => [
                'total_clients' => (int) ($clientStats['total_clients'] ?? 0),
                'new_clients_30d' => (int) ($clientStats['new_30d'] ?? 0),
                'converted_clients' => (int) ($clientStats['converted_clients'] ?? 0),
                'available_units' => (int) ($shareStats['available_units'] ?? 0),
                'total_units' => (int) ($shareStats['total_units'] ?? 0),
                'total_collected_bdt' => (float) ($paymentStats['total_collected_bdt'] ?? 0),
                'month_collected_bdt' => (float) ($paymentStats['month_collected_bdt'] ?? 0),
                'overdue_bdt' => (float) ($overdueStats['overdue_bdt'] ?? 0),
                'overdue_count' => (int) ($overdueStats['overdue_count'] ?? 0),
            ],
            'monthly_collections' => $monthlySeries,
            'lead_sources' => $leadSources,
        ]);
    }

    public static function exportCsv(PDO $pdo, array $session): never
    {
        Auth::requirePermission($session, 'reports.export');
        $type = (string) ($_GET['type'] ?? 'clients');

        AuditLog::record($pdo, (int) $session['id'], 'report_exported', 'report', $type);
        header('Content-Type: text/csv; charset=utf-8');
        header('Content-Disposition: attachment; filename="binzaman-' . $type . '-' . date('Ymd-His') . '.csv"');

        $out = fopen('php://output', 'w');
        if ($type === 'payments') {
            fputcsv($out, ['Receipt No', 'Client Code', 'Client Name', 'Amount (BDT)', 'Method', 'Paid At']);
            $stmt = $pdo->query('SELECT py.receipt_no, c.client_code, c.full_name, py.amount_bdt, py.method, py.paid_at FROM payments py JOIN clients c ON c.id = py.client_id ORDER BY py.id DESC');
        } else {
            fputcsv($out, ['Client Code', 'Full Name', 'Phone', 'Area', 'Source', 'Stage', 'Created At']);
            $stmt = $pdo->query('SELECT client_code, full_name, phone, area, lead_source, pipeline_stage, created_at FROM clients ORDER BY id DESC');
        }

        while ($row = $stmt->fetch(PDO::FETCH_NUM)) {
            fputcsv($out, $row);
        }
        fclose($out);
        exit;
    }

    public static function auditLogs(PDO $pdo, array $session): void
    {
        Auth::requirePermission($session, 'audit.read');
        $stmt = $pdo->query(
            'SELECT a.*, u.full_name AS actor_name
             FROM audit_logs a
             LEFT JOIN users u ON u.id = a.user_id
             ORDER BY a.id DESC
             LIMIT 100'
        );
        Response::json(['items' => $stmt->fetchAll()]);
    }
}
