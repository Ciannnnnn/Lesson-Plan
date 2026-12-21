<?php
$loginMessage = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $email = $_POST['email'] ?? '';
    $password = $_POST['password'] ?? '';

    if (empty($email) || empty($password)) {
        $loginMessage = 'Please enter both email and password.';
    } elseif ($email == "email@gmail.com" && $password == "password") {
        header('Location: Pages/dashboard.php');
        exit;
    } else {
        $loginMessage = 'Invalid email or password.';
    }
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="theme-color" content="#18211d">
    <title>Sign in | Lesson Plan</title>
    <link rel="stylesheet" href="CSS/style.css">
  
</head>
<body>
    <div class="page">
        <header class="topbar">
            <a class="brand" href="index.php" aria-label="Lesson Plan home">
                <span>Lesson Planner</span>
            </a>
        </header>

        <main class="content">
            <section class="intro" aria-labelledby="page-title">
                <h1 id="page-title">Make room for meaningful learning.</h1>
                <p class="intro-copy">A little preparation can open up a world of possibility. Pick up where your next great lesson begins.</p>
            </section>

            <section class="login-panel" aria-labelledby="login-title">
                <div class="panel-heading">
                    <h2 id="login-title">Welcome back</h2>
                    <p>Sign in to continue to your lesson plans.</p>
                </div>

                <form method="post" action="">
                    <div class="field">
                        <label for="email">Email address</label>
                        <input id="email" name="email" type="email" placeholder="Enter your email" autocomplete="username" required>
                    </div>

                    <div class="field">
                        <label for="password">Password</label>
                        <input id="password" name="password" type="password" placeholder="Enter your password" autocomplete="current-password" required>
                    </div>

                    <div class="form-options">
                        <label class="remember" for="remember">
                            <input id="remember" name="remember" type="checkbox">
                            <span>Remember me</span>
                        </label>
                        <a href="#forgot-password">Forgot password?</a>
                    </div>

                    <button class="submit-button" type="submit">Sign in</button>
                    <?php if ($loginMessage !== ''): ?>
                        
                    <?php endif; ?>
                </form>

                
            </section>
        </main>

        <footer class="footer">
            <span>&copy; <?php echo date('Y'); ?> PRMSU IBA</span>
        </footer>
    </div>
</body>
</html>