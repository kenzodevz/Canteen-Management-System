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

$name = isset($data['name']) ? trim($data['name']) : '';
$price = $data['price'] ?? '';
$category = isset($data['category']) ? trim($data['category']) : '';

if (!empty($name) && $price !== '' && !empty($category)) {

    $query = "INSERT INTO products (name, description, price, category, image, availability) 
              VALUES (:name, :description, :price, :category, :image, :availability)";
    $stmt = $db->prepare($query);

    $description = isset($data['description']) ? $data['description'] : null;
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

    $stmt->bindParam(":name", $name);
    $stmt->bindParam(":description", $description);
    $stmt->bindParam(":price", $price);
    $stmt->bindParam(":category", $category);
    $stmt->bindParam(":image", $image);
    $stmt->bindParam(":availability", $availability, PDO::PARAM_BOOL);

    if ($stmt->execute()) {
        sendResponse(201, [
            "message" => "Product created successfully",
            "product_id" => $db->lastInsertId()
        ]);
    } else {
        sendResponse(500, ["message" => "Unable to create product"]);
    }
} else {
    sendResponse(400, ["message" => "Name, price and category are required"]);
}
?>
