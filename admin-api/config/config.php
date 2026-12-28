<?php

declare(strict_types=1);

/**
 * Loads .env key/value pairs without requiring Composer dependencies.
 */
function load_env(string $path): array
{
    $env = [];
    if (!is_file($path)) {
        return $env;
    }

    $lines = file($path, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
    if ($lines === false) {
        return $env;
    }

    foreach ($lines as $line) {
        $trimmed = trim($line);
        if ($trimmed === '' || str_starts_with($trimmed, '#')) {
            continue;
        }
        $pos = strpos($trimmed, '=');
        if ($pos === false) {
            continue;
        }
        $key = trim(substr($trimmed, 0, $pos));
        $val = trim(substr($trimmed, $pos + 1));
        $val = trim($val, "\"'");
        $env[$key] = $val;
    }

    return $env;
}

$envFile = __DIR__ . '/../.env';
$fileEnv = load_env($envFile);

function env_val(string $key, string $default = ''): string
{
    global $fileEnv;
    $val = $_ENV[$key] ?? $_SERVER[$key] ?? $fileEnv[$key] ?? getenv($key);
    return ($val === false || $val === null || $val === '') ? $default : (string) $val;
}

return [
    'app_env' => env_val('APP_ENV', 'production'),
    'cors_origins' => array_filter(array_map('trim', explode(',', env_val('CORS_ORIGINS', 'http://localhost:5174')))),
    'db' => [
        'host' => env_val('DB_HOST', '127.0.0.1'),
        'port' => env_val('DB_PORT', '3306'),
        'name' => env_val('DB_NAME', 'binzaman_admin'),
        'user' => env_val('DB_USER', 'root'),
        'pass' => env_val('DB_PASS', ''),
    ],
    'vault_path' => env_val('VAULT_PATH', __DIR__ . '/../storage/vault'),
    'session_ttl' => (int) env_val('SESSION_TTL', '28800'),
    'cookie_secure' => env_val('COOKIE_SECURE', 'true') === 'true',
];
