<?php
include_once '../config/cors.php';
include_once '../config/database.php';
include_once '../utils/helpers.php';

$database = new Database();
$db = $database->getConnection();

// Verify user token
$token = getAuthToken();
if (!$token) {
    sendResponse(401, ["message" => "No authorization token provided"]);
}

$decoded = verifyToken($token);
if (!$decoded || $decoded['role'] !== 'user') {
    sendResponse(403, ["message" => "Unauthorized access"]);
}

$query = "SELECT o.id, o.total_amount, o.status, o.created_at 
          FROM orders o 
          WHERE o.user_id = :user_id 
          ORDER BY o.created_at DESC";
$stmt = $db->prepare($query);
$stmt->bindParam(":user_id", $decoded['user_id']);
$stmt->execute();

$orders = [];
while ($row = $stmt->fetch(PDO::FETCH_ASSOC)) {
    // Get order items
    $itemQuery = "SELECT oi.quantity, oi.price, p.name, p.image 
                  FROM order_items oi 
                  JOIN products p ON oi.product_id = p.id 
                  WHERE oi.order_id = :order_id";
    $itemStmt = $db->prepare($itemQuery);
    $itemStmt->bindParam(":order_id", $row['id']);
    $itemStmt->execute();
    
    $items = [];
    while ($itemRow = $itemStmt->fetch(PDO::FETCH_ASSOC)) {
        $items[] = [
            'name' => $itemRow['name'],
            'quantity' => intval($itemRow['quantity']),
            'price' => floatval($itemRow['price']),
            'image' => $itemRow['image']
        ];
    }
    
    $orders[] = [
        'id' => $row['id'],
        'total_amount' => floatval($row['total_amount']),
        'status' => $row['status'],
        'created_at' => $row['created_at'],
        'items' => $items
    ];
}

http_response_code(200);
echo json_encode($orders);
?>
