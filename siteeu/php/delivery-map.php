<?php
declare(strict_types=1);
header('Content-Type: text/html; charset=utf-8');
header('Cache-Control: no-store, private');
header('X-Content-Type-Options: nosniff');
header('X-Robots-Tag: noindex, nofollow');
header('Referrer-Policy: strict-origin-when-cross-origin');
header('X-Frame-Options: SAMEORIGIN');
header('Permissions-Policy: camera=(), microphone=(), geolocation=()');
// Isolate Maps permissions in this same-origin frame, rather than loosening every page.
header("Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval' https://*.googleapis.com https://*.gstatic.com https://*.google.com blob:; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; img-src 'self' data: blob: https://*.googleapis.com https://*.gstatic.com https://*.google.com https://*.googleusercontent.com https://*.ggpht.com; font-src 'self' https://fonts.gstatic.com; connect-src 'self' https://*.googleapis.com https://*.gstatic.com https://*.google.com; worker-src blob:; frame-src https://*.google.com; frame-ancestors 'self'; base-uri 'none'; form-action 'none'");
if (($_SERVER['REQUEST_METHOD'] ?? 'GET')!=='GET') { http_response_code(405);header('Allow: GET');exit; }
$private=defined('AYUBOWAN_DATA_DIRECTORY')?AYUBOWAN_DATA_DIRECTORY:dirname(__DIR__).'/ayubowan-private';
$config=is_file($private.'/meals.php')?require $private.'/meals.php':[];
$key=is_array($config)?($config['google_maps_browser_key'] ?? ''):'';
$locale=($_GET['locale'] ?? '')==='es'?'es':'en';
if (!is_string($key) || !preg_match('/^AIza[\w-]+$/D',$key)) $key='';
?><!doctype html><html lang="<?= $locale ?>"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title><?= $locale==='es'?'Ubicación de entrega':'Delivery location' ?></title><link rel="stylesheet" href="/delivery-map.css"></head><body data-locale="<?= $locale ?>"><div id="map" role="region" aria-label="<?= $locale==='es'?'Mapa de entrega de Google':'Google delivery map' ?>"></div><div id="delivery-pin" class="delivery-pin" hidden aria-hidden="true"></div><p id="map-status" role="status"><?= $locale==='es'?'Cargando el mapa…':'Loading your delivery map…' ?></p><script src="/delivery-map.js"></script><?php if ($key!==''): ?><script async src="https://maps.googleapis.com/maps/api/js?<?= htmlspecialchars(http_build_query(['key'=>$key,'callback'=>'ayubowanInitDeliveryMap','loading'=>'async','v'=>'quarterly','language'=>$locale,'region'=>'ES']),ENT_QUOTES) ?>"></script><?php else: ?><script>window.ayubowanMapUnavailable();</script><?php endif; ?></body></html>
