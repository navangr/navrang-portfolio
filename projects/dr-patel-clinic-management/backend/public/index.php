<?php
declare(strict_types=1);

/**
 * Dr. Patel Clinic API — PHP 8.2+ / MySQL 8.
 * Configure the API on HTTPS PHP hosting. Never commit config.php or secrets.
 */
$configFile = dirname(__DIR__) . '/config.php';
if (!is_file($configFile)) {
    http_response_code(503);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode(['error' => 'API is not configured. Copy config.example.php to config.php and set database credentials.']);
    exit;
}
$config = require $configFile;

$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
$allowedOrigin = (string)($config['app_origin'] ?? '');
if ($origin !== '' && $origin === $allowedOrigin) {
    header('Access-Control-Allow-Origin: ' . $origin);
    header('Vary: Origin');
    header('Access-Control-Allow-Credentials: false');
    header('Access-Control-Allow-Headers: Content-Type, Authorization');
    header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
}
header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store');

if (($_SERVER['REQUEST_METHOD'] ?? 'GET') === 'OPTIONS') {
    http_response_code(204);
    exit;
}
if ($origin !== '' && $origin !== $allowedOrigin) {
    respond(403, ['error' => 'Origin not allowed.']);
}

try {
    $dsn = sprintf('mysql:host=%s;port=%s;dbname=%s;charset=utf8mb4',
        $config['db_host'], $config['db_port'] ?? '3306', $config['db_name']);
    $pdo = new PDO($dsn, $config['db_user'], $config['db_password'], [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES => false,
    ]);
} catch (Throwable $e) {
    error_log('Clinic API database connection failed: ' . $e->getMessage());
    respond(503, ['error' => 'Database connection is unavailable. Check server configuration.']);
}

function respond(int $status, array $data): never {
    http_response_code($status);
    echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_INVALID_UTF8_SUBSTITUTE);
    exit;
}
function body(): array {
    $raw = file_get_contents('php://input') ?: '';
    $data = json_decode($raw, true);
    return is_array($data) ? $data : [];
}
function requiredString(array $data, string $key, int $max = 190): string {
    $value = trim((string)($data[$key] ?? ''));
    if ($value === '' || mb_strlen($value) > $max) respond(422, ['error' => "A valid {$key} is required."]);
    return $value;
}
function optionalString(array $data, string $key, int $max = 2000): ?string {
    $value = trim((string)($data[$key] ?? ''));
    if ($value === '') return null;
    if (mb_strlen($value) > $max) respond(422, ['error' => "{$key} is too long."]);
    return $value;
}
function currentUser(PDO $pdo): array {
    $header = $_SERVER['HTTP_AUTHORIZATION'] ?? '';
    if (!preg_match('/^Bearer\s+([A-Za-z0-9_-]{40,})$/', $header, $match)) {
        respond(401, ['error' => 'Sign in is required.']);
    }
    $hash = hash('sha256', $match[1]);
    $stmt = $pdo->prepare('SELECT u.id,u.clinic_id,u.default_branch_id,u.full_name,u.email,u.role
        FROM api_tokens t JOIN users u ON u.id=t.user_id
        WHERE t.token_hash=? AND t.expires_at>NOW() AND u.is_active=1 LIMIT 1');
    $stmt->execute([$hash]);
    $user = $stmt->fetch();
    if (!$user) respond(401, ['error' => 'Session expired. Sign in again.']);
    return $user;
}
function audit(PDO $pdo, array $user, string $action, string $entity, ?int $id = null): void {
    $stmt = $pdo->prepare('INSERT INTO audit_logs (clinic_id,user_id,action,entity_type,entity_id,ip_address) VALUES (?,?,?,?,?,?)');
    $stmt->execute([$user['clinic_id'],$user['id'],$action,$entity,$id,$_SERVER['REMOTE_ADDR'] ?? null]);
}
function branchId(PDO $pdo, int $clinicId, mixed $value, ?int $fallback = null): int {
    if ($value === null || $value === '') {
        if ($fallback) return $fallback;
        respond(422, ['error' => 'Select a clinic branch.']);
    }
    if (is_numeric($value)) {
        $stmt = $pdo->prepare('SELECT id FROM branches WHERE id=? AND clinic_id=? AND is_active=1');
        $stmt->execute([(int)$value,$clinicId]);
    } else {
        $stmt = $pdo->prepare('SELECT id FROM branches WHERE name=? AND clinic_id=? AND is_active=1');
        $stmt->execute([trim((string)$value),$clinicId]);
    }
    $id = $stmt->fetchColumn();
    if (!$id) respond(422, ['error' => 'The selected branch does not exist or is inactive. Add it in Branch setup first.']);
    return (int)$id;
}
function patientId(PDO $pdo, int $clinicId, string $identifier): int {
    $stmt = $pdo->prepare('SELECT id FROM patients WHERE clinic_id=? AND (patient_number=? OR mobile=?) LIMIT 1');
    $stmt->execute([$clinicId,$identifier,$identifier]);
    $id = $stmt->fetchColumn();
    if (!$id) respond(404, ['error' => 'Patient not found. Check the patient number or mobile number.']);
    return (int)$id;
}
function visitId(PDO $pdo, int $clinicId, ?string $identifier): ?int {
    if (!$identifier) return null;
    $stmt = $pdo->prepare('SELECT id FROM visits WHERE clinic_id=? AND visit_number=? LIMIT 1');
    $stmt->execute([$clinicId,$identifier]);
    $id = $stmt->fetchColumn();
    if (!$id) respond(404, ['error' => 'Visit reference not found.']);
    return (int)$id;
}
function routePath(): string {
    $path = parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH) ?: '/';
    return '/' . trim(preg_replace('#^/api#', '', $path), '/');
}

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
$path = routePath();
$parts = array_values(array_filter(explode('/', trim($path, '/')), 'strlen'));

