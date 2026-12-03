<?php
declare(strict_types=1);
define('AYUBOWAN_API', true);
require __DIR__.'/../php/weather.php';
function check(bool $ok, string $message): void { if (!$ok) throw new RuntimeException($message); }
function rejects(callable $run): void { try { $run(); } catch (Throwable) { return; } throw new RuntimeException('Expected invalid data to fail'); }
$now = strtotime('2026-10-18T15:45:00Z');
function fixture(int $now): array {
    $series = [];
    for ($i=-2; $i<=4; $i++) $series[] = ['time'=>gmdate('c', intdiv($now,3600)*3600 + $i*3600), 'data'=>['instant'=>['details'=>['air_temperature'=>17.2+$i]], 'next_1_hours'=>['summary'=>['symbol_code'=>'rain']]]];
    return ['properties'=>['meta'=>['updated_at'=>gmdate('c',$now-3600),'units'=>['air_temperature'=>'celsius']], 'timeseries'=>$series]];
}
$directory = sys_get_temp_dir().'/ayubowan-weather-test-'.bin2hex(random_bytes(6));
$modified = gmdate('D, d M Y H:i:s \G\M\T', $now-300);
$response = ['status'=>200, 'headers'=>['expires'=>gmdate('c',$now+1200),'last-modified'=>$modified], 'body'=>json_encode(fixture($now))];
try {
    $forecast = weatherForecast(fixture($now), $now);
    $payload = weatherPayload(['forecast'=>$forecast,'fetchedAt'=>$now],$now);
    check($payload['temperatureC']===17.2 && $payload['forecastAt']==='2026-10-18T15:00:00Z', 'Use the current hour, not a distant future point');
    check(weatherPayload(['forecast'=>$forecast,'fetchedAt'=>$now],$now+90000)===null, 'Expired model cannot look current');
    $bad = fixture($now); $bad['properties']['meta']['units']['air_temperature']='fahrenheit'; rejects(fn()=>weatherForecast($bad,$now));
    $bad = fixture($now); $bad['properties']['timeseries']=[]; rejects(fn()=>weatherForecast($bad,$now));
    echo "PASS weather normalization, current-hour selection and invalid/expired model rejection\n";

    $calls=0; $fetch=function($last) use (&$calls,$response) { $calls++; check($last===null,'Cold request has no conditional header'); return $response; };
    $first=weatherCached($directory,$now,$fetch);
    check($first['temperatureC']===17.2 && !$first['stale'],'Fresh temperature');
    weatherCached($directory,$now+600,$fetch);
    check($calls===1,'Do not fetch before Expires');
    $cache=weatherRead($directory.'/barcelona.json');
    check($cache['nextAttemptAt']>$now+1200,'Respect Expires plus jitter');
    echo "PASS shared disk cache honours Expires and adds request jitter\n";

    $after=$cache['nextAttemptAt']+1;
    $result=weatherCached($directory,$after,function($last) use ($modified,$after) { check($last===$modified,'Exact If-Modified-Since value'); return ['status'=>304,'headers'=>['expires'=>gmdate('c',$after+600)],'body'=>'']; });
    check($result['temperatureC']===17.2 + (intdiv($after,3600)-intdiv($now,3600)) && !$result['stale'],'304 retains the forecast and advances to the current hour');
    echo "PASS conditional refresh handles 304 without losing temperature\n";

    $after=weatherRead($directory.'/barcelona.json')['nextAttemptAt']+1;
    $result=weatherCached($directory,$after,fn()=>['status'=>429,'headers'=>['retry-after'=>'7200'],'body'=>'']);
    check($result['stale']===true,'Upstream failure marks stale data');
    check(weatherRead($directory.'/barcelona.json')['nextAttemptAt']===$after+7200,'Respect Retry-After');
    $backoffCalls=0;
    weatherCached($directory,$after+300,function() use (&$backoffCalls) { $backoffCalls++; throw new RuntimeException('Should not call provider during backoff'); });
    check($backoffCalls===0,'Do not contact provider during backoff');
    echo "PASS rate-limit backoff and clearly marked cached fallback\n";

    $cold=$directory.'/cold'; $calls=0;
    $failure=function() use (&$calls) { $calls++; throw new RuntimeException('Network down'); };
    check(weatherCached($cold,$now,$failure)===null,'No invented temperature');
    check(weatherCached($cold,$now+60,$failure)===null && $calls===1,'Cold failures are also cached');
    echo "PASS unavailable feed yields no reading and avoids retry storms\n";

    $fresh=$directory.'/malformed'; weatherCached($fresh,$now,fn()=>$response);
    $after=weatherRead($fresh.'/barcelona.json')['nextAttemptAt']+1;
    $broken=fixture($now); $broken['properties']['timeseries']=[['time'=>gmdate('c',$now+86400),'data'=>['instant'=>['details'=>['air_temperature'=>25]]]]];
    $result=weatherCached($fresh,$after,fn()=>['status'=>200,'headers'=>[],'body'=>json_encode($broken)]);
    check($result['temperatureC']===17.2 + (intdiv($after,3600)-intdiv($now,3600)) && $result['stale'],'Unusable upstream update must not replace last valid data');
    echo "PASS unusable upstream data preserves the last valid cached forecast\n";

    $cache=weatherRead($fresh.'/barcelona.json'); $after=$cache['nextAttemptAt']+1;
    $lock=fopen($fresh.'/refresh.lock','c'); flock($lock,LOCK_EX);
    $called=false;
    weatherCached($fresh,$after,function() use (&$called) { $called=true; throw new RuntimeException('Must not fetch'); });
    check(!$called,'Concurrent visitors must not duplicate upstream fetches'); flock($lock,LOCK_UN); fclose($lock);
    echo "PASS concurrent visitors share the refresh lock\n";
} finally {
    foreach ([$directory.'/cold',$directory.'/malformed',$directory] as $dir) {
        if (is_dir($dir)) { foreach (glob($dir.'/*') as $file) if (is_file($file)) unlink($file); rmdir($dir); }
    }
}
