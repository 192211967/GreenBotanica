<?php

require_once __DIR__ . '/../utils/response.php';
require_once __DIR__ . '/../config/db.php';
require_once __DIR__ . '/../middleware/auth.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    jsonResponse(405, ['success' => false, 'message' => 'Method not allowed']);
}

$user = requireAuth();
$input = readJsonBody();
requiredFields($input, ['product_id', 'quantity']);

$productId = (int) $input['product_id'];
$quantity = (int) $input['quantity'];

if ($productId <= 0 || $quantity < 0) {
    jsonResponse(422, ['success' => false, 'message' => 'Invalid product_id or quantity']);
}

try {
    if ($quantity === 0) {
        $deleteStmt = $pdo->prepare('DELETE FROM cart WHERE user_id = ? AND product_id = ?');
        $deleteStmt->execute([$user['id'], $productId]);
        jsonResponse(200, ['success' => true, 'message' => 'Cart item removed']);
    }

    $productStmt = $pdo->prepare('SELECT stock FROM products WHERE id = ? LIMIT 1');
    $productStmt->execute([$productId]);
    $product = $productStmt->fetch();

    if (!$product) {
        jsonResponse(404, ['success' => false, 'message' => 'Product not found']);
    }

    if ($quantity > (int) $product['stock']) {
        jsonResponse(422, ['success' => false, 'message' => 'Requested quantity exceeds stock']);
    }

    $updateStmt = $pdo->prepare('UPDATE cart SET quantity = ? WHERE user_id = ? AND product_id = ?');
    $updateStmt->execute([$quantity, $user['id'], $productId]);

    if ($updateStmt->rowCount() === 0) {
        $insertStmt = $pdo->prepare('INSERT INTO cart (user_id, product_id, quantity) VALUES (?, ?, ?)');
        $insertStmt->execute([$user['id'], $productId, $quantity]);
    }

    jsonResponse(200, ['success' => true, 'message' => 'Cart updated']);
} catch (Throwable $e) {
    jsonResponse(500, ['success' => false, 'message' => 'Failed to update cart']);
}
