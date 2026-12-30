<?php

declare(strict_types=1);

final class ClientsController
{
    public static function index(PDO $pdo, array $session): void
    {
        $canAll = Auth::can($session, 'clients.read');
        if (!$canAll) {
            Auth::requirePermission($session, 'clients.read_assigned');
        }

        $limit = max(1, min(100, (int) ($_GET['limit'] ?? 25)));
        $cursor = isset($_GET['cursor']) && is_numeric($_GET['cursor']) ? (int) $_GET['cursor'] : null;
        $search = trim((string) ($_GET['search'] ?? ''));
        $stage = trim((string) ($_GET['stage'] ?? ''));
        $projectId = isset($_GET['project_id']) && is_numeric($_GET['project_id']) ? (int) $_GET['project_id'] : null;

        $where = ['1=1'];
        $params = [];

        if (!$canAll) {
            $where[] = 'c.assigned_to = :uid';
            $params[':uid'] = (int) $session['id'];
        }
        if ($cursor !== null && $cursor > 0) {
            $where[] = 'c.id < :cursor';
            $params[':cursor'] = $cursor;
        }
        if ($stage !== '') {
            $where[] = 'c.pipeline_stage = :stage';
            $params[':stage'] = $stage;
        }
        if ($projectId !== null && $projectId > 0) {
            $where[] = 'c.primary_project_id = :pid';
            $params[':pid'] = $projectId;
        }
        if ($search !== '') {
            if (preg_match('/^[0-9+\-\s]{4,}$/', $search)) {
                $where[] = '(c.phone LIKE :q OR c.alt_phone LIKE :q OR c.nid_number LIKE :q)';
                $params[':q'] = $search . '%';
            } else {
                $where[] = '(MATCH(c.full_name, c.email, c.address, c.area) AGAINST(:ft IN BOOLEAN MODE) OR c.client_code LIKE :qcode)';
                $params[':ft'] = '+' . preg_replace('/[^\p{L}\p{N}_]+/u', ' +', $search) . '*';
                $params[':qcode'] = $search . '%';
            }
        }

        $sql = sprintf(
            'SELECT c.id, c.client_code, c.full_name, c.phone, c.email, c.address, c.nid_number,
                    c.referred_by, c.area, c.lead_source, c.pipeline_stage, c.primary_project_id,
                    c.next_follow_up_at, c.created_at,
                    p.name AS project_name, u.full_name AS assigned_name
             FROM clients c
             LEFT JOIN projects p ON p.id = c.primary_project_id
             LEFT JOIN users u ON u.id = c.assigned_to
             WHERE %s
             ORDER BY c.id DESC
             LIMIT %d',
            implode(' AND ', $where),
            $limit + 1
        );

        $stmt = $pdo->prepare($sql);
        $stmt->execute($params);
        $rows = $stmt->fetchAll();

        $hasMore = count($rows) > $limit;
        if ($hasMore) {
            array_pop($rows);
        }
        $nextCursor = $hasMore && !empty($rows) ? (int) end($rows)['id'] : null;

        if (!$canAll) {
            foreach ($rows as &$r) {
                $r['phone'] = Security::maskPhone($r['phone']);
            }
        }

        Response::json([
            'items' => $rows,
            'next_cursor' => $nextCursor,
            'has_more' => $hasMore,
        ]);
    }

    public static function store(PDO $pdo, array $session): void
    {
        Auth::requirePermission($session, 'clients.write');
        $data = Response::body();

        $fullName = trim((string) ($data['full_name'] ?? ''));
        $phone = trim((string) ($data['phone'] ?? ''));
        if ($fullName === '' || $phone === '') {
            Response::error('full_name and phone are required.', 422);
        }

        $dup = $pdo->prepare('SELECT id, client_code FROM clients WHERE phone = :phone LIMIT 1');
        $dup->execute([':phone' => $phone]);
        if ($existing = $dup->fetch()) {
            Response::error('A client with this phone number already exists.', 409, ['existing' => $existing]);
        }

        $code = 'BZG-' . date('ym') . '-' . strtoupper(bin2hex(random_bytes(3)));
        $stmt = $pdo->prepare(
            'INSERT INTO clients (client_code, full_name, phone, alt_phone, email, nid_number, referred_by, nominee_name,
              nominee_relation, address, area, lead_source, pipeline_stage, primary_project_id, assigned_to, notes)
             VALUES (:code, :name, :phone, :alt, :email, :nid, :ref_by, :nom_name, :nom_rel, :addr, :area, :src, :stage, :pid, :uid, :notes)'
        );
        $stmt->execute([
            ':code' => $code,
            ':name' => $fullName,
            ':phone' => $phone,
            ':alt' => $data['alt_phone'] ?? null,
            ':email' => $data['email'] ?? null,
            ':nid' => $data['nid_number'] ?? null,
            ':ref_by' => $data['referred_by'] ?? null,
            ':nom_name' => $data['nominee_name'] ?? null,
            ':nom_rel' => $data['nominee_relation'] ?? null,
            ':addr' => $data['address'] ?? null,
            ':area' => $data['area'] ?? null,
            ':src' => $data['lead_source'] ?? 'website',
            ':stage' => $data['pipeline_stage'] ?? 'new',
            ':pid' => $data['primary_project_id'] ?? null,
            ':uid' => $data['assigned_to'] ?? (int) $session['id'],
            ':notes' => $data['notes'] ?? null,
        ]);

