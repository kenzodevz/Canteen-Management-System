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

$data = getRequestPayload();
$productId = isset($data['id']) ? (int) $data['id'] : 0;

if (!empty($productId)) {

    $query = "UPDATE products SET 
              name = :name, 
              description = :description, 
              price = :price, 
              category = :category, 
              image = :image, 
              availability = :availability 
              WHERE id = :id";
    $stmt = $db->prepare($query);

    $name = $data['name'] ?? '';
    $description = $data['description'] ?? null;
    $price = $data['price'] ?? '';
    $category = $data['category'] ?? '';
    $availabilityRaw = $data['availability'] ?? true;
    $availability = filter_var($availabilityRaw, FILTER_VALIDATE_BOOLEAN, FILTER_NULL_ON_FAILURE);
    if ($availability === null) {
        $availability = true;
    }

    $image = isset($data['image']) ? $data['image'] : 'default.jpg';
    if (isMultipartRequest()) {
        $uploadedImage = storeUploadedImage('image');
        if ($uploadedImage === false) {
            sendResponse(400, ["message" => "Invalid image upload"]);
        } elseif ($uploadedImage !== null) {
            $image = $uploadedImage;
        }
    }

    $stmt->bindParam(":id", $productId);
    $stmt->bindParam(":name", $name);
    $stmt->bindParam(":description", $description);
    $stmt->bindParam(":price", $price);
    $stmt->bindParam(":category", $category);
    $stmt->bindParam(":image", $image);
    $stmt->bindParam(":availability", $availability, PDO::PARAM_BOOL);

    if ($stmt->execute()) {
        sendResponse(200, ["message" => "Product updated successfully"]);
    } else {
        sendResponse(500, ["message" => "Unable to update product"]);
    }
} else {
    sendResponse(400, ["message" => "Product ID is required"]);
}
?>
