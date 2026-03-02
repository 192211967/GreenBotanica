<?php

require_once __DIR__ . '/../utils/response.php';
require_once __DIR__ . '/../config/db.php';
require_once __DIR__ . '/../middleware/auth.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    jsonResponse(405, ['success' => false, 'message' => 'Method not allowed']);
}

$user = requireAuth();
$input = readJsonBody();
requiredFields($input, ['product_id']);

$productId = (int) $input['product_id'];
if ($productId <= 0) {
    jsonResponse(422, ['success' => false, 'message' => 'Invalid product_id']);
}

try {
    $stmt = $pdo->prepare('DELETE FROM cart WHERE user_id = ? AND product_id = ?');
    $stmt->execute([$user['id'], $productId]);

    jsonResponse(200, ['success' => true, 'message' => 'Cart item deleted']);
} catch (Throwable $e) {
    jsonResponse(500, ['success' => false, 'message' => 'Failed to delete cart item']);
}
