<?php
declare(strict_types=1);

if (!defined('AYUBOWAN_API')) { http_response_code(404); exit; }

// Traveller reviews. Email and phone stay in private storage and are only returned to the signed-in owner.
const REVIEW_PHOTO_BYTES = 200000;

function reviewSchema(PDO $db): void {
    $db->exec("CREATE TABLE IF NOT EXISTS reviews (id TEXT PRIMARY KEY, request_id TEXT NOT NULL UNIQUE, first_name TEXT NOT NULL, last_name TEXT NOT NULL, email TEXT NOT NULL, phone TEXT NOT NULL, review TEXT NOT NULL, photo BLOB, locale TEXT NOT NULL, consent_version TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'pending', created_at TEXT NOT NULL)");
    $db->exec('CREATE INDEX IF NOT EXISTS reviews_status_created ON reviews(status, created_at)');
}
function normaliseReview(array $data): array {
    $keys = ['firstName','lastName','email','phone','review','photo','consent','locale','website','requestId'];
    if (array_diff(array_keys($data), $keys)) throw new InvalidArgumentException('Unexpected fields');
    foreach (['firstName','lastName'] as $key) {
        $data[$key] = validText($data, $key, 1, 60);
        if (preg_match('/[<>\p{Cc}]|https?:/ui', $data[$key]) !== 0) throw new InvalidArgumentException('Invalid name');
    }
    $data['email'] = validText($data, 'email', 3, 254);
    if (!filter_var($data['email'], FILTER_VALIDATE_EMAIL)) throw new InvalidArgumentException('Invalid email');
    $data['phone'] = validText($data, 'phone', 7, 32);
    $digits = strlen(preg_replace('/\D/', '', $data['phone']));
    if (!preg_match('/^[+\d\s()\-]+$/D', $data['phone']) || $digits < 7 || $digits > 15) throw new InvalidArgumentException('Invalid phone');
    $data['review'] = validText($data, 'review', 10, 1500);
    if (validText($data, 'website', 0, 200) !== '') throw new InvalidArgumentException('Spam');
    if (($data['consent'] ?? null) !== true || !in_array($data['locale'] ?? null, ['en','es'], true)) throw new InvalidArgumentException('Invalid consent or locale');
    if (!is_string($data['requestId'] ?? null) || !preg_match('/^[a-f\d]{8}-[a-f\d]{4}-[1-8][a-f\d]{3}-[89ab][a-f\d]{3}-[a-f\d]{12}$/iD', $data['requestId'])) throw new InvalidArgumentException('Invalid request ID');
    $photo = $data['photo'] ?? '';
    if (!is_string($photo)) throw new InvalidArgumentException('Invalid photo');
    $data['photo'] = $photo === '' ? null : validReviewPhoto($photo);
    return $data;
}
/** The form always sends a small square JPEG. Anything else did not come from it. */
function validReviewPhoto(string $encoded): string {
    $bytes = base64_decode($encoded, true);
    if ($bytes === false || strlen($bytes) > REVIEW_PHOTO_BYTES) throw new InvalidArgumentException('Invalid photo');
    $info = @getimagesizefromstring($bytes);
    if (!$info || $info[2] !== IMAGETYPE_JPEG || $info[0] > 640 || $info[1] > 640) throw new InvalidArgumentException('Invalid photo');
    return $bytes;
}
function reviewRow(array $row): array {
    return ['id'=>$row['id'],'firstName'=>$row['first_name'],'lastName'=>$row['last_name'],'review'=>$row['review'],'hasPhoto'=>(bool)$row['has_photo'],'createdAt'=>$row['created_at']];
}
function sendReviewPhoto(PDO $db, mixed $id, bool $owner): never {
    if (!is_string($id) || !preg_match('/^REV-[A-F0-9]{16}$/D', $id)) reply(['error'=>'Not found'], 404);
    $query = $db->prepare('SELECT photo FROM reviews WHERE id=?' . ($owner ? '' : " AND status='published'"));
    $query->execute([$id]); $photo = $query->fetchColumn(); $query->closeCursor();
    if (!is_string($photo) || $photo === '') reply(['error'=>'Not found'], 404);
    header('Content-Type: image/jpeg');
    header('Content-Length: ' . strlen($photo));
    header("Content-Security-Policy: default-src 'none'; sandbox");
    if (!$owner) header('Cache-Control: public, max-age=300');
    echo $photo;
    exit;
}
function notifyReview(array $config, string $id, array $data): void {
    // Optional, like enquiry notifications. The saved review never depends on it.
    if (empty($config['resend_api_key']) || empty($config['booking_email']) || empty($config['email_from'])) return;
    try {
        $payload = ['from'=>$config['email_from'],'to'=>[$config['booking_email']],'subject'=>'New review waiting for approval','text'=>"{$data['firstName']} {$data['lastName']} wrote a review. Publish or hide it at https://ayubowanbarcelona.es/studio/\n\n" . $data['review']];
        $curl = curl_init('https://api.resend.com/emails');
        curl_setopt_array($curl,[CURLOPT_POST=>true,CURLOPT_RETURNTRANSFER=>true,CURLOPT_TIMEOUT=>8,CURLOPT_CONNECTTIMEOUT=>3,CURLOPT_HTTPHEADER=>['Authorization: Bearer ' . $config['resend_api_key'],'Content-Type: application/json','Idempotency-Key: review/' . $id],CURLOPT_POSTFIELDS=>json_encode($payload,JSON_THROW_ON_ERROR)]);
        curl_exec($curl); curl_close($curl);
    } catch (Throwable) { /* The review stays available in Studio. */ }
}
function publicReviewRequest(PDO $db, array $config, string $path, string $method, string $salt): never {
    if ($path === '/api/reviews/photo') {
        if ($method !== 'GET') {header('Allow: GET'); reply(['error'=>'Method not allowed'],405);}
        sendReviewPhoto($db, $_GET['id'] ?? null, false);
    }
    if ($method === 'GET') {
        $rows = $db->query("SELECT id,first_name,last_name,review,photo IS NOT NULL AS has_photo,created_at FROM reviews WHERE status='published' ORDER BY created_at DESC LIMIT 200")->fetchAll();
        reply(['reviews'=>array_map(reviewRow(...), $rows)]);
    }
    if ($method !== 'POST') {header('Allow: GET, POST'); reply(['error'=>'Method not allowed'],405);}
    requireOrigin(); $body = requestBody(300000);
    try { $data = normaliseReview($body); }
    catch (InvalidArgumentException) {
        reply(['error'=>($body['locale'] ?? '') === 'es' ? 'Revisa tu nombre, correo, teléfono, foto y reseña.' : 'Please check your name, email, telephone number, picture and review.'],400);
    }
    $find = $db->prepare('SELECT id FROM reviews WHERE request_id=?'); $find->execute([$data['requestId']]);
    $prior = $find->fetchColumn(); $find->closeCursor();
    if ($prior) reply(['ok'=>true]);
    rateLimit($db, 'review', $salt, 5, 3600);
    $id = 'REV-' . strtoupper(bin2hex(random_bytes(8)));
    $query = $db->prepare('INSERT INTO reviews (id,request_id,first_name,last_name,email,phone,review,photo,locale,consent_version,created_at) VALUES (?,?,?,?,?,?,?,?,?,?,?) ON CONFLICT(request_id) DO NOTHING');
    foreach ([$id,$data['requestId'],$data['firstName'],$data['lastName'],$data['email'],$data['phone'],$data['review'],$data['photo'],$data['locale'],'2026-12-27-v1',gmdate('Y-m-d\TH:i:s\Z')] as $i => $value) {
        $query->bindValue($i + 1, $value, $value === null ? PDO::PARAM_NULL : ($i === 7 ? PDO::PARAM_LOB : PDO::PARAM_STR));
    }
    $query->execute();
    if ($query->rowCount() === 1) notifyReview($config, $id, $data);
    reply(['ok'=>true], 201);
}
function ownerReviewRequest(PDO $db, string $method): never {
    if ($method === 'GET') {
        if (isset($_GET['photo'])) sendReviewPhoto($db, $_GET['photo'], true);
        $rows = $db->query("SELECT id,first_name,last_name,email,phone,review,photo IS NOT NULL AS has_photo,locale,status,created_at FROM reviews ORDER BY status='pending' DESC, created_at DESC LIMIT 300")->fetchAll();
        reply(['reviews'=>array_map(fn(array $row) => reviewRow($row) + ['email'=>$row['email'],'phone'=>$row['phone'],'locale'=>$row['locale'],'status'=>$row['status']], $rows)]);
    }
    if (!in_array($method, ['PATCH','DELETE'], true)) {header('Allow: GET, PATCH, DELETE'); reply(['error'=>'Method not allowed'],405);}
    requireCsrf(); $body = requestBody(1024);
    $keys = $method === 'PATCH' ? ['id','status'] : ['id'];
    if (array_diff(array_keys($body), $keys) || !is_string($body['id'] ?? null) || !preg_match('/^REV-[A-F0-9]{16}$/D', $body['id'])
        || ($method === 'PATCH' && !in_array($body['status'] ?? null, ['published','hidden'], true))) reply(['error'=>'Invalid request'],400);
    if ($method === 'PATCH') { $query = $db->prepare('UPDATE reviews SET status=? WHERE id=?'); $query->execute([$body['status'],$body['id']]); }
    else { $query = $db->prepare('DELETE FROM reviews WHERE id=?'); $query->execute([$body['id']]); }
    if ($query->rowCount() === 0) reply(['error'=>'Review not found'],404);
    reply(['ok'=>true]);
}
