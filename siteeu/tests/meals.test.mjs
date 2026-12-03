import assert from 'node:assert/strict';
import {execFileSync,spawn} from 'node:child_process';
import {mkdtempSync,writeFileSync,rmSync,readFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
const php=process.env.PHP_BINARY||'/opt/homebrew/opt/php@8.2/bin/php';
for(const file of ['php/meals.php','php/meals.example.php','php/delivery-map.php','scripts/local-preview.php'])execFileSync(php,['-l',file],{stdio:'pipe'});
process.stdout.write(execFileSync(php,['tests/meals.php'],{encoding:'utf8'}));
const privatePath=mkdtempSync(join(tmpdir(),'ayubowan-meal-tests-'));
const hash=execFileSync(php,['-r',"echo password_hash('local-test-only',PASSWORD_DEFAULT);"],{encoding:'utf8'});
writeFileSync(join(privatePath,'config.php'),`<?php return ['owner_password_hash'=>'${hash}'];`,{mode:0o600});
writeFileSync(join(privatePath,'stripe.php'),"<?php return ['enabled'=>true,'seller'=>'TIPSTOTRIP TECHNOLOGIES S.L.','secret_key'=>'sk_test_fixture','webhook_secret'=>'whsec_fixture'];",{mode:0o600});
writeFileSync(join(privatePath,'meals.php'),"<?php return ['enabled'=>true,'google_maps_browser_key'=>'AIza_only_a_fixture_not_a_real_key'];",{mode:0o600});
const port=18376,origin=`http://127.0.0.1:${port}`;
const server=spawn(php,['-S',`127.0.0.1:${port}`,'tests/php-local-router.php'],{env:{...process.env,AYUBOWAN_TEST_PRIVATE_PATH:privatePath},stdio:['ignore','ignore','pipe']});
server.stderr.on('data',()=>{});
const request=(path,method='GET',body={},extra={})=>fetch(origin+path,{method,headers:{Origin:origin,'Content-Type':'application/json',...extra},...(method==='GET'?{}:{body:JSON.stringify(body)})});
let checks=0;async function check(name,run){await run();checks++;console.log(`PASS ${name}`);}
const data={requestId:crypto.randomUUID(),name:'Synthetic test customer',email:'meal@example.invalid',phone:'+34 600123456',address:'Carrer de Mallorca 123',addressExtra:'',town:'Barcelona',postcode:'08001',deliveryNotes:'Synthetic delivery instruction',latitude:41.3874,longitude:2.1686,pinConfirmed:true,items:[{meat:'chicken',sambol:'coconut',quantity:1}],locale:'en',accepted:true,website:'',menuVersion:'a'.repeat(64)};
try{
 let connected=false;for(let i=0;i<50;i++){try{if((await request('/api/meals/config')).status===200){connected=true;break;}}catch{}await new Promise(r=>setTimeout(r,50));}assert.ok(connected,'Local PHP server did not start.');
 await check('public config hides credentials; operator opening and real allergen input are required',async()=>{
  let r=await request('/api/meals/config');const c=await r.json();assert.equal(c.ready,false);assert.equal(c.unitCents,1500);assert.equal(c.deliveryCents,0);assert.equal(c.mapAvailable,true);assert.doesNotMatch(JSON.stringify(c),/AIza|sk_test|whsec/);
  assert.equal((await request('/api/meals/checkout','POST',data)).status,503);
  assert.equal((await request('/api/studio/meals')).status,403);
 });
 await check('cross-origin submissions, unsupported methods, unsigned webhooks and price tampering fail closed',async()=>{
  assert.equal((await request('/api/meals/checkout','POST',data,{Origin:'https://evil.invalid'})).status,403);
  assert.equal((await request('/api/meals/order')).status,405);
  assert.equal((await request('/api/meals/checkout')).status,405);
  assert.equal((await request('/api/meals/config','POST',{})).status,405);
  assert.equal((await request('/api/meals/checkout','POST',{...data,amount:1})).status,400);
  assert.equal((await request('/api/meals/order','POST',{token:'a'.repeat(64)})).status,400);
  assert.equal((await request('/api/payments/webhook','POST',{id:'evt_unverified'})).status,400);
 });
 let r=await request('/api/studio/session');let cookie=r.headers.get('set-cookie').split(';')[0],csrf=(await r.json()).csrf;
 r=await request('/api/studio/session','POST',{password:'local-test-only'},{Cookie:cookie,'X-CSRF-Token':csrf});assert.equal(r.status,200);cookie=r.headers.get('set-cookie').split(';')[0];csrf=(await r.json()).csrf;
 const owner={Cookie:cookie,'X-CSRF-Token':csrf};const allergens='SYNTHETIC TEST ONLY — this is not real recipe or kitchen information.';
 await check('only the signed-in operator with CSRF may publish allergens and open or pause new meal sales',async()=>{
  const settings={action:'settings',accepting:true,allergensEn:allergens,allergensEs:allergens};
  assert.equal((await request('/api/studio/meals','PATCH',settings,{Cookie:cookie})).status,403);
  assert.equal((await request('/api/studio/meals','PATCH',{...settings,allergensEn:''},owner)).status,400);
  assert.equal((await request('/api/studio/meals','PATCH',settings,owner)).status,200);
  const config=await (await request('/api/meals/config')).json();assert.equal(config.ready,true);assert.equal(config.allergens.en,allergens);assert.match(config.menuVersion,/^[a-f0-9]{64}$/);
  assert.equal((await request('/api/meals/checkout','POST',data)).status,400); // stale menu; no Stripe request
  assert.equal((await request('/api/studio/meals','PATCH',{...settings,accepting:false},owner)).status,200);
  assert.equal((await (await request('/api/meals/config')).json()).ready,false);
 });
 // Seed isolated, explicitly synthetic records without calling Stripe or creating live orders.
 execFileSync(php,['-r',`
 define('AYUBOWAN_API',true);require 'php/core.php';require 'php/payments.php';require 'php/meals.php';
 $db=new PDO('sqlite:'.$argv[1].'/enquiries.sqlite',null,null,[PDO::ATTR_ERRMODE=>PDO::ERRMODE_EXCEPTION]);
 $data=json_decode($argv[2],true);$row=normaliseMeal($data)+['id'=>'AYM-0011223344556677','token'=>str_repeat('a',64),'fingerprint'=>'test','amount_cents'=>1500,'delivery_cents'=>0,'terms'=>mealTerms('en'),'allergens'=>'Synthetic test only','terms_version'=>MEAL_TERMS_VERSION,'checkout_expires'=>time()+3600,'created_at'=>gmdate('c')];
 foreach(['unpaid','paid','attention'] as $i=>$status){$row['id']='AYM-'.str_repeat((string)($i+1),16);$row['token']=str_repeat(chr(97+$i),64);$row['request_id']=str_repeat((string)$i,36);$row['status']=$status==='unpaid'?'awaiting_payment':'paid';$row['payment_status']=$status==='unpaid'?'unpaid':'paid';$row['needs_attention']=$status==='attention'?1:0;$keys=array_keys($row);$db->prepare('INSERT INTO meal_orders ('.implode(',',$keys).') VALUES ('.implode(',',array_fill(0,count($keys),'?')).')')->execute(array_values($row));}
 `,privatePath,JSON.stringify(data)]);
 await check('private order links expose order details, not customer contacts; admin lists omit bearer links',async()=>{
  const response=await request('/api/meals/order','POST',{token:'b'.repeat(64)});assert.equal(response.status,200);assert.match(response.headers.get('x-robots-tag'),/noindex/);assert.match(response.headers.get('cache-control'),/no-store/);
  const body=await response.json();assert.equal(body.order.amount_cents,1500);assert.equal(body.order.status,'paid');assert.doesNotMatch(JSON.stringify(body),/meal@example|"phone"|payment_intent|fingerprint|request_id|"token"/);
  const managed=await (await request('/api/studio/meals','GET',{},owner)).json();assert.equal(managed.orders.length,3);assert.equal(managed.orders[0].email,'meal@example.invalid');assert.doesNotMatch(JSON.stringify(managed.orders),/"token"|fingerprint|request_id/);
 });
 await check('preparation cannot bypass payment, refund/timing holds, CSRF or delivery stages',async()=>{
  const change=(id,status,headers=owner)=>request('/api/studio/meals','PATCH',{id,status},headers);
  assert.equal((await change('AYM-'+ '1'.repeat(16),'preparing')).status,400);
  assert.equal((await change('AYM-'+ '3'.repeat(16),'preparing')).status,400);
  const id='AYM-'+ '2'.repeat(16);
  assert.equal((await change(id,'delivered')).status,400);
  assert.equal((await change(id,'preparing',{Cookie:cookie})).status,403);
  for(const status of ['preparing','out_for_delivery','delivered'])assert.equal((await change(id,status)).status,200);
  const body=await (await request('/api/meals/order','POST',{token:'b'.repeat(64)})).json();assert.equal(body.order.status,'delivered');
 });
 await check('customer status pages stay private and location permissions apply only to the meal form',async()=>{
  for(const path of ['/meal-order/','/es/meal-order/']){const response=await fetch(origin+path);assert.equal(response.status,200);assert.match(response.headers.get('referrer-policy'),/no-referrer/);assert.match(response.headers.get('x-robots-tag'),/noindex/);assert.match(await response.text(),/noindex/);}
  assert.match((await fetch(origin+'/sri-lankan-restaurants-barcelona/')).headers.get('permissions-policy'),/geolocation=\(self\)/);
  assert.match((await fetch(origin+'/')).headers.get('permissions-policy'),/geolocation=\(\)/);
  assert.doesNotMatch(readFileSync('deployment/public_html/sitemap.xml','utf8'),/meal-order/);
 });
 console.log(`${checks} local HTTP meal groups passed. No Stripe request, real payment or delivery was made.`);
}finally{server.kill();rmSync(privatePath,{recursive:true,force:true});}
