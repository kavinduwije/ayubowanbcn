<?php
declare(strict_types=1);
define('AYUBOWAN_API',true);
require __DIR__.'/../php/core.php';require __DIR__.'/../php/payments.php';require __DIR__.'/../php/meals.php';
$passed=0;
function ok(bool $value,string $message='Assertion failed'):void{if(!$value)throw new RuntimeException($message);}
function fails(callable $f):void{try{$f();}catch(Throwable){return;}throw new RuntimeException('Expected rejection');}
function check(string $name,callable $f):void{$f();global $passed;$passed++;echo "PASS $name\n";}
function body():array{return ['requestId'=>'00112233-4455-4677-8899-aabbccddeeff','name'=>'Local meal test','email'=>'test@example.invalid','phone'=>'+34 600 123 456','address'=>'Carrer de Mallorca 123','addressExtra'=>'Floor 2','town'=>'Barcelona','postcode'=>'08001','deliveryNotes'=>'Ring the doorbell','latitude'=>41.3874,'longitude'=>2.1686,'pinConfirmed'=>true,'items'=>[['meat'=>'chicken','sambol'=>'coconut','quantity'=>2]],'locale'=>'en','accepted'=>true,'website'=>'','menuVersion'=>str_repeat('a',64)];}
function fixture():array{
 $db=new PDO('sqlite::memory:',null,null,[PDO::ATTR_ERRMODE=>PDO::ERRMODE_EXCEPTION,PDO::ATTR_DEFAULT_FETCH_MODE=>PDO::FETCH_ASSOC]);$db->exec('CREATE TABLE inquiries (id TEXT,email TEXT,travel_date TEXT,guests INTEGER,locale TEXT)');paymentSchema($db);mealSchema($db);
 $row=normaliseMeal(body())+['id'=>'AYM-0011223344556677','token'=>str_repeat('a',64),'fingerprint'=>'test','amount_cents'=>3000,'delivery_cents'=>0,'terms'=>mealTerms('en'),'allergens'=>'Synthetic test data only; not real recipe information.','terms_version'=>MEAL_TERMS_VERSION,'checkout_expires'=>time()+3600,'created_at'=>gmdate('c')];
 $keys=array_keys($row);$db->prepare('INSERT INTO meal_orders ('.implode(',',$keys).') VALUES ('.implode(',',array_fill(0,count($keys),'?')).')')->execute(array_values($row));
 return [$db,mealById($db,$row['id']),['enabled'=>true,'secret_key'=>'sk_test_fixture','webhook_secret'=>'whsec_fixture','seller'=>'TIPSTOTRIP TECHNOLOGIES S.L.']];
}
function remote(array $o):array{return ['id'=>'cs_test_mealfixture','mode'=>'payment','livemode'=>false,'metadata'=>['kind'=>'meal','meal_order_id'=>$o['id']],'client_reference_id'=>$o['id'],'amount_total'=>3000,'currency'=>'eur','status'=>'open','payment_status'=>'unpaid','expires_at'=>(int)$o['checkout_expires'],'url'=>'https://checkout.stripe.com/c/pay/test_mealfixture'];}
function payment(array $o):array{return ['id'=>'pi_mealfixture','status'=>'succeeded','amount_received'=>3000,'currency'=>'eur','livemode'=>false,'latest_charge'=>'ch_mealfixture','metadata'=>['meal_order_id'=>$o['id']]];}
function charge():array{return ['id'=>'ch_mealfixture','payment_intent'=>'pi_mealfixture','paid'=>true,'captured'=>true,'livemode'=>false,'amount'=>3000,'amount_refunded'=>0,'currency'=>'eur','created'=>(new DateTimeImmutable('2026-10-18 12:00',new DateTimeZone('Europe/Madrid')))->getTimestamp()];}
function event(string $type,string $id,array $obj):array{return ['id'=>$id,'type'=>$type,'livemode'=>false,'data'=>['object'=>$obj]];}
check('fixed server price, strict menu choices, valid delivery fields and confirmed pins',function(){
 $b=body();$d=normaliseMeal($b);ok($d['quantity']===2 && $d['quantity']*MEAL_UNIT_CENTS===3000);ok($d['latitude']===41.3874);
 foreach([['amount_cents'=>1],['postcode'=>'28001'],['latitude'=>null],['latitude'=>0],['pinConfirmed'=>false],['accepted'=>false],['phone'=>'invalid!'],['email'=>'bad'],['items'=>[['meat'=>'salmon','sambol'=>'coconut','quantity'=>1]]],['items'=>[['meat'=>'chicken','sambol'=>'coconut','quantity'=>1.5]]],['items'=>[['meat'=>'chicken','sambol'=>'coconut','quantity'=>21]]]] as $change)fails(fn()=>normaliseMeal(array_replace($b,$change)));
 ok(normaliseMeal(array_replace($b,['latitude'=>null,'longitude'=>null,'pinConfirmed'=>false]))['latitude']===null);
 $b['items'][]=['meat'=>'chicken','sambol'=>'coconut','quantity'=>1];$d=normaliseMeal($b);ok($d['quantity']===3 && count(json_decode($d['items'],true))===1);
});
check('Barcelona operating hours, 22:00 expiry and daylight-saving boundaries',function(){
 foreach(['2026-10-18','2026-10-25','2027-03-28'] as $date){$at=fn($h)=>(new DateTimeImmutable("$date $h",new DateTimeZone('Europe/Madrid')))->getTimestamp();
 ok(!mealServiceWindow($at('08:59'))['open']);ok(mealServiceWindow($at('09:00'))['open']);ok(mealServiceWindow($at('21:28'))['open']);ok(!mealServiceWindow($at('21:30'))['open']);ok(!mealServiceWindow($at('23:00'))['open']);ok(mealServiceWindow($at('21:28'))['checkoutExpires']===$at('22:00'));
 }
});
check('operator opening and real bilingual allergen text are required; private views are minimal',function(){
 [$db,$o,$c]=fixture();$config=['enabled'=>true];$s=mealSettings($db,$config);ok(!mealReady($config,$s,$c));$s['accepting']=true;ok(!mealReady($config,$s,$c));$s['allergens']=['en'=>str_repeat('test',6),'es'=>str_repeat('test',6)];ok(mealReady($config,$s,$c));ok(!mealReady([],$s,$c));ok(!mealReady($config,$s,[]));
 $v=mealMenuVersion($s);$s['allergens']['en'].='changed';ok($v!==mealMenuVersion($s));
 foreach(['name','email','phone','token','payment_intent','fingerprint','request_id'] as $key)ok(!array_key_exists($key,mealPublicOrder($o)));
 fails(fn()=>mealByToken($db,'bad'));fails(fn()=>mealByToken($db,str_repeat('b',64)));ok(mealByToken($db,$o['token'])['id']===$o['id']);
});
check('one immutable Checkout Session per order; retries reuse the same parameters without exposing delivery details',function(){
 [$db,$o,$c]=fixture();$session=remote($o);$calls=[];
 $GLOBALS['ayubowanStripeTestTransport']=function($method,$path,$data,$key)use(&$calls,$session,$o){if($method==='POST'){$calls[]=[$data,$key];ok($data['line_items'][0]['price_data']['unit_amount']===1500);ok($data['line_items'][0]['quantity']===2);ok($data['expires_at']===$o['checkout_expires']);ok($data['success_url']===mealPage($o));ok(!str_contains(json_encode($data['metadata']),$o['address']));if(count($calls)===1)throw new RuntimeException('Simulated lost response');}return $session;};
 fails(fn()=>createMealCheckout($db,$c,$o));ok($db->query('SELECT COUNT(*) FROM meal_sessions')->fetchColumn()===0);ok(isset(createMealCheckout($db,$c,$o)['url']));ok(isset(createMealCheckout($db,$c,$o)['url']));ok(count($calls)===2 && $calls[0]===$calls[1]);ok($db->query('SELECT COUNT(*) FROM meal_sessions')->fetchColumn()===1);
});
check('unpaid redirects and tampered currency, amount, metadata or mode never release preparation',function(){
 [$db,$o,$c]=fixture();$session=remote($o);applyMealSession($db,$c,$o,$session);ok(mealById($db,$o['id'])['status']==='awaiting_payment');
 foreach([['amount_total'=>1],['currency'=>'usd'],['livemode'=>true],['client_reference_id'=>'other'],['metadata'=>['kind'=>'tour','meal_order_id'=>$o['id']]]] as $bad)fails(fn()=>applyMealSession($db,$c,$o,array_replace($session,$bad)));
 $paid=array_replace($session,['status'=>'complete','payment_status'=>'paid','payment_intent'=>'pi_mealfixture']);
 foreach([['status'=>'processing'],['amount_received'=>1],['livemode'=>true],['metadata'=>[]]] as $bad){$GLOBALS['ayubowanStripeTestTransport']=fn()=>array_replace(payment($o),$bad);fails(fn()=>applyMealSession($db,$c,$o,$paid));}
 $GLOBALS['ayubowanStripeTestTransport']=fn($m,$p)=>str_starts_with($p,'/charges/')?array_replace(charge(),['captured'=>false]):payment($o);fails(fn()=>applyMealSession($db,$c,$o,$paid));
 ok(mealById($db,$o['id'])['payment_status']==='unpaid');
});
check('signed-event processing verifies payment and charge, is idempotent and never resets preparation or the delivery deadline',function(){
 [$db,$o,$c]=fixture();$session=remote($o);$GLOBALS['ayubowanStripeTestTransport']=fn()=>$session;createMealCheckout($db,$c,$o);
 $paid=array_replace($session,['status'=>'complete','payment_status'=>'paid','payment_intent'=>'pi_mealfixture']);$calls=0;
 $GLOBALS['ayubowanStripeTestTransport']=function($m,$p)use($paid,$o,&$calls){$calls++;return str_starts_with($p,'/charges/')?charge():(str_starts_with($p,'/payment_intents/')?payment($o):$paid);};
 $e=event('checkout.session.completed','evt_mealpaid',['id'=>$session['id']]);processPaymentEvent($db,$c,$e);$count=$calls;processPaymentEvent($db,$c,$e);ok($calls===$count);
 $row=mealById($db,$o['id']);ok($row['status']==='paid' && $row['payment_status']==='paid');ok(strtotime($row['delivery_due'])===charge()['created']+10800);
 $db->exec("UPDATE meal_orders SET status='preparing'");processPaymentEvent($db,$c,event('checkout.session.completed','evt_mealdelayed',['id'=>$session['id']]));ok(mealById($db,$o['id'])['status']==='preparing');
 fails(fn()=>processPaymentEvent($db,$c,array_replace($e,['id'=>'evt_wrongmode','livemode'=>true])));
});
check('refund-before-payment is recovered from verified Stripe records; delayed paid events cannot undo it',function(){
 [$db,$o,$c]=fixture();$session=remote($o);$GLOBALS['ayubowanStripeTestTransport']=fn()=>$session;createMealCheckout($db,$c,$o);
 $paid=array_replace($session,['status'=>'complete','payment_status'=>'paid','payment_intent'=>'pi_mealfixture']);$refundStatus='pending';
 $GLOBALS['ayubowanStripeTestTransport']=function($m,$p)use($paid,$o,&$refundStatus){
 if($p==='/refunds')return ['has_more'=>false,'data'=>[['id'=>'re_mealfixture','charge'=>'ch_mealfixture','currency'=>'eur','amount'=>3000,'status'=>$refundStatus]]];
 if(str_starts_with($p,'/refunds/'))return ['id'=>'re_mealfixture','charge'=>'ch_mealfixture'];
 return str_starts_with($p,'/charges/')?array_replace(charge(),['amount_refunded'=>3000]):(str_starts_with($p,'/payment_intents/')?payment($o):$paid);
 };
 processPaymentEvent($db,$c,event('refund.created','evt_mealpending',['id'=>'re_mealfixture']));$row=mealById($db,$o['id']);ok($row['payment_status']==='paid' && $row['refund_pending_cents']===3000 && $row['needs_attention']===1);
 $refundStatus='succeeded';processPaymentEvent($db,$c,event('refund.updated','evt_mealrefund',['id'=>'re_mealfixture']));$row=mealById($db,$o['id']);ok($row['payment_status']==='refunded' && $row['status']==='cancelled');
 processPaymentEvent($db,$c,event('checkout.session.completed','evt_mealafterrefund',['id'=>$session['id']]));ok(mealById($db,$o['id'])['payment_status']==='refunded');ok(mealById($db,$o['id'])['status']==='cancelled');
});
check('Stripe outages roll back webhook processing for safe retry and late payments are flagged',function(){
 [$db,$o,$c]=fixture();$session=remote($o);$GLOBALS['ayubowanStripeTestTransport']=fn()=>$session;createMealCheckout($db,$c,$o);
 $GLOBALS['ayubowanStripeTestTransport']=function(){throw new RuntimeException('Simulated network failure');};fails(fn()=>processPaymentEvent($db,$c,event('checkout.session.completed','evt_mealretry',['id'=>$session['id']])));ok($db->query('SELECT COUNT(*) FROM payment_events')->fetchColumn()===0);
 $paid=array_replace($session,['status'=>'complete','payment_status'=>'paid','payment_intent'=>'pi_mealfixture']);$GLOBALS['ayubowanStripeTestTransport']=fn($m,$p)=>str_starts_with($p,'/charges/')?array_replace(charge(),['created'=>(new DateTimeImmutable('2026-10-18 22:01',new DateTimeZone('Europe/Madrid')))->getTimestamp()]):(str_starts_with($p,'/payment_intents/')?payment($o):$paid);
 processPaymentEvent($db,$c,event('checkout.session.completed','evt_meallate',['id'=>$session['id']]));ok(mealById($db,$o['id'])['needs_attention']===1);
});
unset($GLOBALS['ayubowanStripeTestTransport']);echo "$passed PHP meal groups passed. No real payments or meal deliveries.\n";
