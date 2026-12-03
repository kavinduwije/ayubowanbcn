<?php
declare(strict_types=1);

if (!defined('AYUBOWAN_API')) { http_response_code(404); exit; }

// Fixed Barcelona coordinates: never proxy a visitor-controlled URL or location.
const WEATHER_URL = 'https://api.met.no/weatherapi/locationforecast/2.0/compact?lat=41.3874&lon=2.1686';

function weatherForecast(array $body, int $now): array {
    $properties = $body['properties'] ?? [];
    $updated = strtotime((string)($properties['meta']['updated_at'] ?? ''));
    if (!$updated || $updated > $now + 300 || $updated < $now - 86400
        || ($properties['meta']['units']['air_temperature'] ?? '') !== 'celsius') {
        throw new RuntimeException('Invalid weather metadata');
    }
    $points = [];
    foreach (array_slice($properties['timeseries'] ?? [], 0, 200) as $point) {
        $time = strtotime((string)($point['time'] ?? ''));
        $temperature = $point['data']['instant']['details']['air_temperature'] ?? null;
        $symbol = $point['data']['next_1_hours']['summary']['symbol_code'] ?? 'unknown';
        if (!$time || !is_numeric($temperature) || !is_finite((float)$temperature) || $temperature < -60 || $temperature > 60) continue;
        $points[] = ['time'=>$time, 'temperature'=>(float)$temperature, 'symbol'=>is_string($symbol) && preg_match('/^[a-z_]{1,60}$/D', $symbol) ? $symbol : 'unknown'];
    }
    if (!$points) throw new RuntimeException('No weather data');
    return ['updated'=>$updated, 'points'=>$points];
}

function weatherPayload(array $cache, int $now, bool $stale = false): ?array {
    $forecast = $cache['forecast'] ?? null;
    if (!is_array($forecast) || ($forecast['updated'] ?? 0) < $now - 86400) return null;
    $past = null; $future = null;
    foreach ($forecast['points'] ?? [] as $point) {
        if ($point['time'] <= $now && $point['time'] >= $now - 5400 && (!$past || $point['time'] > $past['time'])) $past = $point;
        if ($point['time'] > $now && $point['time'] <= $now + 3600 && (!$future || $point['time'] < $future['time'])) $future = $point;
    }
    $point = $past ?? $future;
    if (!$point) return null;
    return [
        'temperatureC'=>$point['temperature'], 'condition'=>$point['symbol'],
        'forecastAt'=>gmdate('Y-m-d\TH:i:s\Z', $point['time']),
        'updatedAt'=>gmdate('Y-m-d\TH:i:s\Z', $forecast['updated']),
        'fetchedAt'=>gmdate('Y-m-d\TH:i:s\Z', $cache['fetchedAt']),
        'stale'=>$stale || !empty($cache['failed']) || $forecast['updated'] < $now - 28800,
    ];
}

function weatherFetch(?string $lastModified): array {
    $headers = []; $body = '';
    $curl = curl_init(WEATHER_URL);
    curl_setopt_array($curl, [
        CURLOPT_USERAGENT=>'AyubowanBarcelona/1.0 https://ayubowanbarcelona.es/ hola@ayubowanbarcelona.es',
        CURLOPT_ENCODING=>'', CURLOPT_FOLLOWLOCATION=>true, CURLOPT_MAXREDIRS=>3,
        CURLOPT_PROTOCOLS=>CURLPROTO_HTTPS, CURLOPT_REDIR_PROTOCOLS=>CURLPROTO_HTTPS,
        CURLOPT_CONNECTTIMEOUT=>3, CURLOPT_TIMEOUT=>8,
        CURLOPT_HTTPHEADER=>$lastModified ? ['If-Modified-Since: '.$lastModified] : [],
        CURLOPT_HEADERFUNCTION=>static function ($handle, string $line) use (&$headers): int {
            if (str_starts_with($line, 'HTTP/')) $headers = [];
            if (str_contains($line, ':')) { [$key,$value] = explode(':', $line, 2); $headers[strtolower(trim($key))] = trim($value); }
            return strlen($line);
        },
        CURLOPT_WRITEFUNCTION=>static function ($handle, string $chunk) use (&$body): int {
            if (strlen($body) + strlen($chunk) > 1048576) return 0;
            $body .= $chunk; return strlen($chunk);
        },
    ]);
    $ok = curl_exec($curl);
    $status = (int)curl_getinfo($curl, CURLINFO_RESPONSE_CODE);
    curl_close($curl);
    if ($ok === false) throw new RuntimeException('Weather connection unavailable');
    return ['status'=>$status, 'headers'=>$headers, 'body'=>$body];
}

