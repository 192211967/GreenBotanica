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

if ($productId <= 0 || $quantity <= 0) {
    jsonResponse(422, ['success' => false, 'message' => 'product_id and quantity must be positive']);
}

try {
    $productStmt = $pdo->prepare('SELECT id, stock FROM products WHERE id = ? LIMIT 1');
    $productStmt->execute([$productId]);
    $product = $productStmt->fetch();

    if (!$product) {
        jsonResponse(404, ['success' => false, 'message' => 'Product not found']);
    }

    if ($quantity > (int) $product['stock']) {
        jsonResponse(422, ['success' => false, 'message' => 'Requested quantity exceeds available stock']);
    }

    $cartStmt = $pdo->prepare('SELECT id, quantity FROM cart WHERE user_id = ? AND product_id = ? LIMIT 1');
    $cartStmt->execute([$user['id'], $productId]);
    $item = $cartStmt->fetch();

    if ($item) {
        $newQty = (int) $item['quantity'] + $quantity;
        if ($newQty > (int) $product['stock']) {
            jsonResponse(422, ['success' => false, 'message' => 'Total quantity exceeds available stock']);
        }

        $update = $pdo->prepare('UPDATE cart SET quantity = ? WHERE id = ?');
        $update->execute([$newQty, (int) $item['id']]);
    } else {
        $insert = $pdo->prepare('INSERT INTO cart (user_id, product_id, quantity) VALUES (?, ?, ?)');
        $insert->execute([$user['id'], $productId, $quantity]);
    }

    jsonResponse(200, ['success' => true, 'message' => 'Item added to cart']);
} catch (Throwable $e) {
    jsonResponse(500, ['success' => false, 'message' => 'Failed to add item to cart']);
}
