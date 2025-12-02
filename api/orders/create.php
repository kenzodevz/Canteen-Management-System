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

$data = json_decode(file_get_contents("php://input"));

if (!empty($data->items) && is_array($data->items) && count($data->items) > 0) {
    
    try {
        $db->beginTransaction();
        
        // Calculate total amount
        $total = 0;
        foreach ($data->items as $item) {
            $total += $item->price * $item->quantity;
        }
        
        // Create order
        $query = "INSERT INTO orders (user_id, total_amount, status) VALUES (:user_id, :total_amount, 'pending')";
        $stmt = $db->prepare($query);
        $stmt->bindParam(":user_id", $decoded['user_id']);
        $stmt->bindParam(":total_amount", $total);
        $stmt->execute();
        
        $order_id = $db->lastInsertId();
        
        // Insert order items
        $query = "INSERT INTO order_items (order_id, product_id, quantity, price) VALUES (:order_id, :product_id, :quantity, :price)";
        $stmt = $db->prepare($query);
        
        foreach ($data->items as $item) {
            $stmt->bindParam(":order_id", $order_id);
            $stmt->bindParam(":product_id", $item->product_id);
            $stmt->bindParam(":quantity", $item->quantity);
            $stmt->bindParam(":price", $item->price);
            $stmt->execute();
        }
        
        $db->commit();
        
        sendResponse(201, [
            "message" => "Order placed successfully",
            "order_id" => $order_id,
            "total_amount" => floatval($total)
        ]);
        
    } catch (Exception $e) {
        $db->rollBack();
        sendResponse(500, ["message" => "Unable to place order: " . $e->getMessage()]);
    }
} else {
    sendResponse(400, ["message" => "Order items are required"]);
}
?>
