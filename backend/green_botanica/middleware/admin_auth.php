<?php

require_once __DIR__ . '/auth.php';

function requireAdmin(): array
{
    $user = requireAuth();
    if ($user['role'] !== 'admin') {
        jsonResponse(403, ['success' => false, 'message' => 'Admin access required']);
    }

    return $user;
}
