<?php

require_once __DIR__ . '/../utils/response.php';
require_once __DIR__ . '/../config/db.php';
require_once __DIR__ . '/../middleware/auth.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    jsonResponse(405, ['success' => false, 'message' => 'Method not allowed']);
}

$user = requireAuth();

try {
    $pdo->beginTransaction();

    $cartStmt = $pdo->prepare(
        'SELECT c.product_id, c.quantity, p.price, p.stock
         FROM cart c
         INNER JOIN products p ON p.id = c.product_id
         WHERE c.user_id = ?
         FOR UPDATE'
    );
    $cartStmt->execute([$user['id']]);
    $cartItems = $cartStmt->fetchAll();

    if (empty($cartItems)) {
        $pdo->rollBack();
        jsonResponse(422, ['success' => false, 'message' => 'Cart is empty']);
    }

    $total = 0.0;
    foreach ($cartItems as $item) {
        if ((int) $item['quantity'] > (int) $item['stock']) {
            $pdo->rollBack();
            jsonResponse(422, ['success' => false, 'message' => 'One or more items are out of stock']);
        }
        $total += ((float) $item['price']) * ((int) $item['quantity']);
    }

    $orderStmt = $pdo->prepare('INSERT INTO orders (user_id, total_amount, status) VALUES (?, ?, ?)');
    $orderStmt->execute([$user['id'], round($total, 2), 'Pending']);
    $orderId = (int) $pdo->lastInsertId();

    $itemStmt = $pdo->prepare('INSERT INTO order_items (order_id, product_id, quantity, price) VALUES (?, ?, ?, ?)');
    $stockStmt = $pdo->prepare('UPDATE products SET stock = stock - ? WHERE id = ?');

    foreach ($cartItems as $item) {
        $itemStmt->execute([$orderId, (int) $item['product_id'], (int) $item['quantity'], (float) $item['price']]);
        $stockStmt->execute([(int) $item['quantity'], (int) $item['product_id']]);
    }

    $clearStmt = $pdo->prepare('DELETE FROM cart WHERE user_id = ?');
    $clearStmt->execute([$user['id']]);

    $pdo->commit();

    jsonResponse(201, [
        'success' => true,
        'message' => 'Order placed successfully',
        'order_id' => $orderId,
        'total_amount' => round($total, 2),
    ]);
} catch (Throwable $e) {
    if ($pdo->inTransaction()) {
        $pdo->rollBack();
    }
    jsonResponse(500, ['success' => false, 'message' => 'Failed to place order']);
}
