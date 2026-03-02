<?php

require_once __DIR__ . '/../utils/response.php';
require_once __DIR__ . '/../config/db.php';

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    jsonResponse(405, ['success' => false, 'message' => 'Method not allowed']);
}

$id = isset($_GET['id']) ? (int) $_GET['id'] : 0;
if ($id <= 0) {
    jsonResponse(422, ['success' => false, 'message' => 'Valid product id is required']);
}

try {
    $stmt = $pdo->prepare('SELECT id, name, description, price, category, image, stock, created_at FROM products WHERE id = ? LIMIT 1');
    $stmt->execute([$id]);
    $product = $stmt->fetch();

    if (!$product) {
        jsonResponse(404, ['success' => false, 'message' => 'Product not found']);
    }

    jsonResponse(200, ['success' => true, 'product' => $product]);
} catch (Throwable $e) {
    jsonResponse(500, ['success' => false, 'message' => 'Failed to fetch product']);
}