function weatherRead(string $file): array {
    if (!is_file($file)) return [];
    $value = json_decode((string)file_get_contents($file), true);
    return is_array($value) ? $value : [];
}

// Injectable transport lets tests exercise caching/failure paths without API calls.
function weatherCached(string $directory, int $now, callable $fetch): ?array {
    if (!is_dir($directory) && !mkdir($directory, 0700, true) && !is_dir($directory)) throw new RuntimeException('Weather storage unavailable');
    $file = $directory.'/barcelona.json';
    $cache = weatherRead($file);
    if (($cache['nextAttemptAt'] ?? 0) > $now) return weatherPayload($cache, $now);
    $lock = fopen($directory.'/refresh.lock', 'c');
    if (!$lock) return weatherPayload($cache, $now, true);
    if (!flock($lock, LOCK_EX | LOCK_NB)) { fclose($lock); return weatherPayload($cache, $now, true); }
    try {
        $cache = weatherRead($file);
        if (($cache['nextAttemptAt'] ?? 0) > $now) return weatherPayload($cache, $now);
        $retryAt = $now + 900;
        try {
            $response = $fetch($cache['lastModified'] ?? null);
            $status = $response['status'];
            $headers = $response['headers'];
            if ($status === 429 || $status === 503) {
                $retry = $headers['retry-after'] ?? '';
                $retryAt = max($retryAt, ctype_digit((string)$retry) ? $now + (int)$retry : (strtotime((string)$retry) ?: 0));
            }
            if ($status === 403) $retryAt = $now + 21600;
            if ($status === 200 || $status === 203) {
                $forecast = weatherForecast(json_decode($response['body'], true, 64, JSON_THROW_ON_ERROR), $now);
                if (!weatherPayload(['forecast'=>$forecast, 'fetchedAt'=>$now], $now)) throw new RuntimeException('No current forecast');
                $cache['forecast'] = $forecast;
            } elseif ($status !== 304 || !isset($cache['forecast'])) {
                throw new RuntimeException('Weather upstream unavailable');
            }
            // Honour Expires, including a later provider expiry; never poll on the hour.
            $expires = strtotime($headers['expires'] ?? '') ?: 0;
            $cache['nextAttemptAt'] = max($now + 600, $expires) + random_int(5, 45);
            $modified = $headers['last-modified'] ?? $cache['lastModified'] ?? null;
            $cache['lastModified'] = is_string($modified) && !str_contains($modified, "\r") && !str_contains($modified, "\n") && strtotime($modified) ? $modified : null;
            $cache['fetchedAt'] = $now;
            $cache['failed'] = false;
            if ($status === 203) error_log('Ayubowan weather: MET Norway endpoint is deprecated; review provider documentation.');
        } catch (Throwable) {
            $cache['nextAttemptAt'] = $retryAt;
            $cache['failed'] = true;
        }
        $temporary = $file.'.tmp';
        if (file_put_contents($temporary, json_encode($cache, JSON_THROW_ON_ERROR), LOCK_EX) === false || !rename($temporary, $file)) {
            throw new RuntimeException('Weather cache unavailable');
        }
        chmod($file, 0600);
        return weatherPayload($cache, $now);
    } finally { flock($lock, LOCK_UN); fclose($lock); }
}

function weatherEndpoint(): never {
    if (!in_array($_SERVER['REQUEST_METHOD'] ?? 'GET', ['GET','HEAD'], true)) {
        header('Allow: GET, HEAD'); reply(['error'=>'Method not allowed'], 405);
    }
    try {
        umask(0077);
        $private = defined('AYUBOWAN_DATA_DIRECTORY') ? AYUBOWAN_DATA_DIRECTORY : dirname(__DIR__, 2).'/ayubowan-private';
        $weather = weatherCached($private.'/weather', time(), 'weatherFetch');
        if (!$weather) { header('Retry-After: 900'); reply(['error'=>'Weather temporarily unavailable'], 503); }
        header('Cache-Control: public, max-age=300');
        if (($_SERVER['REQUEST_METHOD'] ?? 'GET') === 'HEAD') exit;
        reply($weather);
    } catch (Throwable) {
        header('Retry-After: 900'); reply(['error'=>'Weather temporarily unavailable'], 503);
    }
}
