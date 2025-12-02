<?php
include_once '../config/cors.php';
include_once '../config/database.php';
include_once '../utils/helpers.php';

$database = new Database();
$db = $database->getConnection();

// Verify admin token
$token = getAuthToken();
if (!$token) {
    sendResponse(401, ["message" => "No authorization token provided"]);
}

$decoded = verifyToken($token);
if (!$decoded || $decoded['role'] !== 'admin') {
    sendResponse(403, ["message" => "Unauthorized access"]);
}

$query = "SELECT * FROM products ORDER BY category, name";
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
