<?php

require_once __DIR__ . '/../utils/response.php';
require_once __DIR__ . '/../config/db.php';
require_once __DIR__ . '/../middleware/admin_auth.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    jsonResponse(405, ['success' => false, 'message' => 'Method not allowed']);
}

requireAdmin();
$input = readJsonBody();
requiredFields($input, ['id']);

$id = (int) $input['id'];
if ($id <= 0) {
    jsonResponse(422, ['success' => false, 'message' => 'Invalid product id']);
}

try {
    $stmt = $pdo->prepare('DELETE FROM products WHERE id = ?');
    $stmt->execute([$id]);

    jsonResponse(200, ['success' => true, 'message' => 'Product deleted']);
} catch (Throwable $e) {
    jsonResponse(500, ['success' => false, 'message' => 'Failed to delete product']);
}
