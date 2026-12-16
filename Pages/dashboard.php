<?php
session_start();
$username = $_SESSION['username'] ?? 'user';
$page = 'dashboard';
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Dashboard | Lesson Planner</title>
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500&family=Lora:wght@600&display=swap">
    <link rel="stylesheet" href="../CSS/homepage.css">
</head>
<body>
    <?php include 'include.php'; ?>

    <main class="content">
        <section class="glass-card" aria-label="Dashboard content">
        </section>
    </main>
</body>
</html>
