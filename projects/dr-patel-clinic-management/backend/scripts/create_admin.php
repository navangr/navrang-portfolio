<?php
declare(strict_types=1);
if (PHP_SAPI !== 'cli') { http_response_code(403); exit("CLI only\n"); }
$configPath = dirname(__DIR__) . '/config.php';
if (!is_file($configPath)) exit("Copy config.example.php to config.php and configure the database first.\n");
$config = require $configPath;
$dsn = sprintf('mysql:host=%s;port=%s;dbname=%s;charset=utf8mb4',$config['db_host'],$config['db_port']??'3306',$config['db_name']);
$pdo = new PDO($dsn,$config['db_user'],$config['db_password'],[PDO::ATTR_ERRMODE=>PDO::ERRMODE_EXCEPTION]);
$name = trim((string)getenv('ADMIN_NAME'));
$email = strtolower(trim((string)getenv('ADMIN_EMAIL')));
$password = (string)getenv('ADMIN_PASSWORD');
$clinicId = (int)(getenv('CLINIC_ID') ?: 1);
$branchId = (int)(getenv('BRANCH_ID') ?: 1);
if ($name==='' || !filter_var($email,FILTER_VALIDATE_EMAIL) || strlen($password)<12) {
    exit("Set ADMIN_NAME, ADMIN_EMAIL and ADMIN_PASSWORD (minimum 12 characters) in the CLI environment.\n");
}
$stmt=$pdo->prepare('SELECT id FROM users WHERE clinic_id=? AND email=?');
$stmt->execute([$clinicId,$email]);
if($stmt->fetchColumn()) exit("A user with this email already exists for this clinic.\n");
$stmt=$pdo->prepare("INSERT INTO users (clinic_id,default_branch_id,full_name,email,password_hash,role) VALUES (?,?,?,?,?,'doctor')");
$stmt->execute([$clinicId,$branchId,$name,$email,password_hash($password,PASSWORD_DEFAULT)]);
echo "Doctor account created. Store the password in your approved password manager and remove it from the shell environment.\n";
