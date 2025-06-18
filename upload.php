<?php
header('Content-Type: application/json');
ini_set('display_errors', 0);          // показувати у відповіді
ini_set('log_errors', 1);              // писати у лог
ini_set('error_log', __DIR__.'/upload_error.log');
// Create uploads directory if it doesn't exist. Use an
// absolute path so uploads work regardless of the current
// working directory of the PHP process.
$uploadDir = __DIR__ . '/images/uploads/';
if (!file_exists($uploadDir)) {
    mkdir($uploadDir, 0777, true);
}

if (isset($_FILES['image'])) {
    

    $file = $_FILES['image'];
    $fileName   = time() . '_' . basename($file['name']);
    $targetPath = $uploadDir . $fileName;
    // Path that will be returned to the client (relative for use in the URLs)
    $publicPath = 'images/uploads/' . $fileName;

    // Validate file type
    $allowed = [
        'image/jpeg', 'image/pjpeg',        // .jpg
        'image/png',  'image/x-png',        // .png
        'image/gif',                        // .gif
    ];

    $realMime = finfo_file(finfo_open(FILEINFO_MIME_TYPE), $file['tmp_name']);
    if ($file['error'] !== UPLOAD_ERR_OK) {
        log_diag('UPLOAD_ERR code = '.$file['error']);
        echo json_encode(['success'=>false,'message'=>'Upload error code '.$file['error']]);
        exit;
    }

    if (!move_uploaded_file($file['tmp_name'], $targetPath)) {
        log_diag('move_uploaded_file failed: '.$file['tmp_name'].' -> '.$targetPath);
        error_log('[upload] move_uploaded_file failed: '.json_encode(error_get_last()));
        echo json_encode(['success'=>false,'message'=>'Failed to move file']);
        exit;
    }

    if (!in_array($realMime, $allowed, true)) {
        echo json_encode(['success'=>false,'message'=>'Invalid file type. Only JPG, PNG and GIF allowed.']);
        exit;
    }

    // Validate file size (5MB max)
    if ($file['size'] > 5 * 1024 * 1024) {
        echo json_encode(['success' => false, 'message' => 'File too large. Maximum size is 5MB.']);
        exit;
    }

    if (move_uploaded_file($file['tmp_name'], $targetPath)) {
        echo json_encode(['success' => true, 'path' => $publicPath]);
    } else {
        echo json_encode(['success' => false, 'message' => 'Failed to upload file']);
    }
} else {
    echo json_encode(['success' => false, 'message' => 'No file uploaded']);
}
?>