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

$query = "SELECT o.id, o.user_id, o.total_amount, o.status, o.created_at, u.name as user_name, u.email as user_email 
          FROM orders o 
          JOIN users u ON o.user_id = u.id 
          ORDER BY o.created_at DESC";
$stmt = $db->prepare($query);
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
        'user_name' => $row['user_name'],
        'user_email' => $row['user_email'],
        'total_amount' => floatval($row['total_amount']),
        'status' => $row['status'],
        'created_at' => $row['created_at'],
        'items' => $items
    ];
}

http_response_code(200);
echo json_encode($orders);
?>
