<?php
declare(strict_types=1);
// Loopback only, never packaged. No live keys or production data are loaded.
if (PHP_SAPI !== 'cli-server' || !in_array($_SERVER['REMOTE_ADDR'] ?? '', ['127.0.0.1','::1'], true)) { http_response_code(403); exit; }
$path=rawurldecode(parse_url($_SERVER['REQUEST_URI'] ?? '/',PHP_URL_PATH) ?: '/');
$root=realpath(__DIR__.'/../deployment/public_html');
if (!$root) {http_response_code(503);echo 'Run npm run build first.';exit;}
$preview=sys_get_temp_dir().'/ayubowan-meals-preview-'.substr(sha1(dirname(__DIR__)),0,12);
$origin='http://'.($_SERVER['HTTP_HOST'] ?? '');
if (!preg_match('#^http://(?:127\.0\.0\.1|localhost):\d+$#D',$origin)) {http_response_code(403);exit;}
if (rtrim($path,'/')==='/api/weather') {
    define('AYUBOWAN_DATA_DIRECTORY',sys_get_temp_dir().'/ayubowan-weather-preview-'.substr(sha1(__DIR__),0,12));
    require $root.'/api/router.php';exit;
}
if (str_starts_with($path,'/api/') || $path==='/delivery-map.php') {
    $stripe=is_file($preview.'/stripe.php')?require $preview.'/stripe.php':[];
    if (!preg_match('/^(?:sk|rk)_test_[A-Za-z0-9]+$/D',$stripe['secret_key'] ?? '')) {http_response_code(503);header('Content-Type: application/json');echo '{"error":"Run npm run meals:prepare to enable the isolated sandbox preview."}';exit;}
    define('AYUBOWAN_DATA_DIRECTORY',$preview);define('AYUBOWAN_PREVIEW_ORIGIN',$origin);
    if (($_SERVER['HTTP_ORIGIN'] ?? '')===$origin) $_SERVER['HTTP_ORIGIN']='https://ayubowanbarcelona.es';
    require $path==='/delivery-map.php'?$root.'/delivery-map.php':$root.'/api/router.php';exit;
}
$file=realpath($root.$path);
if ($file && str_starts_with($file,$root.'/') && is_file($file) && preg_match('/\.(?:css|js|html|webp|jpg|png|ico|svg|woff2?|ttf|txt|xml)$/i',$file)) return false;
if (preg_match('#(?:^|/)\.|\.(?:php|json|sqlite|zip|env)$#i',$path)) {http_response_code(404);exit;}
require $root.'/page.php';
