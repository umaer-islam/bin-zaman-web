<?php

declare(strict_types=1);

final class VaultController
{
    private const ALLOWED_MIMES = [
        'application/pdf' => 'pdf',
        'image/jpeg' => 'jpg',
        'image/png' => 'png',
        'image/webp' => 'webp',
    ];

    public static function upload(PDO $pdo, array $config, array $session, int $clientId): void
    {
        Auth::requirePermission($session, 'documents.write');

        if (empty($_FILES['file']) || ($_FILES['file']['error'] ?? UPLOAD_ERR_NO_FILE) !== UPLOAD_ERR_OK) {
            Response::error('Valid file upload is required.', 422);
        }

        $file = $_FILES['file'];
        if ((int) $file['size'] > 10 * 1024 * 1024) {
            Response::error('File exceeds 10 MB limit.', 422);
        }

        $finfo = new finfo(FILEINFO_MIME_TYPE);
        $mime = (string) $finfo->file($file['tmp_name']);
        if (!isset(self::ALLOWED_MIMES[$mime])) {
            Response::error('Unsupported file type. Allowed: PDF, JPEG, PNG, WebP.', 422);
        }

        $vaultDir = rtrim((string) $config['vault_path'], '/\\');
        if (!is_dir($vaultDir) && !mkdir($vaultDir, 0750, true) && !is_dir($vaultDir)) {
            Response::error('Vault storage directory unavailable.', 500);
        }

        $ext = self::ALLOWED_MIMES[$mime];
        $storedName = bin2hex(random_bytes(16)) . '.' . $ext;
        $dest = $vaultDir . DIRECTORY_SEPARATOR . $storedName;

        if (!move_uploaded_file($file['tmp_name'], $dest)) {
            Response::error('Failed to store document.', 500);
        }

        $docType = (string) ($_POST['doc_type'] ?? 'other');
        $stmt = $pdo->prepare(
            'INSERT INTO client_documents (client_id, doc_type, original_name, stored_filename, mime_type, size_bytes, uploaded_by)
             VALUES (:cid, :dtype, :orig, :stored, :mime, :sz, :uid)'
        );
        $stmt->execute([
            ':cid' => $clientId,
            ':dtype' => $docType,
            ':orig' => substr(basename((string) $file['name']), 0, 255),
            ':stored' => $storedName,
            ':mime' => $mime,
            ':sz' => (int) $file['size'],
            ':uid' => (int) $session['id'],
        ]);

        $docId = (int) $pdo->lastInsertId();
        AuditLog::record($pdo, (int) $session['id'], 'document_uploaded', 'client_document', $docId, null, ['client_id' => $clientId, 'doc_type' => $docType]);
        Response::json(['id' => $docId, 'doc_type' => $docType], 201);
    }

    public static function download(PDO $pdo, array $config, array $session, int $docId): never
    {
        Auth::requirePermission($session, 'documents.read');
        $stmt = $pdo->prepare('SELECT * FROM client_documents WHERE id = :id LIMIT 1');
        $stmt->execute([':id' => $docId]);
        $doc = $stmt->fetch();
        if (!$doc) {
            Response::error('Document not found.', 404);
        }

        $path = rtrim((string) $config['vault_path'], '/\\') . DIRECTORY_SEPARATOR . basename((string) $doc['stored_filename']);
        if (!is_file($path)) {
            Response::error('Stored file missing.', 404);
        }

        AuditLog::record($pdo, (int) $session['id'], 'document_downloaded', 'client_document', $docId);
        header('Content-Type: ' . $doc['mime_type']);
        header('Content-Disposition: attachment; filename="' . str_replace('"', '', (string) $doc['original_name']) . '"');
        header('Content-Length: ' . filesize($path));
        readfile($path);
        exit;
    }
}
