<?php

declare(strict_types=1);

final class Auth
{
    private const COOKIE_NAME = 'bz_admin_session';

    public static function login(PDO $pdo, array $config, string $email, string $password, ?string $totpCode): array
    {
        $stmt = $pdo->prepare(
            'SELECT u.*, r.slug AS role_slug, r.name AS role_name, r.permissions_json
             FROM users u
             JOIN roles r ON r.id = u.role_id
             WHERE u.email = :email LIMIT 1'
        );
        $stmt->execute([':email' => strtolower(trim($email))]);
        $user = $stmt->fetch();

        if (!$user || !(int) $user['is_active']) {
            AuditLog::record($pdo, null, 'login_failed', 'user', $email);
            Response::error('Invalid credentials or inactive account.', 401);
        }

        if ($user['locked_until'] !== null && strtotime((string) $user['locked_until']) > time()) {
            Response::error('Account temporarily locked due to repeated failed attempts.', 429);
        }

        if (!password_verify($password, (string) $user['password_hash'])) {
            $attempts = (int) $user['failed_attempts'] + 1;
            $lockedUntil = $attempts >= 5 ? date('Y-m-d H:i:s', time() + 900) : null;
            $pdo->prepare('UPDATE users SET failed_attempts = :a, locked_until = :l WHERE id = :id')
                ->execute([':a' => $attempts, ':l' => $lockedUntil, ':id' => $user['id']]);
            AuditLog::record($pdo, (int) $user['id'], 'login_failed', 'user', (int) $user['id']);
            Response::error('Invalid credentials.', 401);
        }

        if ((int) $user['totp_enabled'] === 1) {
            if ($totpCode === null || $totpCode === '') {
                Response::json(['requires_totp' => true], 200);
            }
            if (!Security::verifyTotp((string) $user['totp_secret'], $totpCode)) {
                AuditLog::record($pdo, (int) $user['id'], 'totp_failed', 'user', (int) $user['id']);
                Response::error('Invalid 2FA verification code.', 401);
            }
        }

        $rawToken = bin2hex(random_bytes(32));
        $tokenHash = hash('sha256', $rawToken);
        $csrfToken = bin2hex(random_bytes(32));
        $expiresAt = date('Y-m-d H:i:s', time() + (int) $config['session_ttl']);

        $pdo->prepare('UPDATE users SET failed_attempts = 0, locked_until = NULL, last_login_at = NOW() WHERE id = :id')
            ->execute([':id' => $user['id']]);

        $pdo->prepare(
            'INSERT INTO user_sessions (user_id, token_hash, csrf_token, ip_address, user_agent, expires_at)
             VALUES (:uid, :th, :csrf, :ip, :ua, :exp)'
        )->execute([
            ':uid' => $user['id'],
            ':th' => $tokenHash,
            ':csrf' => $csrfToken,
            ':ip' => Security::clientIp(),
            ':ua' => substr((string) ($_SERVER['HTTP_USER_AGENT'] ?? ''), 0, 255),
            ':exp' => $expiresAt,
        ]);

        setcookie(self::COOKIE_NAME, $rawToken, [
            'expires' => time() + (int) $config['session_ttl'],
            'path' => '/',
            'secure' => (bool) $config['cookie_secure'],
            'httponly' => true,
            'samesite' => 'Strict',
        ]);

        AuditLog::record($pdo, (int) $user['id'], 'login_success', 'user', (int) $user['id']);

        return [
            'user' => self::publicUser($user),
            'csrf_token' => $csrfToken,
        ];
    }

    public static function requireSession(PDO $pdo, bool $verifyCsrf = false): array
    {
        $rawToken = $_COOKIE[self::COOKIE_NAME] ?? '';
        if ($rawToken === '') {
            Response::error('Authentication required.', 401);
        }

        $tokenHash = hash('sha256', $rawToken);
        $stmt = $pdo->prepare(
            'SELECT s.id AS session_id, s.csrf_token, u.*, r.slug AS role_slug, r.name AS role_name, r.permissions_json
             FROM user_sessions s
             JOIN users u ON u.id = s.user_id
             JOIN roles r ON r.id = u.role_id
             WHERE s.token_hash = :th AND s.revoked_at IS NULL AND s.expires_at > NOW() AND u.is_active = 1
             LIMIT 1'
        );
        $stmt->execute([':th' => $tokenHash]);
        $row = $stmt->fetch();

        if (!$row) {
            Response::error('Session expired or invalid.', 401);
        }

        if ($verifyCsrf) {
            $headerCsrf = $_SERVER['HTTP_X_CSRF_TOKEN'] ?? '';
            if (!hash_equals((string) $row['csrf_token'], (string) $headerCsrf)) {
                Response::error('Invalid CSRF token.', 403);
            }
        }

        $row['permissions'] = json_decode((string) $row['permissions_json'], true) ?: [];
        return $row;
    }

    public static function can(array $session, string $permission): bool
    {
        $perms = $session['permissions'] ?? [];
        return in_array('*', $perms, true) || in_array($permission, $perms, true);
    }

    public static function requirePermission(array $session, string $permission): void
    {
        if (!self::can($session, $permission)) {
            Response::error("Forbidden: missing permission {$permission}.", 403);
        }
    }

    public static function logout(PDO $pdo, array $config): void
    {
        $rawToken = $_COOKIE[self::COOKIE_NAME] ?? '';
        if ($rawToken !== '') {
            $pdo->prepare('UPDATE user_sessions SET revoked_at = NOW() WHERE token_hash = :th')
                ->execute([':th' => hash('sha256', $rawToken)]);
        }
        setcookie(self::COOKIE_NAME, '', [
            'expires' => time() - 3600,
            'path' => '/',
            'secure' => (bool) $config['cookie_secure'],
            'httponly' => true,
            'samesite' => 'Strict',
        ]);
    }

    public static function publicUser(array $user): array
    {
        return [
            'id' => (int) $user['id'],
            'full_name' => $user['full_name'],
            'email' => $user['email'],
            'role_slug' => $user['role_slug'],
            'role_name' => $user['role_name'],
            'permissions' => json_decode((string) $user['permissions_json'], true) ?: [],
            'totp_enabled' => (bool) $user['totp_enabled'],
        ];
    }
}
