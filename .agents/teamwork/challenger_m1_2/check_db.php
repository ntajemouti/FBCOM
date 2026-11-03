<?php
$dbPath = 'C:/Users/k.alilou/.gemini/antigravity/scratch/fbcom/backend/database/database.sqlite';
$pdo = new PDO('sqlite:' . $dbPath);
$pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

$tables = ['services', 'projects', 'partners', 'users', 'site_settings', 'team_members'];
foreach ($tables as $table) {
    try {
        $stmt = $pdo->query("SELECT COUNT(*) FROM $table");
        $count = $stmt->fetchColumn();
        echo "$table count: $count\n";
    } catch (Exception $e) {
        echo "$table error: " . $e->getMessage() . "\n";
    }
}

echo "\n--- Services list ---\n";
$stmt = $pdo->query("SELECT id, title, category_name FROM services ORDER BY `order` ASC");
while ($row = $stmt->fetch(PDO::FETCH_ASSOC)) {
    echo "ID {$row['id']}: [{$row['category_name']}] {$row['title']}\n";
}

echo "\n--- Projects list ---\n";
$stmt = $pdo->query("SELECT id, title, client, year FROM projects ORDER BY id ASC");
while ($row = $stmt->fetch(PDO::FETCH_ASSOC)) {
    echo "ID {$row['id']}: ({$row['year']}) {$row['title']} | Client: {$row['client']}\n";
}

echo "\n--- Users / Leadership ---\n";
$stmt = $pdo->query("SELECT id, name, email FROM users");
while ($row = $stmt->fetch(PDO::FETCH_ASSOC)) {
    echo "User {$row['id']}: {$row['name']} ({$row['email']})\n";
}

echo "\n--- Site Settings ---\n";
$stmt = $pdo->query("SELECT `key`, `value` FROM site_settings");
while ($row = $stmt->fetch(PDO::FETCH_ASSOC)) {
    echo "Setting {$row['key']}: {$row['value']}\n";
}
