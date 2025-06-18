<?php
use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

require 'vendor/autoload.php';

header('Content-Type: text/plain; charset=utf-8');

$mail = new PHPMailer(true);

try {
    // Перевірка наявності всіх полів
    if (!isset($_POST["user-name"], $_POST["user-email"], $_POST["user-subject"], $_POST["user-message"])) {
        echo "Error: not all fields are filled in!";
        exit;
    }

    // Отримуємо значення полів
    $userName = htmlspecialchars($_POST["user-name"]);
    $userEmail = filter_var($_POST["user-email"], FILTER_SANITIZE_EMAIL);
    $userSubject = htmlspecialchars($_POST["user-subject"]);
    $userMessage = htmlspecialchars($_POST["user-message"]);

    // Перевірка коректності email
    if (!filter_var($userEmail, FILTER_VALIDATE_EMAIL)) {
        echo "Error: invalid email!";
        exit;
    }

    $mail->CharSet = 'UTF-8';
    $mail->Encoding = 'base64';

    $mail->isSMTP();
    $mail->Host = 'smtp.gmail.com';
    $mail->SMTPAuth = true;
    $mail->Username = 'sashamntr10@gmail.com'; // Твоя пошта
    $mail->Password = 'swhfyqjvitzxslvl'; // Пароль додатка
    $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
    $mail->Port = 587;

    $mail->setFrom('sashamntr10@gmail.com', 'Ma1lse');
    $mail->addAddress('sashamntr10@gmail.com'); // Куди надсилати лист

    $mail->addReplyTo($userEmail, $userName); // Автоматичне поле "Відповісти на"

    $mail->isHTML(false);
    $mail->Subject = 'New message from Ma1lse Website';
    $mail->Body = "Name: $userName\n"
        . "Email: $userEmail\n\n"
        . "Subject: $userSubject\n"
        . "Message:\n$userMessage";

    if ($mail->send()) {
        echo 'success';
    } else {
        echo "Error: " . $mail->ErrorInfo;
    }
} catch (Exception $e) {
    echo "Error: " . $mail->ErrorInfo;
}
?>