<?php

require_once __DIR__ . '/../utils/response.php';
require_once __DIR__ . '/../config/db.php';
require_once __DIR__ . '/../middleware/auth.php';

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    jsonResponse(405, ['success' => false, 'message' => 'Method not allowed']);
}

$user = requireAuth();

try {
    $stmt = $pdo->prepare(
        'SELECT c.product_id, c.quantity, p.name, p.price, p.image, p.category, p.stock
         FROM cart c
         INNER JOIN products p ON p.id = c.product_id
         WHERE c.user_id = ?
         ORDER BY c.id DESC'
    );
    $stmt->execute([$user['id']]);
    $items = $stmt->fetchAll();

    $total = 0.0;
    foreach ($items as &$item) {
        $item['quantity'] = (int) $item['quantity'];
        $item['price'] = (float) $item['price'];
        $item['subtotal'] = $item['price'] * $item['quantity'];
        $total += $item['subtotal'];
    }

    jsonResponse(200, [
        'success' => true,
        'items' => $items,
        'total_amount' => round($total, 2),
    ]);
} catch (Throwable $e) {
    jsonResponse(500, ['success' => false, 'message' => 'Failed to fetch cart']);
}
