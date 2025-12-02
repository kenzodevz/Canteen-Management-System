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

if (!empty($data->id)) {
    
    $query = "DELETE FROM products WHERE id = :id";
    $stmt = $db->prepare($query);
    $stmt->bindParam(":id", $data->id);

    if ($stmt->execute()) {
        sendResponse(200, ["message" => "Product deleted successfully"]);
    } else {
        sendResponse(500, ["message" => "Unable to delete product"]);
    }
} else {
    sendResponse(400, ["message" => "Product ID is required"]);
}
?>