if ($method === 'GET' && $path === '/health') {
    respond(200, ['ok' => true, 'service' => 'dr-patel-clinic-api', 'database' => 'connected']);
}

if ($path === '/auth/login' && $method === 'POST') {
    $data = body();
    $email = strtolower(requiredString($data, 'email', 190));
    $password = (string)($data['password'] ?? '');
    if (!filter_var($email, FILTER_VALIDATE_EMAIL) || $password === '') respond(422, ['error' => 'Enter a valid email and password.']);
    $stmt = $pdo->prepare('SELECT id,clinic_id,default_branch_id,full_name,email,password_hash,role FROM users WHERE email=? AND is_active=1 LIMIT 1');
    $stmt->execute([$email]);
    $user = $stmt->fetch();
    if (!$user || !password_verify($password, $user['password_hash'])) {
        usleep(250000);
        respond(401, ['error' => 'Email or password is incorrect.']);
    }
    $token = rtrim(strtr(base64_encode(random_bytes(48)), '+/', '-_'), '=');
    $tokenHash = hash('sha256', $token);
    $stmt = $pdo->prepare('INSERT INTO api_tokens (user_id,token_hash,expires_at) VALUES (?,?,DATE_ADD(NOW(), INTERVAL 8 HOUR))');
    $stmt->execute([$user['id'],$tokenHash]);
    $pdo->prepare('UPDATE users SET last_login_at=NOW() WHERE id=?')->execute([$user['id']]);
    unset($user['password_hash']);
    respond(200, ['token' => $token, 'user' => $user, 'expires_in' => 28800]);
}

if ($path === '/auth/logout' && $method === 'POST') {
    $header = $_SERVER['HTTP_AUTHORIZATION'] ?? '';
    if (preg_match('/^Bearer\s+([A-Za-z0-9_-]{40,})$/', $header, $match)) {
        $pdo->prepare('DELETE FROM api_tokens WHERE token_hash=?')->execute([hash('sha256',$match[1])]);
    }
    respond(200, ['ok' => true]);
}

$user = currentUser($pdo);
$clinicId = (int)$user['clinic_id'];
$userId = (int)$user['id'];

if ($path === '/auth/me' && $method === 'GET') respond(200, ['user' => $user]);

if ($path === '/branches' && $method === 'GET') {
    $stmt=$pdo->prepare('SELECT id,code,name,address,phone,email FROM branches WHERE clinic_id=? AND is_active=1 ORDER BY name');
    $stmt->execute([$clinicId]); respond(200,['data'=>$stmt->fetchAll()]);
}
if ($path === '/branches' && $method === 'POST') {
    $d=body();$name=requiredString($d,'branch_name');
    $stmt=$pdo->prepare('INSERT INTO branches (clinic_id,code,name,address,phone,email) VALUES (?,?,?,?,?,?)');
    $stmt->execute([$clinicId,optionalString($d,'branch_code',32),$name,optionalString($d,'address'),optionalString($d,'phone',32),optionalString($d,'email',190)]);
    $id=(int)$pdo->lastInsertId();audit($pdo,$user,'create','branch',$id);respond(201,['id'=>$id,'message'=>'Branch created.']);
}

