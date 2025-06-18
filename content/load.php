<?php
ini_set('display_errors', 0);
ini_set('log_errors', 1);
ini_set('error_log', __DIR__ . '/load_error.log');

header('Content-Type: application/json');

$allowed = ['works', 'blogs', 'events'];
$type = $_GET['type'] ?? null;

if (!$type || !in_array($type, $allowed, true)) {
    http_response_code(400);
    echo json_encode(
        ['success' => false, 'message' => 'Invalid type'],
        JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE
    );
    exit;
}

$file = __DIR__ . "/$type.json";

if (file_exists($file)) {
    $content = file_get_contents($file);
    $data = json_decode($content, true);
    if (!is_array($data)) {
        $data = [];
    }
} else {
    $data = [];
}

echo json_encode($data, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE);
exit;
