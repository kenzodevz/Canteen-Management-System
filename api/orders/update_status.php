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

$data = json_decode(file_get_contents("php://input"));

if (!empty($data->order_id) && !empty($data->status)) {
    
    $allowed_statuses = ['pending', 'preparing', 'ready', 'completed', 'cancelled'];
    if (!in_array($data->status, $allowed_statuses)) {
        sendResponse(400, ["message" => "Invalid status"]);
    }
    
    $query = "UPDATE orders SET status = :status WHERE id = :order_id";
    $stmt = $db->prepare($query);
    $stmt->bindParam(":status", $data->status);
    $stmt->bindParam(":order_id", $data->order_id);

    if ($stmt->execute()) {
        sendResponse(200, ["message" => "Order status updated successfully"]);
    } else {
        sendResponse(500, ["message" => "Unable to update order status"]);
    }
} else {
    sendResponse(400, ["message" => "Order ID and status are required"]);
}
?>
