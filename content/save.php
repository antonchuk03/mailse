<?php
ini_set('display_errors', 0);
ini_set('log_errors', 1);
ini_set('error_log', __DIR__ . '/save_error.log');

header('Content-Type: application/json');

$allowedTypes = ['works', 'blogs', 'events'];
$type = $_GET['type'] ?? null;

if (!$type || !in_array($type, $allowedTypes, true)) {
    http_response_code(400);
    echo json_encode(
        ['success' => false, 'message' => 'Invalid type'],
        JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE
    );
    exit;
}


$deleteIndex = isset($_GET['delete']) && is_numeric($_GET['delete'])
    ? (int) $_GET['delete']
    : null;
$editIndex = isset($_GET['edit']) && is_numeric($_GET['edit'])
    ? (int) $_GET['edit']
    : null;

$raw = file_get_contents('php://input');
$input = json_decode($raw, true);


if (!is_array($input)) {
    http_response_code(400);
    echo json_encode(
        ['success' => false, 'message' => 'Invalid JSON'],
        JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE
    );
    exit;
}

$file = __DIR__ . "/$type.json";
$entries = file_exists($file) ? json_decode(file_get_contents($file), true) : [];
if (!is_array($entries)) {
    $entries = [];
}

// Handle delete request
if ($deleteIndex !== null) {
    if (isset($entries[$deleteIndex])) {
        array_splice($entries, $deleteIndex, 1);
    }
    $written = file_put_contents(
        $file,
        json_encode($entries, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE)
    );

    if ($written === false) {
        http_response_code(500);
        echo json_encode(
            ['success' => false, 'message' => 'Failed to write JSON'],
            JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE
        );
        error_log('[save] cannot write to ' . $file);
        exit;
    }

    echo json_encode(['success' => true], JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE);
    exit;
}

$record = $input;
if (isset($record['imagePath'])) {
    $record['image'] = $record['imagePath'];
    unset($record['imagePath']);
}

if ($editIndex !== null) {
    $entries[$editIndex] = $record;
} else {
    $entries[] = $record;
}

$written = file_put_contents(
    $file,
    json_encode($entries, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE)
);

if ($written === false) {
    http_response_code(500);
    echo json_encode(
        ['success' => false, 'message' => 'Failed to write JSON'],
        JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE
    );
    error_log('[save] cannot write to ' . $file);
    exit;
}

echo json_encode(['success' => true], JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE);
exit;
