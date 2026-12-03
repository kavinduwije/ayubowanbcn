import assert from 'node:assert/strict';
import { execFileSync, spawn } from 'node:child_process';
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const php = process.env.PHP_BINARY || '/opt/homebrew/opt/php@8.2/bin/php';
for (const file of ['php/weather.php','php/router.php','scripts/local-preview.php']) execFileSync(php,['-l',file]);
process.stdout.write(execFileSync(php,['tests/weather.php'],{encoding:'utf8'}));
const privatePath = mkdtempSync(join(tmpdir(),'ayubowan-weather-http-'));
mkdirSync(join(privatePath,'weather'));
// If weather opens the booking configuration, this test fails immediately.
writeFileSync(join(privatePath,'config.php'),"<?php throw new RuntimeException('Weather must not load booking configuration');");
const now = Math.floor(Date.now()/1000);
const cache = {forecast:{updated:now-3600,points:[{time:Math.floor(now/3600)*3600,temperature:17.2,symbol:'rain'}]},fetchedAt:now,nextAttemptAt:now+3600,failed:false};
const file = join(privatePath,'weather','barcelona.json');
writeFileSync(file,JSON.stringify(cache));
const origin = 'http://127.0.0.1:18374';
const server = spawn(php,['-S','127.0.0.1:18374','tests/php-local-router.php'],{env:{...process.env,AYUBOWAN_TEST_PRIVATE_PATH:privatePath},stdio:['ignore','ignore','pipe']});
let logs=''; server.stderr.on('data',chunk=>{logs+=chunk;});
try {
  let ready=false;
  for(let i=0;i<50;i++){try{const r=await fetch(origin+'/api/weather');if(r.ok){ready=true;break;}}catch{}await new Promise(resolve=>setTimeout(resolve,50));}
  assert.ok(ready, 'Isolated weather server did not start: '+logs);
  const response = await fetch(origin+'/api/weather?lat=0&lon=0&url=https://example.invalid');
  assert.equal(response.status,200);
  assert.equal(response.headers.get('cache-control'),'public, max-age=300');
  assert.equal(response.headers.get('set-cookie'),null);
  assert.equal(response.headers.get('x-robots-tag'),'noindex, nofollow');
  const data=await response.json(); assert.equal(data.temperatureC,17.2); assert.equal(data.condition,'rain');
  assert.deepEqual(Object.keys(data).sort(),['temperatureC','condition','forecastAt','updatedAt','fetchedAt','stale'].sort());
  assert.equal((await fetch(origin+'/api/weather/')).status,200);
  const head=await fetch(origin+'/api/weather',{method:'HEAD'});assert.equal(head.status,200);assert.equal(await head.text(),'');
  const post=await fetch(origin+'/api/weather',{method:'POST'});assert.equal(post.status,405);assert.equal(post.headers.get('allow'),'GET, HEAD');
  console.log('PASS public read-only weather endpoint, fixed destination, cache headers, no sessions or booking configuration');
  writeFileSync(file,JSON.stringify({...cache,forecast:{...cache.forecast,updated:now-90000}}));
  const unavailable=await fetch(origin+'/api/weather');assert.equal(unavailable.status,503);
  assert.equal(unavailable.headers.get('retry-after'),'900');assert.equal((await unavailable.json()).error,'Weather temporarily unavailable');
  console.log('PASS expired readings return a graceful unavailable response instead of a fabricated temperature');
  console.log('Weather tests passed without provider network calls or access to real booking data.');
} finally {server.kill();rmSync(privatePath,{recursive:true,force:true});}
