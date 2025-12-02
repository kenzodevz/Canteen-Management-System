<?php
include_once '../config/cors.php';
include_once '../config/database.php';
include_once '../utils/helpers.php';

$database = new Database();
$db = $database->getConnection();

$data = json_decode(file_get_contents("php://input"));

if (!empty($data->email) && !empty($data->password)) {
    
    $role = isset($data->role) && $data->role === 'admin' ? 'admin' : 'user';
    $table = $role === 'admin' ? 'admins' : 'users';

    $query = "SELECT id, name, email, password FROM " . $table . " WHERE email = :email";
    $stmt = $db->prepare($query);
    $stmt->bindParam(":email", $data->email);
    $stmt->execute();

    if ($stmt->rowCount() > 0) {
        $row = $stmt->fetch(PDO::FETCH_ASSOC);

        // Primary: compare plaintext as requested (not recommended)
        $passwordMatches = hash_equals((string)$data->password, (string)$row['password']);

        // If not matched, attempt legacy hashed verification and downgrade to plaintext on success
        if (!$passwordMatches && password_verify((string)$data->password, (string)$row['password'])) {
            $downgradeQuery = "UPDATE " . $table . " SET password = :password WHERE id = :id";
            $downgradeStmt = $db->prepare($downgradeQuery);
            $downgradeStmt->bindParam(":password", $data->password);
            $downgradeStmt->bindParam(":id", $row['id']);
            $downgradeStmt->execute();
            $passwordMatches = true;
        }

        if ($passwordMatches) {
            $token = generateToken($row['id'], $role);

            sendResponse(200, [
                "message" => "Login successful",
                "token" => $token,
                "user" => [
                    "id" => $row['id'],
                    "name" => $row['name'],
                    "email" => $row['email'],
                    "role" => $role
                ]
            ]);
        } else {
            sendResponse(401, ["message" => "Invalid credentials"]);
        }
    } else {
        sendResponse(401, ["message" => "Invalid credentials"]);
    }
} else {
    sendResponse(400, ["message" => "Email and password are required"]);
}
?>
