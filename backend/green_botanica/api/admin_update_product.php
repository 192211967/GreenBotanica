<?php

require_once __DIR__ . '/../utils/response.php';
require_once __DIR__ . '/../config/db.php';
require_once __DIR__ . '/../middleware/admin_auth.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    jsonResponse(405, ['success' => false, 'message' => 'Method not allowed']);
}

requireAdmin();
$input = readJsonBody();
requiredFields($input, ['id', 'name', 'description', 'price', 'category', 'stock']);

$id = (int) $input['id'];
$name = trim((string) $input['name']);
$description = trim((string) $input['description']);
$price = (float) $input['price'];
$category = trim((string) $input['category']);
$image = trim((string) ($input['image'] ?? ''));
$stock = (int) $input['stock'];

if ($id <= 0) {
    jsonResponse(422, ['success' => false, 'message' => 'Invalid product id']);
}

$allowedCategories = ['Plants', 'Seeds', 'Essential Oils', 'Fertilizers', 'Gardening Tools'];
if (!in_array($category, $allowedCategories, true)) {
    jsonResponse(422, ['success' => false, 'message' => 'Invalid category']);
}

if ($price < 0 || $stock < 0) {
    jsonResponse(422, ['success' => false, 'message' => 'Price and stock cannot be negative']);
}

try {
    $stmt = $pdo->prepare(
        'UPDATE products
         SET name = ?, description = ?, price = ?, category = ?, image = ?, stock = ?
         WHERE id = ?'
    );
    $stmt->execute([$name, $description, $price, $category, $image, $stock, $id]);

    jsonResponse(200, ['success' => true, 'message' => 'Product updated']);
} catch (Throwable $e) {
    jsonResponse(500, ['success' => false, 'message' => 'Failed to update product']);
}