if ($path === '/patients' && $method === 'GET') {
    $q=trim((string)($_GET['q']??''));$like='%'.$q.'%';
    $stmt=$pdo->prepare('SELECT p.id,p.patient_number,p.full_name,p.preferred_name,p.mobile,p.age,p.gender,p.city,p.created_at,
        b.name AS registration_branch FROM patients p LEFT JOIN branches b ON b.id=p.registration_branch_id
        WHERE p.clinic_id=? AND (? = "" OR p.full_name LIKE ? OR p.patient_number LIKE ? OR p.mobile LIKE ?)
        ORDER BY p.created_at DESC LIMIT 250');
    $stmt->execute([$clinicId,$q,$like,$like,$like]);respond(200,['data'=>$stmt->fetchAll()]);
}
if ($path === '/patients' && $method === 'POST') {
    $d=body();$name=requiredString($d,'full_name');$mobile=requiredString($d,'mobile',32);
    $branch=branchId($pdo,$clinicId,$d['branch']??null,(int)($user['default_branch_id']??0) ?: null);
    $dup=$pdo->prepare('SELECT id,patient_number FROM patients WHERE clinic_id=? AND mobile=? LIMIT 1');
    $dup->execute([$clinicId,$mobile]);$existing=$dup->fetch();
    if($existing)respond(409,['error'=>'A patient with this mobile number already exists.','existing_patient'=>$existing]);
    $stmt=$pdo->prepare('INSERT INTO patients (clinic_id,registration_branch_id,patient_number,full_name,preferred_name,dob,age,gender,preferred_language,mobile,alternate_mobile,address,city,pincode,referrer,notes,created_by)
        VALUES (?,?,?, ?,?,?,?,?,?,?,?,?,?,?,?,?,?)');
    $stmt->execute([$clinicId,$branch,'PENDING',$name,optionalString($d,'preferred_name'),(($d['dob']??'')!==''?$d['dob']:null),($d['age']??'')!==''?(int)$d['age']:null,optionalString($d,'gender',32),optionalString($d,'language',16),$mobile,optionalString($d,'alternate_mobile',32),optionalString($d,'address'),optionalString($d,'city',100),optionalString($d,'pincode',12),optionalString($d,'referrer'),optionalString($d,'notes'),$userId]);
    $id=(int)$pdo->lastInsertId();$number='PT-'.str_pad((string)$id,6,'0',STR_PAD_LEFT);
    $pdo->prepare('UPDATE patients SET patient_number=? WHERE id=?')->execute([$number,$id]);
    audit($pdo,$user,'create','patient',$id);respond(201,['id'=>$id,'patient_number'=>$number,'message'=>'Patient saved.']);
}
if (count($parts)===2 && $parts[0]==='patients' && ctype_digit($parts[1]) && $method==='GET') {
    $stmt=$pdo->prepare('SELECT * FROM patients WHERE id=? AND clinic_id=?');$stmt->execute([(int)$parts[1],$clinicId]);
    $row=$stmt->fetch();if(!$row)respond(404,['error'=>'Patient not found.']);respond(200,['data'=>$row]);
}

if (count($parts)===3 && $parts[0]==='patients' && ctype_digit($parts[1]) && $parts[2]==='history' && $method==='GET') {
    $patient=(int)$parts[1];
    $stmt=$pdo->prepare('SELECT id,patient_number,full_name,mobile,age,gender,address,city FROM patients WHERE id=? AND clinic_id=?');
    $stmt->execute([$patient,$clinicId]);$record=$stmt->fetch();if(!$record)respond(404,['error'=>'Patient not found.']);
    $stmt=$pdo->prepare('SELECT v.id,v.visit_number,v.visit_date,v.visit_type,v.complaint,v.clinical_notes,v.treatment_name,v.charged_amount,b.name AS branch FROM visits v JOIN branches b ON b.id=v.branch_id WHERE v.patient_id=? AND v.clinic_id=? ORDER BY v.visit_date DESC,v.id DESC');
    $stmt->execute([$patient,$clinicId]);$visits=$stmt->fetchAll();
    $stmt=$pdo->prepare('SELECT id,visit_id,prescription_date,doctor_name,assessment,advice,medicine,strength,dosage,route,frequency,duration,instructions,review_date,status FROM prescriptions WHERE patient_id=? AND clinic_id=? ORDER BY prescription_date DESC,id DESC');
    $stmt->execute([$patient,$clinicId]);$prescriptions=$stmt->fetchAll();
    $stmt=$pdo->prepare('SELECT id,receipt_number,transaction_date,transaction_type,amount,payment_method,payment_status,reference_number FROM payments WHERE patient_id=? AND clinic_id=? ORDER BY transaction_date DESC,id DESC');
    $stmt->execute([$patient,$clinicId]);$payments=$stmt->fetchAll();
    $stmt=$pdo->prepare('SELECT id,followup_date,followup_time,followup_type,status,reminder_preference,notes FROM followups WHERE patient_id=? AND clinic_id=? ORDER BY followup_date DESC,id DESC');
    $stmt->execute([$patient,$clinicId]);$followups=$stmt->fetchAll();
    respond(200,['patient'=>$record,'visits'=>$visits,'prescriptions'=>$prescriptions,'payments'=>$payments,'followups'=>$followups]);
}
if (count($parts)===2 && $parts[0]==='patients' && ctype_digit($parts[1]) && $method==='PUT') {
    $id=(int)$parts[1];$d=body();
    $check=$pdo->prepare('SELECT id FROM patients WHERE id=? AND clinic_id=?');$check->execute([$id,$clinicId]);if(!$check->fetchColumn())respond(404,['error'=>'Patient not found.']);
    $stmt=$pdo->prepare('UPDATE patients SET full_name=?,preferred_name=?,dob=?,age=?,gender=?,preferred_language=?,mobile=?,alternate_mobile=?,address=?,city=?,pincode=?,referrer=?,notes=? WHERE id=? AND clinic_id=?');
    $stmt->execute([requiredString($d,'full_name'),optionalString($d,'preferred_name'),(($d['dob']??'')!==''?$d['dob']:null),($d['age']??'')!==''?(int)$d['age']:null,optionalString($d,'gender',32),optionalString($d,'language',16),requiredString($d,'mobile',32),optionalString($d,'alternate_mobile',32),optionalString($d,'address'),optionalString($d,'city',100),optionalString($d,'pincode',12),optionalString($d,'referrer'),optionalString($d,'notes'),$id,$clinicId]);
    audit($pdo,$user,'update','patient',$id);respond(200,['message'=>'Patient updated.']);
}

if ($path === '/treatments' && $method === 'GET') {
    $stmt=$pdo->prepare('SELECT id,code,treatment_name,category,description,duration_minutes,current_price,tax_percent,is_active FROM treatments WHERE clinic_id=? ORDER BY treatment_name');
    $stmt->execute([$clinicId]);respond(200,['data'=>$stmt->fetchAll()]);
}
if ($path === '/treatments' && $method === 'POST') {
    $d=body();$name=requiredString($d,'treatment_name');$price=(float)($d['price']??-1);
    if($price<0)respond(422,['error'=>'Treatment price must be zero or greater.']);
    $stmt=$pdo->prepare('INSERT INTO treatments (clinic_id,code,treatment_name,category,description,duration_minutes,current_price,tax_percent,is_active,created_by) VALUES (?,?,?,?,?,?,?,?,?,?)');
    $stmt->execute([$clinicId,optionalString($d,'code',32),$name,optionalString($d,'category',80),optionalString($d,'description'),($d['duration']??'')!==''?(int)$d['duration']:null,$price,(float)($d['tax']??0),strtolower((string)($d['status']??'active'))==='active'?1:0,$userId]);
    $id=(int)$pdo->lastInsertId();audit($pdo,$user,'create','treatment',$id);respond(201,['id'=>$id,'message'=>'Treatment saved.']);
}

if ($path === '/visits' && $method === 'GET') {
    $stmt=$pdo->prepare('SELECT v.id,v.visit_number,v.visit_date,v.visit_type,v.complaint,v.treatment_name,v.charged_amount,p.patient_number,p.full_name,b.name AS branch
        FROM visits v JOIN patients p ON p.id=v.patient_id JOIN branches b ON b.id=v.branch_id WHERE v.clinic_id=? ORDER BY v.visit_date DESC,v.id DESC LIMIT 250');
    $stmt->execute([$clinicId]);respond(200,['data'=>$stmt->fetchAll()]);
}
if ($path === '/visits' && $method === 'POST') {
    $d=body();$pid=patientId($pdo,$clinicId,requiredString($d,'patient_lookup',64));$branch=branchId($pdo,$clinicId,$d['branch']??null,(int)($user['default_branch_id']??0) ?: null);
    $stmt=$pdo->prepare('INSERT INTO visits (clinic_id,branch_id,patient_id,visit_number,visit_date,visit_type,previous_visit_date,complaint,clinical_notes,blood_pressure,pulse,temperature,weight,treatment_name,charged_amount,created_by)
      VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)');
    $stmt->execute([$clinicId,$branch,$pid,'PENDING',$d['visit_date']??date('Y-m-d'),$d['visit_type']??'Consultation',(($d['previous_date']??'')!==''?$d['previous_date']:null),requiredString($d,'complaint'),optionalString($d,'clinical_notes'),optionalString($d,'bp',32),optionalString($d,'pulse',32),optionalString($d,'temperature',32),optionalString($d,'weight',32),optionalString($d,'treatment',190),(float)($d['fee']??0),$userId]);
    $id=(int)$pdo->lastInsertId();$number='VIS-'.str_pad((string)$id,6,'0',STR_PAD_LEFT);$pdo->prepare('UPDATE visits SET visit_number=? WHERE id=?')->execute([$number,$id]);
    audit($pdo,$user,'create','visit',$id);respond(201,['id'=>$id,'visit_number'=>$number,'message'=>'Visit saved.']);
}

if ($path === '/prescriptions' && $method === 'POST') {
    $d=body();$pid=patientId($pdo,$clinicId,requiredString($d,'patient_id',64));$vid=visitId($pdo,$clinicId,requiredString($d,'visit_id',32));
    $stmt=$pdo->prepare('SELECT id FROM visits WHERE id=? AND patient_id=?');$stmt->execute([$vid,$pid]);if(!$stmt->fetchColumn())respond(422,['error'=>'The visit does not belong to this patient.']);
    $status=($d['status']??'Draft')==='Doctor approved'?'Doctor approved':'Draft';
    $stmt=$pdo->prepare('INSERT INTO prescriptions (clinic_id,patient_id,visit_id,prescription_date,doctor_name,assessment,advice,medicine,strength,dosage,route,frequency,duration,instructions,review_date,status,created_by) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)');
    $stmt->execute([$clinicId,$pid,$vid,$d['prescription_date']??date('Y-m-d'),optionalString($d,'doctor',190)??$user['full_name'],optionalString($d,'assessment'),optionalString($d,'advice'),optionalString($d,'medicine',190),optionalString($d,'strength',80),optionalString($d,'dosage',120),optionalString($d,'route',50),optionalString($d,'frequency',120),optionalString($d,'duration',80),optionalString($d,'instructions'),(($d['review_date']??'')!==''?$d['review_date']:null),$status,$userId]);
    $id=(int)$pdo->lastInsertId();audit($pdo,$user,'create','prescription',$id);respond(201,['id'=>$id,'message'=>'Prescription saved. Doctor approval is recorded as entered.']);
}

if ($path === '/payments' && $method === 'GET') {
    $stmt=$pdo->prepare('SELECT py.id,py.receipt_number,py.transaction_date,py.transaction_type,py.amount,py.payment_method,py.payment_status,p.patient_number,p.full_name,b.name AS branch
      FROM payments py JOIN patients p ON p.id=py.patient_id JOIN branches b ON b.id=py.branch_id WHERE py.clinic_id=? ORDER BY py.transaction_date DESC,py.id DESC LIMIT 250');
    $stmt->execute([$clinicId]);respond(200,['data'=>$stmt->fetchAll()]);
}
if ($path === '/payments' && $method === 'POST') {
    $d=body();$pid=patientId($pdo,$clinicId,requiredString($d,'patient',64));$branch=branchId($pdo,$clinicId,$d['branch']??null,(int)($user['default_branch_id']??0) ?: null);
    $visit=visitId($pdo,$clinicId,optionalString($d,'visit',32));$amount=(float)($d['amount']??0);
    if($amount<=0)respond(422,['error'=>'Payment amount must be greater than zero.']);
    $type=str_starts_with(strtolower((string)($d['type']??'credit')),'debit')?'debit':'credit';
    $methodName=(string)($d['method']??'');$allowed=['Cash','UPI','Debit card','Credit card','Bank transfer','Cheque'];
    if(!in_array($methodName,$allowed,true))respond(422,['error'=>'Select a supported payment method.']);
    $status=in_array($d['status']??'Completed',['Completed','Pending','Failed'],true)?$d['status']:'Completed';
    $stmt=$pdo->prepare('INSERT INTO payments (clinic_id,branch_id,patient_id,visit_id,receipt_number,transaction_date,transaction_type,amount,payment_method,reference_number,payment_status,notes,created_by)
      VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?)');
    $stmt->execute([$clinicId,$branch,$pid,$visit,'PENDING',$d['transaction_date']??date('Y-m-d'),$type,$amount,$methodName,optionalString($d,'reference',120),$status,optionalString($d,'notes'),$userId]);
    $id=(int)$pdo->lastInsertId();$receipt='RCPT-'.str_pad((string)$id,7,'0',STR_PAD_LEFT);$pdo->prepare('UPDATE payments SET receipt_number=? WHERE id=?')->execute([$receipt,$id]);
    audit($pdo,$user,'create','payment',$id);respond(201,['id'=>$id,'receipt_number'=>$receipt,'message'=>'Payment saved.']);
}

if ($path === '/followups' && $method === 'GET') {
    $stmt=$pdo->prepare('SELECT f.id,f.followup_date,f.followup_time,f.followup_type,f.status,p.patient_number,p.full_name,b.name AS branch
      FROM followups f JOIN patients p ON p.id=f.patient_id JOIN branches b ON b.id=f.branch_id WHERE f.clinic_id=? ORDER BY f.followup_date ASC LIMIT 250');
    $stmt->execute([$clinicId]);respond(200,['data'=>$stmt->fetchAll()]);
}
if ($path === '/followups' && $method === 'POST') {
    $d=body();$pid=patientId($pdo,$clinicId,requiredString($d,'patient',64));$branch=branchId($pdo,$clinicId,$d['branch']??null,(int)($user['default_branch_id']??0) ?: null);
    $visit=visitId($pdo,$clinicId,optionalString($d,'visit',32));
    $stmt=$pdo->prepare('INSERT INTO followups (clinic_id,branch_id,patient_id,visit_id,followup_date,followup_time,followup_type,status,reminder_preference,notes,created_by) VALUES (?,?,?,?,?,?,?,?,?,?,?)');
    $stmt->execute([$clinicId,$branch,$pid,$visit,requiredString($d,'followup_date',10),(($d['followup_time']??'')!==''?$d['followup_time']:null),$d['type']??'Routine review',$d['status']??'Scheduled',optionalString($d,'reminder',80),optionalString($d,'notes'),$userId]);
    $id=(int)$pdo->lastInsertId();audit($pdo,$user,'create','followup',$id);respond(201,['id'=>$id,'message'=>'Follow-up saved.']);
}

if ($path === '/dashboard' && $method === 'GET') {
    $stmt=$pdo->prepare('SELECT COUNT(*) FROM patients WHERE clinic_id=?');$stmt->execute([$clinicId]);$patients=(int)$stmt->fetchColumn();
    $stmt=$pdo->prepare('SELECT COUNT(*) FROM patients WHERE clinic_id=? AND DATE(created_at)=CURDATE()');$stmt->execute([$clinicId]);$newPatients=(int)$stmt->fetchColumn();
    $stmt=$pdo->prepare('SELECT COUNT(*) FROM visits WHERE clinic_id=? AND visit_date=CURDATE()');$stmt->execute([$clinicId]);$visits=(int)$stmt->fetchColumn();
    $stmt=$pdo->prepare("SELECT COALESCE(SUM(amount),0) FROM payments WHERE clinic_id=? AND transaction_date=CURDATE() AND payment_status='Completed' AND transaction_type='credit'");$stmt->execute([$clinicId]);$collections=(float)$stmt->fetchColumn();
    $stmt=$pdo->prepare("SELECT COALESCE((SELECT SUM(charged_amount) FROM visits WHERE clinic_id=?),0)-COALESCE((SELECT SUM(CASE WHEN transaction_type='credit' THEN amount ELSE -amount END) FROM payments WHERE clinic_id=? AND payment_status='Completed'),0)");$stmt->execute([$clinicId,$clinicId]);$outstanding=(float)$stmt->fetchColumn();
    respond(200,['data'=>['total_patients'=>$patients,'new_patients_today'=>$newPatients,'visits_today'=>$visits,'collections_today'=>$collections,'outstanding_balance'=>$outstanding]]);
}

respond(404, ['error' => 'Endpoint not found.']);
