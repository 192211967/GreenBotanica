<?php

require_once __DIR__ . '/../utils/response.php';
require_once __DIR__ . '/../config/db.php';

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    jsonResponse(405, ['success' => false, 'message' => 'Method not allowed']);
}

$categoryMap = [
    'Plants' => ['plants'],
    'Seeds' => ['seeds'],
    'Essential Oils' => ['essential oils', 'oils'],
    'Fertilizers' => ['fertilizers', 'fertilisers'],
    'Gardening Tools' => ['gardening tools', 'tools'],
];
$category = isset($_GET['category']) ? trim((string) $_GET['category']) : '';
$search = isset($_GET['search']) ? trim((string) $_GET['search']) : '';

$query = 'SELECT id, name, description, price, category, image, stock, created_at FROM products';
$params = [];
$conditions = [];

try {
    $countStmt = $pdo->query('SELECT COUNT(*) AS total FROM products');
    $totalProducts = (int) ($countStmt->fetch()['total'] ?? 0);

    if ($totalProducts === 0) {
        $seedProducts = [
            ['Snake Plant', 'Low-maintenance indoor air purifier plant.', 399.00, 'plants', 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=800', 30],
            ['Basil Seeds', 'Organic basil seeds for kitchen gardening.', 99.00, 'seeds', 'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?w=800', 100],
            ['Lavender Essential Oil', 'Pure lavender oil for relaxation and aroma use.', 249.00, 'oils', 'https://images.unsplash.com/photo-1611078489935-0cb964de46d6?w=800', 50],
            ['Vermicompost', 'Natural nutrient-rich fertilizer for all plants.', 179.00, 'fertilizers', 'https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?w=800', 80],
            ['Garden Hand Trowel', 'Durable steel trowel for planting and soil prep.', 299.00, 'tools', 'https://images.unsplash.com/photo-1599687266725-1f5b1f5edecf?w=800', 40],
        ];
        $seedStmt = $pdo->prepare(
            'INSERT INTO products (name, description, price, category, image, stock) VALUES (?, ?, ?, ?, ?, ?)'
        );
        foreach ($seedProducts as $product) {
            $seedStmt->execute($product);
        }
    }
} catch (Throwable $e) {
    jsonResponse(500, ['success' => false, 'message' => 'Failed to prepare products']);
}

if ($category !== '') {
    if (!isset($categoryMap[$category])) {
        jsonResponse(422, ['success' => false, 'message' => 'Invalid category']);
    }
    $dbCategoryValues = $categoryMap[$category];
    $placeholders = implode(',', array_fill(0, count($dbCategoryValues), '?'));
    $conditions[] = 'LOWER(category) IN (' . $placeholders . ')';
    foreach ($dbCategoryValues as $value) {
        $params[] = $value;
    }
}

if ($search !== '') {
    $conditions[] = '(name LIKE ? OR description LIKE ?)';
    $params[] = '%' . $search . '%';
    $params[] = '%' . $search . '%';
}

if (!empty($conditions)) {
    $query .= ' WHERE ' . implode(' AND ', $conditions);
}

$query .= ' ORDER BY created_at DESC';

try {
    $stmt = $pdo->prepare($query);
    $stmt->execute($params);
    $products = $stmt->fetchAll();

    jsonResponse(200, ['success' => true, 'products' => $products]);
} catch (Throwable $e) {
    jsonResponse(500, ['success' => false, 'message' => 'Failed to fetch products']);
}
