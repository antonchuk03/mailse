<?php
// Показуємо усі помилки під час відладки
ini_set('display_errors', 1);
error_reporting(E_ALL);

header('Content-Type: application/json');

/**
 * Проста функція для діагностичного логу.
 */
function log_diag(string $msg): void
{
    file_put_contents(
        __DIR__ . '/log.txt',
        date('[Y-m-d H:i:s] ') . $msg . PHP_EOL,
        FILE_APPEND
    );
}

// ----- 1. Перевірка типу даних --------------------------------------------
$type = $_GET['type'] ?? null;
log_diag('Type param = ' . var_export($type, true));

$allowedTypes = ['works', 'blogs', 'events'];
if (!$type || !in_array($type, $allowedTypes, true)) {
    log_diag('Invalid type');
    echo json_encode(['success' => false, 'message' => 'Invalid type']);
    exit;
}

// ----- 2. Читаємо вхідні дані (крім delete / edit дозволяємо лише JSON) ----
$rawInput = file_get_contents('php://input');
log_diag('Raw input: ' . $rawInput);

$input = json_decode($rawInput, true);
if (!isset($_GET['delete'], $_GET['edit']) && !$input) {
    log_diag('Invalid JSON or empty body');
    echo json_encode(['success' => false, 'message' => 'Invalid JSON']);
    exit;
}

// ----- 3. Готуємо директорію й файл ---------------------------------------
$projectDir = '/var/www/ma1lse';

if (!is_dir($projectDir)) {
    // створюємо рекурсивно; 0775 — щоб веб-сервер мав доступ на запис
    if (!mkdir($projectDir, 0775, true) && !is_dir($projectDir)) {
        log_diag("Could not create directory $projectDir");
        echo json_encode(['success' => false, 'message' => 'Server error']);
        exit;
    }
    log_diag("Directory $projectDir created");
}

$file = $projectDir . "/$type.json";
log_diag('Target file: ' . $file);

// Читаємо поточний вміст, якщо є
$data = file_exists($file) ? json_decode(file_get_contents($file), true) : [];
if (!is_array($data)) {
    log_diag('Corrupted JSON. Re-initialising.');
    $data = [];
}

// ----- 4. CRUD-операції ----------------------------------------------------
if (isset($_GET['delete'])) {
    $idx = (int)$_GET['delete'];
    if (isset($data[$idx])) {
        array_splice($data, $idx, 1);
        log_diag("Deleted index $idx");
    } else {
        log_diag("Index $idx not found for delete");
    }
} elseif (isset($_GET['edit'])) {
    $idx = (int)$_GET['edit'];
    if (isset($data[$idx])) {
        $data[$idx] = $input;
        log_diag("Edited index $idx");
    } else {
        log_diag("Index $idx not found for edit");
    }
} else {                // create
    $data[] = $input;
    log_diag('Added new entry');
}

// ----- 5. Записуємо назад у файл ------------------------------------------
$written = file_put_contents(
    $file,
    json_encode($data, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE)
);

if ($written !== false) {
    log_diag('Write OK (' . $written . ' bytes)');
    echo json_encode(['success' => true]);
} else {
    log_diag('Write failed');
    echo json_encode(['success' => false, 'message' => 'Write failed']);
}
?>
