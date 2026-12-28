<?php

declare(strict_types=1);

final class AuditLog
{
    public static function record(
        PDO $pdo,
        ?int $userId,
        string $action,
        string $entityType,
        string|int|null $entityId = null,
        ?array $before = null,
        ?array $after = null
    ): void {
        $stmt = $pdo->prepare(
            'INSERT INTO audit_logs (user_id, action, entity_type, entity_id, before_json, after_json, ip_address)
             VALUES (:user_id, :action, :entity_type, :entity_id, :before_json, :after_json, :ip_address)'
        );
        $stmt->execute([
            ':user_id' => $userId,
            ':action' => $action,
            ':entity_type' => $entityType,
            ':entity_id' => $entityId !== null ? (string) $entityId : null,
            ':before_json' => $before !== null ? json_encode($before, JSON_UNESCAPED_UNICODE) : null,
            ':after_json' => $after !== null ? json_encode($after, JSON_UNESCAPED_UNICODE) : null,
            ':ip_address' => Security::clientIp(),
        ]);
    }
}
