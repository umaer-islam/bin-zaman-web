<?php

declare(strict_types=1);

$config = require __DIR__ . '/../config/config.php';
require __DIR__ . '/../src/Database.php';
require __DIR__ . '/../src/Response.php';
require __DIR__ . '/../src/Security.php';
require __DIR__ . '/../src/AuditLog.php';
require __DIR__ . '/../src/Auth.php';
require __DIR__ . '/../src/ClientsController.php';
require __DIR__ . '/../src/ProjectsController.php';
require __DIR__ . '/../src/PaymentsController.php';
require __DIR__ . '/../src/VaultController.php';
require __DIR__ . '/../src/AnalyticsController.php';

Security::applyCors($config['cors_origins']);

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
$uriPath = parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH) ?: '/';
$path = preg_replace('#^/api/v1#', '', $uriPath) ?: '/';

if ($path === '/health') {
    Response::json(['status' => 'ok', 'service' => 'bin-zaman-admin-api', 'php' => PHP_VERSION]);
}

$pdo = Database::connect($config['db']);

// Public Auth Routes
if ($method === 'POST' && $path === '/auth/login') {
    $body = Response::body();
    $res = Auth::login(
        $pdo,
        $config,
        (string) ($body['email'] ?? ''),
        (string) ($body['password'] ?? ''),
        isset($body['totp_code']) ? (string) $body['totp_code'] : null
    );
    Response::json($res);
}

if ($method === 'POST' && $path === '/auth/logout') {
    Auth::logout($pdo, $config);
    Response::json(['ok' => true]);
}

// Protected Routes
$verifyCsrf = in_array($method, ['POST', 'PATCH', 'PUT', 'DELETE'], true);
$session = Auth::requireSession($pdo, $verifyCsrf);

if ($method === 'GET' && $path === '/auth/me') {
    Response::json(['user' => Auth::publicUser($session), 'csrf_token' => $session['csrf_token']]);
}
if ($method === 'GET' && $path === '/clients') {
    ClientsController::index($pdo, $session);
}
if ($method === 'POST' && $path === '/clients') {
    ClientsController::store($pdo, $session);
}
if ($method === 'GET' && preg_match('#^/clients/(\d+)$#', $path, $m)) {
    ClientsController::show($pdo, $session, (int) $m[1]);
}
if ($method === 'POST' && preg_match('#^/clients/(\d+)/activities$#', $path, $m)) {
    ClientsController::addActivity($pdo, $session, (int) $m[1]);
}
if ($method === 'POST' && preg_match('#^/clients/(\d+)/documents$#', $path, $m)) {
    VaultController::upload($pdo, $config, $session, (int) $m[1]);
}
if ($method === 'GET' && preg_match('#^/documents/(\d+)/download$#', $path, $m)) {
    VaultController::download($pdo, $config, $session, (int) $m[1]);
}
if ($method === 'GET' && $path === '/projects') {
    ProjectsController::index($pdo, $session);
}
if ($method === 'POST' && $path === '/projects') {
    ProjectsController::store($pdo, $session);
}
if ($method === 'GET' && preg_match('#^/projects/(\d+)/matrix$#', $path, $m)) {
    ProjectsController::matrix($pdo, $session, (int) $m[1]);
}
if ($method === 'POST' && preg_match('#^/units/(\d+)/book$#', $path, $m)) {
    ProjectsController::bookUnit($pdo, $session, (int) $m[1]);
}
if ($method === 'GET' && $path === '/payments') {
    PaymentsController::index($pdo, $session);
}
if ($method === 'POST' && $path === '/payments') {
    PaymentsController::store($pdo, $session);
}
if ($method === 'GET' && $path === '/analytics/overview') {
    AnalyticsController::overview($pdo, $session);
}
if ($method === 'GET' && $path === '/reports/export') {
    AnalyticsController::exportCsv($pdo, $session);
}
if ($method === 'GET' && $path === '/audit-logs') {
    AnalyticsController::auditLogs($pdo, $session);
}

Response::error('Endpoint not found.', 404);
