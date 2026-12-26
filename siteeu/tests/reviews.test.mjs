import assert from 'node:assert/strict';
import {execFileSync,spawn} from 'node:child_process';
import {mkdtempSync,writeFileSync,rmSync,existsSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import sharp from 'sharp';
import {emptyReview,reviewInitials,validateReview} from '../lib/reviews.ts';
// Runs the packaged API (npm run build first) against throwaway storage. Never touches real records.
const brew='/opt/homebrew/opt/php@8.2/bin/php';
const php=process.env.PHP_BINARY||(existsSync(brew)?brew:'php');
const dir=mkdtempSync(join(tmpdir(),'ayubowan-review-tests-'));
const hash=execFileSync(php,['-r',"echo password_hash('local-test-only',PASSWORD_DEFAULT);"],{encoding:'utf8'});
writeFileSync(join(dir,'config.php'),`<?php return ['owner_password_hash'=>'${hash}'];`,{mode:0o600});
const port=18377,origin=`http://127.0.0.1:${port}`;
const server=spawn(php,['-S',`127.0.0.1:${port}`,'tests/php-local-router.php'],{env:{...process.env,AYUBOWAN_TEST_PRIVATE_PATH:dir},stdio:'ignore'});
const call=(path,method='GET',body,extra={})=>fetch(origin+path,{method,headers:{Origin:origin,'Content-Type':'application/json',...extra},...(body?{body:JSON.stringify(body)}:{})});
const picture=async(format,size=320)=>(await sharp({create:{width:size,height:size,channels:3,background:'#8d153a'}})[format]().toBuffer()).toString('base64');
const review=(patch={})=>({firstName:'Synthetic',lastName:'Traveller',email:'review@example.invalid',phone:'+34 600 123 456',review:'Synthetic review for the automated test only.',photo:'',consent:true,locale:'en',website:'',requestId:crypto.randomUUID(),...patch});
const clearLimit=()=>execFileSync(php,['-r','(new PDO("sqlite:".$argv[1]))->exec("DELETE FROM rate_limits");',join(dir,'enquiries.sqlite')]);
async function check(name,run){await run();console.log(`PASS ${name}`);}
try{
 await check('initials and form validation',()=>{
  assert.equal(reviewInitials('nimali','perera'),'NP');assert.equal(reviewInitials(' Élodie ','Ñu'),'ÉÑ');assert.equal(reviewInitials('කවිඳු','ගිම්නාද්'),'කගි');assert.equal(reviewInitials('',''),'');
  assert.deepEqual(Object.keys(validateReview(emptyReview,'en')),['firstName','lastName','email','phone','review','consent']);
  assert.deepEqual(validateReview({...emptyReview,...review()},'es'),{});
 });
 for(let i=0;;i++){try{await call('/api/reviews');break;}catch(e){if(i>60)throw e;await new Promise(r=>setTimeout(r,50));}}
 await check('invalid, forged and cross-origin reviews are rejected',async()=>{
  const bad=[{firstName:''},{lastName:''},{lastName:'<b>x'},{email:'nope'},{phone:''},{phone:'12'},{review:'short'},{review:'x'.repeat(1501)},{consent:false},{website:'spam'},{status:'published'},{photo:'%%%'},{photo:Buffer.from('<?php echo 1;').toString('base64')},{photo:await picture('png')},{photo:await picture('jpeg',900)}];
  for(const patch of bad)assert.equal((await call('/api/reviews','POST',review(patch))).status,400,JSON.stringify(patch).slice(0,60));
  assert.equal((await call('/api/reviews','POST',review(),{Origin:'https://evil.invalid'})).status,403);
  assert.equal((await call('/api/reviews','DELETE',{id:'x'})).status,405);
 });
 const withPhoto=review({photo:await picture('jpeg')});
 await check('a review is saved once, waits for approval and is not public',async()=>{
  assert.equal((await call('/api/reviews','POST',withPhoto)).status,201);
  assert.equal((await call('/api/reviews','POST',withPhoto)).status,200);
  assert.equal((await call('/api/reviews','POST',review({firstName:'No',lastName:'Picture'}))).status,201);
  assert.deepEqual((await (await call('/api/reviews')).json()).reviews,[]);
  for(const method of ['GET','PATCH','DELETE'])assert.equal((await call('/api/studio/reviews',method,method==='GET'?undefined:{id:'REV-0000000000000000'})).status,403);
 });
 let r=await call('/api/studio/session');let cookie=r.headers.get('set-cookie').split(';')[0],csrf=(await r.json()).csrf;
 r=await call('/api/studio/session','POST',{password:'local-test-only'},{Cookie:cookie,'X-CSRF-Token':csrf});assert.equal(r.status,200);cookie=r.headers.get('set-cookie').split(';')[0];csrf=(await r.json()).csrf;
 const owner={Cookie:cookie,'X-CSRF-Token':csrf};
 await check('the owner publishes, hides and deletes; contact details and pending photos stay private',async()=>{
  const list=(await (await call('/api/studio/reviews','GET',undefined,owner)).json()).reviews;assert.equal(list.length,2);
  const item=list.find(x=>x.hasPhoto);assert.equal(item.email,'review@example.invalid');assert.equal(item.status,'pending');
  assert.equal((await call(`/api/reviews/photo?id=${item.id}`)).status,404);
  assert.equal((await call(`/api/studio/reviews?photo=${item.id}`,'GET',undefined,owner)).headers.get('content-type'),'image/jpeg');
  assert.equal((await call('/api/studio/reviews','PATCH',{id:item.id,status:'published'},{Cookie:cookie})).status,403);
  assert.equal((await call('/api/studio/reviews','PATCH',{id:item.id,status:'published'},owner)).status,200);
  const text=await (await call('/api/reviews')).text();assert.equal(JSON.parse(text).reviews.length,1);assert.doesNotMatch(text,/example\.invalid|600 123|email|phone|status/);
  const photo=await call(`/api/reviews/photo?id=${item.id}`);assert.equal(photo.status,200);assert.equal(photo.headers.get('x-content-type-options'),'nosniff');assert.equal(Buffer.from(await photo.arrayBuffer()).toString('base64'),withPhoto.photo);
  assert.equal((await call('/api/studio/reviews','PATCH',{id:item.id,status:'hidden'},owner)).status,200);
  assert.deepEqual((await (await call('/api/reviews')).json()).reviews,[]);assert.equal((await call(`/api/reviews/photo?id=${item.id}`)).status,404);
  assert.equal((await call('/api/studio/reviews','DELETE',{id:item.id},owner)).status,200);assert.equal((await call('/api/studio/reviews','DELETE',{id:item.id},owner)).status,404);
 });
 await check('repeated submissions are limited',async()=>{
  clearLimit();const codes=[];for(let i=0;i<6;i++)codes.push((await call('/api/reviews','POST',review())).status);assert.deepEqual(codes,[201,201,201,201,201,429]);
 });
}finally{server.kill();rmSync(dir,{recursive:true,force:true});}
