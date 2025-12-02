<?php
include_once '../config/cors.php';
include_once '../config/database.php';
include_once '../utils/helpers.php';

$database = new Database();
$db = $database->getConnection();

$data = json_decode(file_get_contents("php://input"));

if (!empty($data->name) && !empty($data->email) && !empty($data->password)) {
    
    if (!validateEmail($data->email)) {
        sendResponse(400, ["message" => "Invalid email format"]);
    }

    // Check if email already exists
    $query = "SELECT id FROM users WHERE email = :email";
    $stmt = $db->prepare($query);
    $stmt->bindParam(":email", $data->email);
    $stmt->execute();

    if ($stmt->rowCount() > 0) {
        sendResponse(409, ["message" => "Email already exists"]);
    }

    // Create user
    $query = "INSERT INTO users (name, email, password, phone) VALUES (:name, :email, :password, :phone)";
    $stmt = $db->prepare($query);

    // Store plaintext password as requested (not recommended)
    $plain_password = $data->password;
    $phone = isset($data->phone) ? $data->phone : null;

    $stmt->bindParam(":name", $data->name);
    $stmt->bindParam(":email", $data->email);
    $stmt->bindParam(":password", $plain_password);
    $stmt->bindParam(":phone", $phone);

    if ($stmt->execute()) {
        $user_id = $db->lastInsertId();
        $token = generateToken($user_id, 'user');
        
        sendResponse(201, [
            "message" => "User registered successfully",
            "token" => $token,
            "user" => [
                "id" => $user_id,
                "name" => $data->name,
                "email" => $data->email
            ]
        ]);
    } else {
        sendResponse(500, ["message" => "Unable to register user"]);
    }
} else {
    sendResponse(400, ["message" => "All fields are required"]);
}
?>
