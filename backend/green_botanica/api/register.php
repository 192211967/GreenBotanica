<?php

require_once __DIR__ . '/../utils/response.php';
require_once __DIR__ . '/../config/db.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    jsonResponse(405, ['success' => false, 'message' => 'Method not allowed']);
}

$input = readJsonBody();
requiredFields($input, ['name', 'email', 'password']);

$name = trim((string) $input['name']);
$email = strtolower(trim((string) $input['email']));
$password = (string) $input['password'];

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    jsonResponse(422, ['success' => false, 'message' => 'Invalid email format']);
}

if (strlen($password) < 6) {
    jsonResponse(422, ['success' => false, 'message' => 'Password must be at least 6 characters']);
}

try {
    $check = $pdo->prepare('SELECT id FROM users WHERE email = ? LIMIT 1');
    $check->execute([$email]);
    if ($check->fetch()) {
        jsonResponse(409, ['success' => false, 'message' => 'Email already registered']);
    }

    $hashedPassword = password_hash($password, PASSWORD_DEFAULT);

    $stmt = $pdo->prepare('INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)');
    $stmt->execute([$name, $email, $hashedPassword, 'user']);

    jsonResponse(201, [
        'success' => true,
        'message' => 'Registration successful',
        'user_id' => (int) $pdo->lastInsertId(),
    ]);
} catch (Throwable $e) {
    jsonResponse(500, ['success' => false, 'message' => 'Failed to register user']);
}
