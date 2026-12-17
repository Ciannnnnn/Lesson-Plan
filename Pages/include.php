<?php
$username = $username ?? 'user';
$page = $page ?? '';

$links = [
    'dashboard' => ['Dashboard', 'dashboard.php'],
    'plans'     => ['My Lesson Plans', 'lesson_plans.php'],
    'map'       => ['Curriculum Map', 'curriculum_map.php'],
    'resources' => ['Resources & Library', 'resources.php'],
    'schedules' => ['Class Schedules', 'schedules.php'],
    'analytics' => ['Analytics & Outcomes', 'analytics.php'],
];
?>
<aside class="sidebar">
    <div class="brand">Lesson Planner</div>
    <nav>
        <?php foreach ($links as $key => [$label, $file]): ?>
            <a href="<?= $file ?>" class="<?= $page === $key ? 'active' : '' ?>">
                <?= htmlspecialchars($label) ?>
            </a>
        <?php endforeach; ?>
    </nav>
</aside>

<header class="topbar">
    <div class="breadcrumb">Dashboard &rsaquo; <span>Active Curriculum</span></div>
    <input type="search" class="search" aria-label="Search"
           placeholder="Search lessons, resources, or standards...">
    <details class="profile-menu">
        <summary class="profile">
            <svg class="avatar" viewBox="0 0 30 30" aria-hidden="true">
                <circle cx="15" cy="11" r="5"/>
                <path d="M5 28a10 10 0 0 1 20 0z"/>
            </svg>
            <span><?= htmlspecialchars($username) ?></span>
        </summary>
        <div class="profile-dropdown">
            <a href="settings.php">Settings</a>
            <a href="../index.php">Logout</a>
        </div>
    </details>
</header>
