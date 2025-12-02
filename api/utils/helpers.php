<?php
function sendResponse($status, $data) {
    http_response_code($status);
    echo json_encode($data);
    exit();
}

function validateEmail($email) {
    return filter_var($email, FILTER_VALIDATE_EMAIL);
}

function generateToken($userId, $role) {
    return base64_encode(json_encode([
        'user_id' => $userId,
        'role' => $role,
        'timestamp' => time()
    ]));
}

function verifyToken($token) {
    try {
        $decoded = json_decode(base64_decode($token), true);
        // Token expires after 24 hours
        if (time() - $decoded['timestamp'] > 86400) {
            return false;
        }
        return $decoded;
    } catch (Exception $e) {
        return false;
    }
}

function getAuthToken() {
    $headers = getallheaders();
    if (isset($headers['Authorization'])) {
        $authHeader = $headers['Authorization'];
        return str_replace('Bearer ', '', $authHeader);
    }
    return null;
}

function isMultipartRequest() {
    $contentType = $_SERVER['CONTENT_TYPE'] ?? ($_SERVER['HTTP_CONTENT_TYPE'] ?? '');
    return stripos($contentType, 'multipart/form-data') !== false;
}

function getRequestPayload() {
    if (isMultipartRequest()) {
        return $_POST;
    }
    $rawInput = file_get_contents("php://input");
    $decoded = json_decode($rawInput, true);
    return is_array($decoded) ? $decoded : [];
}

function storeUploadedImage($fieldName = 'image') {
    if (!isset($_FILES[$fieldName]) || $_FILES[$fieldName]['error'] !== UPLOAD_ERR_OK) {
        return null;
    }

    $allowedExtensions = ['jpg', 'jpeg', 'png', 'gif', 'webp'];
    $extension = strtolower(pathinfo($_FILES[$fieldName]['name'], PATHINFO_EXTENSION));

    if (!in_array($extension, $allowedExtensions)) {
        return false;
    }

    $rootDir = dirname(__DIR__, 2);
    $uploadDir = $rootDir . '/uploads/products/';

    if (!is_dir($uploadDir)) {
        mkdir($uploadDir, 0777, true);
    }

    $filename = uniqid('product_', false) . '.' . $extension;
    $targetPath = $uploadDir . $filename;

    if (!move_uploaded_file($_FILES[$fieldName]['tmp_name'], $targetPath)) {
        return false;
    }

    return 'uploads/products/' . $filename;
}
?>