        $id = (int) $pdo->lastInsertId();
        AuditLog::record($pdo, (int) $session['id'], 'client_created', 'client', $id, null, ['client_code' => $code, 'full_name' => $fullName]);
        Response::json(['id' => $id, 'client_code' => $code], 201);
    }

    public static function show(PDO $pdo, array $session, int $id): void
    {
        $canAll = Auth::can($session, 'clients.read');
        if (!$canAll) {
            Auth::requirePermission($session, 'clients.read_assigned');
        }

        $stmt = $pdo->prepare('SELECT * FROM clients WHERE id = :id LIMIT 1');
        $stmt->execute([':id' => $id]);
        $client = $stmt->fetch();
        if (!$client) {
            Response::error('Client not found.', 404);
        }
        if (!$canAll && (int) $client['assigned_to'] !== (int) $session['id']) {
            Response::error('Forbidden.', 403);
        }

        if ($session['role_slug'] === 'sales_executive') {
            $client['nid_number'] = Security::maskNid($client['nid_number']);
        }

        $activities = $pdo->prepare('SELECT a.*, u.full_name AS actor_name FROM client_activities a LEFT JOIN users u ON u.id = a.user_id WHERE a.client_id = :id ORDER BY a.created_at DESC LIMIT 50');
        $activities->execute([':id' => $id]);

        $units = $pdo->prepare('SELECT pu.*, p.name AS project_name FROM project_units pu JOIN projects p ON p.id = pu.project_id WHERE pu.client_id = :id');
        $units->execute([':id' => $id]);

        $payments = $pdo->prepare('SELECT * FROM payments WHERE client_id = :id ORDER BY paid_at DESC LIMIT 50');
        $payments->execute([':id' => $id]);

        $docs = $pdo->prepare('SELECT id, doc_type, original_name, mime_type, size_bytes, created_at FROM client_documents WHERE client_id = :id ORDER BY created_at DESC');
        $docs->execute([':id' => $id]);

        Response::json([
            'client' => $client,
            'activities' => $activities->fetchAll(),
            'units' => $units->fetchAll(),
            'payments' => $payments->fetchAll(),
            'documents' => $docs->fetchAll(),
        ]);
    }

    public static function addActivity(PDO $pdo, array $session, int $clientId): void
    {
        Auth::requirePermission($session, 'activities.write');
        $data = Response::body();
        $summary = trim((string) ($data['summary'] ?? ''));
        if ($summary === '') {
            Response::error('Activity summary is required.', 422);
        }

        $stmt = $pdo->prepare(
            'INSERT INTO client_activities (client_id, user_id, activity_type, summary, details, scheduled_at, outcome)
             VALUES (:cid, :uid, :type, :summary, :details, :sched, :outcome)'
        );
        $stmt->execute([
            ':cid' => $clientId,
            ':uid' => (int) $session['id'],
            ':type' => $data['activity_type'] ?? 'note',
            ':summary' => $summary,
            ':details' => $data['details'] ?? null,
            ':sched' => $data['scheduled_at'] ?? null,
            ':outcome' => $data['outcome'] ?? 'none',
        ]);

        if (!empty($data['pipeline_stage'])) {
            $pdo->prepare('UPDATE clients SET pipeline_stage = :stage WHERE id = :cid')
                ->execute([':stage' => $data['pipeline_stage'], ':cid' => $clientId]);
        }

        AuditLog::record($pdo, (int) $session['id'], 'activity_added', 'client', $clientId, null, ['summary' => $summary]);
        Response::json(['id' => (int) $pdo->lastInsertId()], 201);
    }
}
