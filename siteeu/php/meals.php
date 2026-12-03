<?php
declare(strict_types=1);
if (!defined('AYUBOWAN_API')) { http_response_code(404); exit; }

const MEAL_UNIT_CENTS = 1500;
const MEAL_TERMS_VERSION = '2026-10-18-meals-v1';

function mealConfig(string $private): array {
    $value = is_file($private.'/meals.php') ? require $private.'/meals.php' : [];
    return is_array($value) ? $value : [];
}
function mealSchema(PDO $db): void {
    $db->exec("CREATE TABLE IF NOT EXISTS meal_orders (
        id TEXT PRIMARY KEY, request_id TEXT NOT NULL UNIQUE, fingerprint TEXT NOT NULL,
        token TEXT NOT NULL UNIQUE, name TEXT NOT NULL, email TEXT NOT NULL, phone TEXT NOT NULL,
        address TEXT NOT NULL, address_extra TEXT NOT NULL, town TEXT NOT NULL, postcode TEXT NOT NULL,
        latitude REAL, longitude REAL, delivery_notes TEXT NOT NULL,
        items TEXT NOT NULL, quantity INTEGER NOT NULL, amount_cents INTEGER NOT NULL,
        delivery_cents INTEGER NOT NULL, locale TEXT NOT NULL, terms TEXT NOT NULL,
        allergens TEXT NOT NULL, terms_version TEXT NOT NULL, menu_version TEXT NOT NULL,
        status TEXT NOT NULL DEFAULT 'awaiting_payment', payment_status TEXT NOT NULL DEFAULT 'unpaid',
        checkout_expires INTEGER NOT NULL, created_at TEXT NOT NULL, paid_at TEXT, delivery_due TEXT,
        payment_intent TEXT UNIQUE, refunded_cents INTEGER NOT NULL DEFAULT 0,
        refund_pending_cents INTEGER NOT NULL DEFAULT 0, refund_problem INTEGER NOT NULL DEFAULT 0,
        needs_attention INTEGER NOT NULL DEFAULT 0
    )");
    $db->exec('CREATE TABLE IF NOT EXISTS meal_sessions (id TEXT PRIMARY KEY, order_id TEXT NOT NULL UNIQUE, url TEXT NOT NULL, expires_at INTEGER NOT NULL)');
    $db->exec('CREATE TABLE IF NOT EXISTS meal_settings (id INTEGER PRIMARY KEY CHECK (id=1), accepting INTEGER NOT NULL DEFAULT 0, allergens_en TEXT NOT NULL DEFAULT \'\', allergens_es TEXT NOT NULL DEFAULT \'\')');
    $db->exec('INSERT OR IGNORE INTO meal_settings (id) VALUES (1)');
    $db->exec('CREATE INDEX IF NOT EXISTS meal_orders_created ON meal_orders(created_at)');
}
function mealSettings(PDO $db, array $config): array {
    $row=$db->query('SELECT * FROM meal_settings WHERE id=1')->fetch();
    return ['accepting'=>(bool)($row['accepting'] ?? false), 'allergens'=>[
        'en'=>($row['allergens_en'] ?? '') ?: ($config['allergens']['en'] ?? ''),
        'es'=>($row['allergens_es'] ?? '') ?: ($config['allergens']['es'] ?? ''),
    ]];
}
function mealServiceWindow(?int $now=null): array {
    $now ??= time();
    $local=(new DateTimeImmutable('@'.$now))->setTimezone(new DateTimeZone('Europe/Madrid'));
    $opening=$local->setTime(9,0);
    $cutoff=$local->setTime(22,0);
    // Stripe requires at least 30 minutes; leave one minute for network latency.
    $lastStart=$cutoff->getTimestamp()-1860;
    $open=$now >= $opening->getTimestamp() && $now < $lastStart;
    $next=$now < $opening->getTimestamp() ? $opening : $opening->modify('+1 day');
    return ['open'=>$open,'checkoutExpires'=>min($now+3600,$cutoff->getTimestamp()),'nextOpen'=>$next->format(DATE_ATOM),'paymentCutoff'=>$cutoff->format(DATE_ATOM)];
}
function mealReady(array $config, array $settings, array $stripe): bool {
    return ($config['enabled'] ?? false) === true && $settings['accepting']
        && mb_strlen(trim($settings['allergens']['en']))>=20 && mb_strlen(trim($settings['allergens']['es']))>=20
        && paymentsReady($stripe);
}
function mealMenuVersion(array $settings): string { return hash('sha256',json_encode([MEAL_UNIT_CENTS,MEAL_TERMS_VERSION,$settings['allergens']],JSON_THROW_ON_ERROR)); }
function mealPublicConfig(PDO $db, array $config, array $stripe): array {
    $settings=mealSettings($db,$config);$window=mealServiceWindow();
    return ['unitCents'=>MEAL_UNIT_CENTS,'deliveryCents'=>0,'ready'=>mealReady($config,$settings,$stripe),
        'open'=>$window['open'],'nextOpen'=>$window['nextOpen'],'paymentCutoff'=>$window['paymentCutoff'],
        'maxMeals'=>20,'allergens'=>$settings['allergens'],'terms'=>['en'=>mealTerms('en'),'es'=>mealTerms('es')],'menuVersion'=>mealMenuVersion($settings),'mode'=>str_contains($stripe['secret_key'] ?? '', '_live_')?'live':'test',
        'mapAvailable'=>preg_match('/^AIza[\w-]+$/D',$config['google_maps_browser_key'] ?? '')===1];
}
function mealTerms(string $locale): string {
    return $locale==='es'
        ? '15 € por comida, impuestos aplicables y reparto incluidos, en la provincia de Barcelona. Cada comida incluye arroz blanco, curry de dhal, un curry de carne, papadam y un acompañamiento a elegir. Reparto dentro de las tres horas posteriores a la confirmación del pago, todos los días de 09:00 a 01:00 (hora de Barcelona). El pago debe completarse antes de las 22:00; el último acceso a Checkout es aproximadamente a las 21:30. La preparación empieza tras confirmar el pago. Para cambios o cancelaciones contacta inmediatamente con Ayubowan Barcelona: la cancelación puede no ser posible una vez iniciada la preparación. Si no podemos suministrar el pedido, te contactaremos para acordar una alternativa o el reembolso. Esta información no limita tus derechos legales. Facilita una dirección y un teléfono correctos y permanece disponible para la entrega.'
        : '€15 per meal, including applicable taxes and delivery within Barcelona province. Each meal includes white rice, dhal curry, one meat curry, papadam and one choice of sambol. Delivery within three hours after payment is confirmed, daily between 09:00 and 01:00 Barcelona time. Payment must finish before 22:00; the last new checkout opens at approximately 21:30. Preparation starts after confirmed payment. For changes or cancellation, contact Ayubowan Barcelona immediately: cancellation may not be possible once preparation has started. If we cannot supply your order, we will contact you to agree an alternative or a refund. This does not limit your statutory rights. Provide a correct address and phone number and remain available for delivery.';
}
function normaliseMeal(array $body): array {
    $allowed=['requestId','name','email','phone','address','addressExtra','town','postcode','latitude','longitude','pinConfirmed','deliveryNotes','items','locale','accepted','website','menuVersion'];
    if (array_diff(array_keys($body),$allowed) || ($body['accepted'] ?? null)!==true || !in_array($body['locale'] ?? null,['en','es'],true)) throw new InvalidArgumentException('Please accept the meal, delivery and payment terms.');
    if (!is_string($body['requestId'] ?? null) || !preg_match('/^[a-f0-9-]{36}$/D',$body['requestId'])) throw new InvalidArgumentException('Please refresh the order form.');
    if (validText($body,'website',0,200)!=='') throw new InvalidArgumentException('Invalid order.');
    $data=['request_id'=>$body['requestId'],'name'=>quoteText($body,'name',2,100,'Name'),
        'email'=>quoteText($body,'email',3,254,'Email'),'phone'=>quoteText($body,'phone',7,32,'Phone'),
        'address'=>quoteText($body,'address',8,350,'Street address'),'address_extra'=>validText($body,'addressExtra',0,200),
        'town'=>quoteText($body,'town',2,100,'Town or city'),'postcode'=>quoteText($body,'postcode',5,5,'Postcode'),'delivery_notes'=>validText($body,'deliveryNotes',0,500),'locale'=>$body['locale'],
        'menu_version'=>quoteText($body,'menuVersion',64,64,'Menu version')];
    if (!filter_var($data['email'],FILTER_VALIDATE_EMAIL) || !preg_match('/^\+?[\d\s()\-]{7,32}$/D',$data['phone'])) throw new InvalidArgumentException('Please enter a valid email and delivery phone number.');
    if (!preg_match('/^08\d{3}$/D',$data['postcode'])) throw new InvalidArgumentException('We deliver within Barcelona province only (08xxx postcodes).');
    $lat=$body['latitude'] ?? null;$lng=$body['longitude'] ?? null;
    if (($lat===null)!==($lng===null)) throw new InvalidArgumentException('Choose a complete delivery pin.');
    if ($lat!==null && ((!is_float($lat)&&!is_int($lat)) || (!is_float($lng)&&!is_int($lng)) || !is_finite((float)$lat) || !is_finite((float)$lng) || $lat<40.8 || $lat>42.5 || $lng<1 || $lng>3 || ($body['pinConfirmed'] ?? null)!==true)) throw new InvalidArgumentException('Check that your delivery pin matches your address in Barcelona province.');
    $data['latitude']=$lat===null?null:round((float)$lat,6);$data['longitude']=$lng===null?null:round((float)$lng,6);
    $items=$body['items'] ?? null;
    if (!is_array($items) || !array_is_list($items) || count($items)<1 || count($items)>20) throw new InvalidArgumentException('Choose at least one meal.');
    $lines=[];$quantity=0;
    foreach ($items as $item) {
        if (!is_array($item) || array_diff(array_keys($item),['meat','sambol','quantity'])
            || !in_array($item['meat'] ?? null,['black-pork','beef','chicken'],true)
            || !in_array($item['sambol'] ?? null,['coconut','kal-mallum'],true)
            || !is_int($item['quantity'] ?? null) || $item['quantity']<1 || $item['quantity']>20) throw new InvalidArgumentException('Choose one meat and one sambol for each meal, with a valid quantity.');
        $quantity+=$item['quantity'];$key=$item['meat'].'/'.$item['sambol'];
        $lines[$key]=['meat'=>$item['meat'],'sambol'=>$item['sambol'],'quantity'=>($lines[$key]['quantity'] ?? 0)+$item['quantity']];
    }
    if ($quantity>20) throw new InvalidArgumentException('A maximum of 20 meals can be ordered online. Contact us for larger groups.');
    ksort($lines);$data['items']=json_encode(array_values($lines),JSON_THROW_ON_ERROR);$data['quantity']=$quantity;
    return $data;
}
function mealById(PDO $db,string $id): array {
    $q=$db->prepare('SELECT * FROM meal_orders WHERE id=?');$q->execute([$id]);$row=$q->fetch();$q->closeCursor();
    if (!$row) throw new InvalidArgumentException('Meal order not found.');return $row;
}
function mealByToken(PDO $db,mixed $token): array {
    if (!is_string($token) || !preg_match('/^[a-f0-9]{64}$/D',$token)) throw new InvalidArgumentException('Meal order not found.');
    $q=$db->prepare('SELECT * FROM meal_orders WHERE token=?');$q->execute([$token]);$row=$q->fetch();$q->closeCursor();
    if (!$row) throw new InvalidArgumentException('Meal order not found.');return $row;
}
function mealPage(array $order): string {
    $origin = PHP_SAPI === 'cli-server' && defined('AYUBOWAN_PREVIEW_ORIGIN') ? AYUBOWAN_PREVIEW_ORIGIN : 'https://ayubowanbarcelona.es';
    return $origin.($order['locale']==='es'?'/es':'').'/meal-order/#'.$order['token'];
}
function validMealSession(array $stripe,array $order,array $session): bool {
    return ($session['mode'] ?? '')==='payment' && ($session['livemode'] ?? null)===str_contains($stripe['secret_key'],'_live_')
        && ($session['metadata']['kind'] ?? '')==='meal' && ($session['metadata']['meal_order_id'] ?? '')===$order['id']
        && ($session['client_reference_id'] ?? '')===$order['id'] && ($session['currency'] ?? '')==='eur'
        && ($session['amount_total'] ?? null)===(int)$order['amount_cents'];
}
function applyMealSession(PDO $db,array $stripe,array $order,array $session): void {
    if (!validMealSession($stripe,$order,$session)) throw new RuntimeException('Meal payment verification mismatch');
    if (($session['status'] ?? '')==='complete' && ($session['payment_status'] ?? '')==='paid') {
        $intent=$session['payment_intent'] ?? '';
        if (!is_string($intent) || !preg_match('/^pi_[A-Za-z0-9]+$/D',$intent) || ($order['payment_intent']!==null && $order['payment_intent']!==$intent)) throw new RuntimeException('Meal payment mismatch');
        // A verified PaymentIntent supplies the payment time, even if the webhook is late.
        $payment=stripeApi($stripe,'GET','/payment_intents/'.$intent);
        if (($payment['id'] ?? '')!==$intent || ($payment['status'] ?? '')!=='succeeded' || ($payment['amount_received'] ?? null)!==(int)$order['amount_cents'] || ($payment['currency'] ?? '')!=='eur'
            || ($payment['livemode'] ?? null)!==str_contains($stripe['secret_key'],'_live_') || ($payment['metadata']['meal_order_id'] ?? '')!==$order['id']) throw new RuntimeException('Meal payment intent mismatch');
        $chargeId=$payment['latest_charge'] ?? '';
        if (!is_string($chargeId) || !preg_match('/^ch_[A-Za-z0-9]+$/D',$chargeId)) throw new RuntimeException('Missing meal charge');
        $charge=stripeApi($stripe,'GET','/charges/'.$chargeId);
        if (($charge['id'] ?? '')!==$chargeId || ($charge['payment_intent'] ?? '')!==$intent || ($charge['paid'] ?? false)!==true || ($charge['captured'] ?? false)!==true || ($charge['livemode'] ?? null)!==str_contains($stripe['secret_key'],'_live_') || ($charge['amount'] ?? null)!==(int)$order['amount_cents'] || ($charge['currency'] ?? '')!=='eur' || !is_int($charge['created'] ?? null)) throw new RuntimeException('Meal charge mismatch');
        $paid=$charge['created'];$local=(new DateTimeImmutable('@'.$paid))->setTimezone(new DateTimeZone('Europe/Madrid'));
        $hour=(int)$local->format('H');$attention=$hour<9 || $hour>=22;
        $db->prepare("UPDATE meal_orders SET payment_status=CASE WHEN payment_status IN ('refunded','partially_refunded','disputed') THEN payment_status ELSE 'paid' END, status=CASE WHEN status IN ('awaiting_payment','expired') THEN 'paid' ELSE status END, payment_intent=?,paid_at=COALESCE(paid_at,?),delivery_due=COALESCE(delivery_due,?),needs_attention=MAX(needs_attention,?) WHERE id=?")
            ->execute([$intent,gmdate('c',$paid),gmdate('c',$paid+10800),(int)$attention,$order['id']]);
    } elseif (($session['status'] ?? '')==='expired') {
        $db->prepare("UPDATE meal_orders SET status='expired' WHERE id=? AND payment_status='unpaid' AND status='awaiting_payment'")->execute([$order['id']]);
    }
}
function mealPublicOrder(array $row): array {
    $result=array_intersect_key($row,array_flip(['id','address','address_extra','town','postcode','latitude','longitude','quantity','amount_cents','delivery_cents','status','payment_status','checkout_expires','created_at','paid_at','delivery_due','refunded_cents','refund_pending_cents','refund_problem','needs_attention','terms','allergens']));
    $result['items']=json_decode($row['items'],true,16,JSON_THROW_ON_ERROR);return $result;
}
function createMealCheckout(PDO $db,array $stripe,array $order): array {
    $db->exec('BEGIN IMMEDIATE');
    try {
        $order=mealById($db,$order['id']);
        if ($order['payment_status']!=='unpaid') { $db->exec('COMMIT');return ['paid'=>true,'orderUrl'=>mealPage($order)]; }
        $q=$db->prepare('SELECT * FROM meal_sessions WHERE order_id=?');$q->execute([$order['id']]);$saved=$q->fetch();$q->closeCursor();
        if ($saved) {
            $session=stripeApi($stripe,'GET','/checkout/sessions/'.$saved['id']);
            if (($session['id'] ?? '')!==$saved['id']) throw new RuntimeException('Meal checkout mismatch');
            applyMealSession($db,$stripe,$order,$session);
            if (($session['payment_status'] ?? '')==='paid') { $db->exec('COMMIT');return ['paid'=>true,'orderUrl'=>mealPage($order)]; }
            if (($session['status'] ?? '')==='open' && ($session['expires_at'] ?? 0)>time()) { $db->exec('COMMIT');return ['url'=>$saved['url'],'orderUrl'=>mealPage($order)]; }
            throw new InvalidArgumentException('This checkout has expired. Please start a new meal order.');
        }
        if ((int)$order['checkout_expires']<time()+1800 || $order['status']!=='awaiting_payment') throw new InvalidArgumentException('This order has expired. Please start a new meal order.');
        $items=json_decode($order['items'],true,16,JSON_THROW_ON_ERROR);$lines=[];
        foreach ($items as $item) $lines[]=['quantity'=>$item['quantity'],'price_data'=>['currency'=>'eur','unit_amount'=>MEAL_UNIT_CENTS,'product_data'=>['name'=>'Sri Lankan rice & curry · '.['black-pork'=>'Black pork','beef'=>'Beef','chicken'=>'Chicken'][$item['meat']],'description'=>'White rice, dhal curry, papadam and '.($item['sambol']==='coconut'?'coconut sambol':'Kal mallum').'. Delivery and applicable taxes included.']]];
        $data=['mode'=>'payment','payment_method_types'=>['card'],'locale'=>$order['locale'],'client_reference_id'=>$order['id'],'customer_email'=>$order['email'],
            'success_url'=>mealPage($order),'cancel_url'=>mealPage($order),'expires_at'=>(int)$order['checkout_expires'],'line_items'=>$lines,
            'metadata'=>['kind'=>'meal','meal_order_id'=>$order['id'],'terms_version'=>MEAL_TERMS_VERSION],
            'payment_intent_data'=>['receipt_email'=>$order['email'],'metadata'=>['kind'=>'meal','meal_order_id'=>$order['id'],'terms_version'=>MEAL_TERMS_VERSION]]];
        $session=stripeApi($stripe,'POST','/checkout/sessions',$data,'ayubowan/meal/'.$order['id']);
        if (!validMealSession($stripe,$order,$session) || !preg_match('/^cs_(?:test_|live_)?[A-Za-z0-9]+$/D',$session['id'] ?? '') || !preg_match('#^https://checkout\.stripe\.com/[^\s]+$#D',$session['url'] ?? '') || ($session['expires_at'] ?? 0)!==(int)$order['checkout_expires']) throw new RuntimeException('Invalid meal checkout response');
        $db->prepare('INSERT INTO meal_sessions (id,order_id,url,expires_at) VALUES (?,?,?,?)')->execute([$session['id'],$order['id'],$session['url'],$session['expires_at']]);
        $db->exec('COMMIT');return ['url'=>$session['url'],'orderUrl'=>mealPage($order)];
    } catch (Throwable $error) { $db->exec('ROLLBACK');throw $error; }
}
function processMealPaymentEvent(PDO $db,array $stripe,array $event): void {
    $type=$event['type'];$object=$event['data']['object'] ?? [];
    if (str_starts_with($type,'checkout.session.')) {
        $id=$object['id'] ?? '';if (!is_string($id)) return;
        $q=$db->prepare('SELECT order_id FROM meal_sessions WHERE id=?');$q->execute([$id]);$orderId=$q->fetchColumn();$q->closeCursor();
        if (!$orderId) return;
        $session=stripeApi($stripe,'GET','/checkout/sessions/'.$id);
        if (($session['id'] ?? '')!==$id) throw new RuntimeException('Meal event session mismatch');
        applyMealSession($db,$stripe,mealById($db,$orderId),$session);return;
    }
    if (!in_array($type,['charge.refunded','charge.dispute.created','refund.created','refund.updated','refund.failed'],true)) return;
    $chargeId=$type==='charge.refunded'?($object['id'] ?? ''):($object['charge'] ?? '');
    if (str_starts_with($type,'refund.')) {
        $refundId=$object['id'] ?? '';if (!is_string($refundId) || !preg_match('/^re_[A-Za-z0-9]+$/D',$refundId)) return;
        $refund=stripeApi($stripe,'GET','/refunds/'.$refundId);
        if (($refund['id'] ?? '')!==$refundId) throw new RuntimeException('Meal refund mismatch');$chargeId=$refund['charge'] ?? '';
    }
    if (!is_string($chargeId) || !preg_match('/^ch_[A-Za-z0-9]+$/D',$chargeId)) return;
    $charge=stripeApi($stripe,'GET','/charges/'.$chargeId);$intent=$charge['payment_intent'] ?? '';
    $q=$db->prepare('SELECT * FROM meal_orders WHERE payment_intent=?');$q->execute([is_string($intent)?$intent:'']);$order=$q->fetch();$q->closeCursor();
    if (!$order && is_string($intent) && preg_match('/^pi_[A-Za-z0-9]+$/D',$intent)) {
        $payment=stripeApi($stripe,'GET','/payment_intents/'.$intent);$id=$payment['metadata']['meal_order_id'] ?? '';
        if (is_string($id) && preg_match('/^AYM-[A-F0-9]{16}$/D',$id)) {
            $q=$db->prepare('SELECT * FROM meal_orders WHERE id=?');$q->execute([$id]);$candidate=$q->fetch();$q->closeCursor();if (!$candidate) return;$q=$db->prepare('SELECT id FROM meal_sessions WHERE order_id=?');$q->execute([$id]);$saved=$q->fetchColumn();$q->closeCursor();
            if ($saved) { $session=stripeApi($stripe,'GET','/checkout/sessions/'.$saved);if (($session['id'] ?? '')!==$saved) throw new RuntimeException('Meal refund session mismatch');applyMealSession($db,$stripe,$candidate,$session);$order=mealById($db,$id); }
        }
    }
    if (!$order) return;
    if (($charge['id'] ?? '')!==$chargeId || ($charge['livemode'] ?? null)!==str_contains($stripe['secret_key'],'_live_') || ($charge['amount'] ?? null)!==(int)$order['amount_cents'] || ($charge['currency'] ?? '')!=='eur') throw new RuntimeException('Meal refund charge mismatch');
    [$refunded,$pending,$problem]=verifiedRefundSummary($stripe,$chargeId,(int)$order['amount_cents']);
    $status=$type==='charge.dispute.created'||$order['payment_status']==='disputed'?'disputed':($refunded===(int)$order['amount_cents']?'refunded':($refunded>0?'partially_refunded':'paid'));
    $db->prepare("UPDATE meal_orders SET payment_status=?,refunded_cents=?,refund_pending_cents=?,refund_problem=?,needs_attention=1,status=CASE WHEN ?='refunded' AND status NOT IN ('out_for_delivery','delivered') THEN 'cancelled' ELSE status END WHERE id=?")->execute([$status,$refunded,$pending,(int)$problem,$status,$order['id']]);
}
function publicMealRequest(PDO $db,array $config,array $stripe,string $path,string $salt): never {
    if ($path==='/api/meals/config') {
        if (($_SERVER['REQUEST_METHOD'] ?? '')!=='GET') { header('Allow: GET');reply(['error'=>'Method not allowed'],405); }
        reply(mealPublicConfig($db,$config,$stripe));
    }
    if (($_SERVER['REQUEST_METHOD'] ?? '')!=='POST') { header('Allow: POST');reply(['error'=>'Method not allowed'],405); }
    requireOrigin();$body=requestBody(16384);rateLimit($db,'meal-public',$salt,40,900);
    try {
        if ($path==='/api/meals/order') {
            if (array_diff(array_keys($body),['token','resume'])) throw new InvalidArgumentException('Invalid order request.');
            $order=mealByToken($db,$body['token'] ?? null);
            if (paymentsReady($stripe) && $order['payment_status']==='unpaid') {
                $q=$db->prepare('SELECT id FROM meal_sessions WHERE order_id=?');$q->execute([$order['id']]);$id=$q->fetchColumn();$q->closeCursor();
                if ($id) { $session=stripeApi($stripe,'GET','/checkout/sessions/'.$id);if (($session['id'] ?? '')!==$id) throw new RuntimeException('Meal session mismatch');applyMealSession($db,$stripe,$order,$session);$order=mealById($db,$order['id']); }
            }
            if (($body['resume'] ?? false)===true) {
                if (!mealReady($config,mealSettings($db,$config),$stripe)) reply(['error'=>'Meal checkout is currently paused. Contact Ayubowan.'],503);
                reply(createMealCheckout($db,$stripe,$order));
            }
            reply(['order'=>mealPublicOrder($order),'mode'=>str_contains($stripe['secret_key'] ?? '', '_live_')?'live':'test']);
        }
        $data=normaliseMeal($body);$fingerprint=hash('sha256',json_encode($data,JSON_THROW_ON_ERROR));
        if (!mealReady($config,mealSettings($db,$config),$stripe)) reply(['error'=>'Meal checkout is not open yet. Contact Ayubowan for availability.'],503);
        $window=mealServiceWindow();
        $db->exec('BEGIN IMMEDIATE');
        try {
            $q=$db->prepare('SELECT * FROM meal_orders WHERE request_id=?');$q->execute([$data['request_id']]);$order=$q->fetch();$q->closeCursor();
            if ($order && !hash_equals($order['fingerprint'],$fingerprint)) throw new InvalidArgumentException('This order was already started with different details. Start a new order to make changes.');
            if (!$order) {
                if (!$window['open']) throw new InvalidArgumentException('New checkouts open daily at 09:00 and close at approximately 21:30 Barcelona time. Payment must finish by 22:00.');
                $settings=mealSettings($db,$config);
                if (!hash_equals(mealMenuVersion($settings),$data['menu_version'])) throw new InvalidArgumentException('The menu or allergen information has changed. Refresh the form and review it before paying.');
                $order=$data+['id'=>'AYM-'.strtoupper(bin2hex(random_bytes(8))),'token'=>bin2hex(random_bytes(32)),
                    'fingerprint'=>$fingerprint,'amount_cents'=>$data['quantity']*MEAL_UNIT_CENTS,'delivery_cents'=>0,
                    'terms'=>mealTerms($data['locale']),'allergens'=>$settings['allergens'][$data['locale']],
                    'terms_version'=>MEAL_TERMS_VERSION,'checkout_expires'=>$window['checkoutExpires'],'created_at'=>gmdate('c')];
                $keys=array_keys($order);$db->prepare('INSERT INTO meal_orders ('.implode(',',$keys).') VALUES ('.implode(',',array_fill(0,count($keys),'?')).')')->execute(array_values($order));
                $order=mealById($db,$order['id']);
            }
            $db->exec('COMMIT');
        } catch (Throwable $error) { $db->exec('ROLLBACK');throw $error; }
        reply(createMealCheckout($db,$stripe,$order),201);
    } catch (InvalidArgumentException $error) { reply(['error'=>$error->getMessage()],400); }
}
function ownerMealRequest(PDO $db,array $config,array $stripe,string $method): never {
    if ($method==='GET') {
        $orders=$db->query('SELECT * FROM meal_orders ORDER BY created_at DESC LIMIT 100')->fetchAll();
        $orders=array_map(static function($order){unset($order['token'],$order['fingerprint'],$order['request_id']);$order['items']=json_decode($order['items'],true);return $order;},$orders);
        reply(['orders'=>$orders,'settings'=>mealSettings($db,$config),'config'=>mealPublicConfig($db,$config,$stripe)]);
    }
    if ($method!=='PATCH') { header('Allow: GET, PATCH');reply(['error'=>'Method not allowed'],405); }
    requireCsrf();$body=requestBody(65536);
    try {
        if (($body['action'] ?? '')==='settings') {
            if (array_diff(array_keys($body),['action','accepting','allergensEn','allergensEs']) || !is_bool($body['accepting'] ?? null)) throw new InvalidArgumentException('Check meal settings.');
            $en=validText($body,'allergensEn',$body['accepting']?20:0,6000);$es=validText($body,'allergensEs',$body['accepting']?20:0,6000);
            if ($body['accepting'] && (($config['enabled'] ?? false)!==true || !paymentsReady($stripe))) throw new InvalidArgumentException('Configure the private meal settings and Stripe before opening checkout.');
            $db->prepare('UPDATE meal_settings SET accepting=?,allergens_en=?,allergens_es=? WHERE id=1')->execute([(int)$body['accepting'],$en,$es]);reply(['ok'=>true]);
        }
        if (array_diff(array_keys($body),['id','status']) || !is_string($body['id'] ?? null) || !preg_match('/^AYM-[A-F0-9]{16}$/D',$body['id'])) throw new InvalidArgumentException('Invalid meal order.');
        $next=$body['status'] ?? '';$transitions=['paid'=>'preparing','preparing'=>'out_for_delivery','out_for_delivery'=>'delivered'];
        $db->exec('BEGIN IMMEDIATE');
        try {
            $order=mealById($db,$body['id']);
            if ($order['payment_status']!=='paid' || (int)$order['refund_pending_cents']>0 || (int)$order['refund_problem']>0 || (int)$order['needs_attention']>0 || ($transitions[$order['status']] ?? '')!==$next) throw new InvalidArgumentException('Only verified, fully paid orders without refund/payment issues can move to the next delivery stage.');
            $db->prepare('UPDATE meal_orders SET status=? WHERE id=?')->execute([$next,$order['id']]);$db->exec('COMMIT');
        } catch (Throwable $error) { $db->exec('ROLLBACK');throw $error; }
        reply(['ok'=>true]);
    } catch (InvalidArgumentException $error) { reply(['error'=>$error->getMessage()],400); }
}
