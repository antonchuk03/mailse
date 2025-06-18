<?php
header('Content-Type: application/json');

// Тип (works, blogs, events)
$type = $_GET['type'] ?? null;

if (!$type || !in_array($type, ['works', 'blogs', 'events'])) {
    echo json_encode(['success' => false, 'message' => 'Invalid or missing type']);
    exit;
}

// Визначаємо файл
$file = __DIR__ . "/$type.json";

// Віддаємо вміст або порожній масив
if (file_exists($file)) {
    echo file_get_contents($file);
} else {
    echo json_encode([]);
}
?>
