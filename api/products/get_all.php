<?php
include_once '../config/cors.php';
include_once '../config/database.php';

$database = new Database();
$db = $database->getConnection();

$query = "SELECT * FROM products WHERE availability = TRUE ORDER BY category, name";
$stmt = $db->prepare($query);
$stmt->execute();

$products = [];
while ($row = $stmt->fetch(PDO::FETCH_ASSOC)) {
    $products[] = [
        'id' => $row['id'],
        'name' => $row['name'],
        'description' => $row['description'],
        'price' => floatval($row['price']),
        'category' => $row['category'],
        'image' => $row['image'],
        'availability' => (bool)$row['availability']
    ];
}

http_response_code(200);
echo json_encode($products);
?>
