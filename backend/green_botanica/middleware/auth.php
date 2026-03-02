<?php

require_once __DIR__ . '/../utils/response.php';

const APP_AUTH_SECRET = 'green_botanica_change_this_secret';

function generateToken(array $user): string
{
    $payload = [
        'id' => (int) $user['id'],
        'role' => (string) $user['role'],
        'exp' => time() + (7 * 24 * 3600),
    ];

    $encoded = base64_encode(json_encode($payload));
    $signature = hash_hmac('sha256', $encoded, APP_AUTH_SECRET);

    return $encoded . '.' . $signature;
}

function getBearerToken(): ?string
{
    $authHeader = $_SERVER['HTTP_AUTHORIZATION'] ?? '';
    if (stripos($authHeader, 'Bearer ') !== 0) {
        return null;
    }

    return trim(substr($authHeader, 7));
}

function requireAuth(): array
{
    $token = getBearerToken();
    if (!$token || !str_contains($token, '.')) {
        jsonResponse(401, ['success' => false, 'message' => 'Unauthorized']);
    }

    [$encoded, $signature] = explode('.', $token, 2);
    $expected = hash_hmac('sha256', $encoded, APP_AUTH_SECRET);

    if (!hash_equals($expected, $signature)) {
        jsonResponse(401, ['success' => false, 'message' => 'Invalid token']);
    }

    $payload = json_decode(base64_decode($encoded), true);
    if (!is_array($payload) || !isset($payload['id'], $payload['role'], $payload['exp'])) {
        jsonResponse(401, ['success' => false, 'message' => 'Invalid token payload']);
    }

    if ((int) $payload['exp'] < time()) {
        jsonResponse(401, ['success' => false, 'message' => 'Token expired']);
    }

    return [
        'id' => (int) $payload['id'],
        'role' => (string) $payload['role'],
    ];
}
