<?php
header('Content-Type: application/json');
ini_set('display_errors', 0);
ini_set('log_errors', 1);
ini_set('error_log', __DIR__ . '/upload_error.log');

function log_diag($m) { /* no-op */ }

$uploadDir = __DIR__ . '/images/uploads/';
if (!is_dir($uploadDir)) {
    mkdir($uploadDir, 0777, true);
}

if (!isset($_FILES['image'])) {
    echo json_encode(['success' => false, 'message' => 'No file uploaded']);
    exit;
}

$file = $_FILES['image'];
$fileName   = time() . '_' . basename($file['name']);
$targetPath = $uploadDir . $fileName;
$publicPath = 'images/uploads/' . $fileName;

$allowed = [
    'image/jpeg', 'image/pjpeg',
    'image/png',  'image/x-png',
    'image/gif',
];

$realMime = finfo_file(finfo_open(FILEINFO_MIME_TYPE), $file['tmp_name']);
if (!in_array($realMime, $allowed, true)) {
    error_log('[upload] invalid mime ' . $realMime);
    echo json_encode(['success' => false, 'message' => 'Invalid file type']);
    exit;
}

if ($file['size'] > 5 * 1024 * 1024) {
    error_log('[upload] file too large: ' . $file['size']);
    echo json_encode(['success' => false, 'message' => 'File too large']);
    exit;
}

if ($file['error'] !== UPLOAD_ERR_OK) {
    error_log('[upload] upload error code ' . $file['error']);
    echo json_encode(['success' => false, 'message' => 'Upload error']);
    exit;
}

if (!move_uploaded_file($file['tmp_name'], $targetPath)) {
    error_log('[upload] move_uploaded_file failed: ' . json_encode(error_get_last()));
    echo json_encode(['success' => false, 'message' => 'Failed to move file']);
    exit;
}

echo json_encode(['success' => true, 'path' => $publicPath]);
