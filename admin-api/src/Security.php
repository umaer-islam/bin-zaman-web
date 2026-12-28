<?php

declare(strict_types=1);

final class Security
{
    public static function applyCors(array $allowedOrigins): void
    {
        $origin = $_SERVER['HTTP_ORIGIN'] ?? '';
        if ($origin !== '' && in_array($origin, $allowedOrigins, true)) {
            header("Access-Control-Allow-Origin: {$origin}");
            header('Vary: Origin');
            header('Access-Control-Allow-Credentials: true');
            header('Access-Control-Allow-Headers: Content-Type, X-CSRF-Token');
            header('Access-Control-Allow-Methods: GET, POST, PATCH, PUT, DELETE, OPTIONS');
        }

        if (($_SERVER['REQUEST_METHOD'] ?? 'GET') === 'OPTIONS') {
            http_response_code(204);
            exit;
        }
    }

    public static function clientIp(): string
    {
        return (string) ($_SERVER['REMOTE_ADDR'] ?? '0.0.0.0');
    }

    public static function maskPhone(?string $phone): ?string
    {
        if ($phone === null || strlen($phone) < 6) {
            return $phone;
        }
        return substr($phone, 0, 4) . str_repeat('*', max(strlen($phone) - 7, 3)) . substr($phone, -3);
    }

    public static function maskNid(?string $nid): ?string
    {
        if ($nid === null || strlen($nid) < 6) {
            return $nid;
        }
        return str_repeat('*', strlen($nid) - 4) . substr($nid, -4);
    }

    /**
     * Pure-PHP RFC 6238 TOTP verifier (30-second window, +/- 1 step drift).
     */
    public static function verifyTotp(string $base32Secret, string $code): bool
    {
        $cleanCode = preg_replace('/\D/', '', $code) ?? '';
        if (strlen($cleanCode) !== 6) {
            return false;
        }

        $secretBytes = self::base32Decode($base32Secret);
        if ($secretBytes === '') {
            return false;
        }

        $timeSlice = (int) floor(time() / 30);
        for ($i = -1; $i <= 1; $i++) {
            $counter = pack('N*', 0) . pack('N*', $timeSlice + $i);
            $hash = hash_hmac('sha1', $counter, $secretBytes, true);
            $offset = ord($hash[19]) & 0x0f;
            $binary = (
                ((ord($hash[$offset]) & 0x7f) << 24) |
                ((ord($hash[$offset + 1]) & 0xff) << 16) |
                ((ord($hash[$offset + 2]) & 0xff) << 8) |
                (ord($hash[$offset + 3]) & 0xff)
            );
            $otp = str_pad((string) ($binary % 1000000), 6, '0', STR_PAD_LEFT);
            if (hash_equals($otp, $cleanCode)) {
                return true;
            }
        }
        return false;
    }

    private static function base32Decode(string $secret): string
    {
        $alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
        $secret = strtoupper(preg_replace('/[^A-Z2-7]/i', '', $secret) ?? '');
        $bits = '';
        for ($i = 0, $len = strlen($secret); $i < $len; $i++) {
            $pos = strpos($alphabet, $secret[$i]);
            if ($pos === false) {
                return '';
            }
            $bits .= str_pad(decbin($pos), 5, '0', STR_PAD_LEFT);
        }
        $bytes = '';
        for ($i = 0, $len = strlen($bits); $i + 8 <= $len; $i += 8) {
            $bytes .= chr((int) bindec(substr($bits, $i, 8)));
        }
        return $bytes;
    }
}
