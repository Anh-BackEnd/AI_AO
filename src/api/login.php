<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // Get POST data
    $data = json_decode(file_get_contents('php://input'), true);
    
    // In a real application, you would:
    // 1. Validate input
    // 2. Check credentials against database
    // 3. Create session/token
    // 4. Return appropriate response
    
    // This is just a mock response
    $response = [
        'success' => true,
        'message' => 'Login successful',
        'token' => 'mock_token_' . time()
    ];
    
    echo json_encode($response);
} else {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
}
