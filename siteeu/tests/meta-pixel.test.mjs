import assert from 'node:assert/strict';
import {test} from 'node:test';
import {webcrypto} from 'node:crypto';

async function fixture(run, href='https://ayubowanbarcelona.es/experiences/barcelona-city-tour/?email=private@example.invalid#private') {
  const previous={window:globalThis.window,document:globalThis.document};
  const storage=new Map(),session=new Map(),scripts=[],expired=[];
  const mapStorage=map=>({getItem:key=>map.get(key)??null,setItem:(key,value)=>map.set(key,value),removeItem:key=>map.delete(key)});
  globalThis.window={location:new URL(href),localStorage:mapStorage(storage),sessionStorage:mapStorage(session),crypto:webcrypto,history:{state:null,replaceState(state,unused,url){window.location=new URL(url,window.location.origin);}}};
  globalThis.document={head:{appendChild:script=>scripts.push(script)},createElement:()=>({remove(){this.removed=true;}}),getElementById:id=>scripts.find(s=>s.id===id&&!s.removed),get cookie(){return '_fbp=ad; _fbc=click; _ga=analytics; owner_session=necessary';},set cookie(value){expired.push(value);}};
  try {
    const meta=await import(`../lib/meta-pixel.ts?test=${crypto.randomUUID()}`);
    await run({meta,storage,session,scripts,expired,calls:()=>window.fbq?.queue??[]});
  } finally {
    if(previous.window===undefined)delete globalThis.window;else globalThis.window=previous.window;
    if(previous.document===undefined)delete globalThis.document;else globalThis.document=previous.document;
  }
}

test('Meta requires its own explicit current advertising consent, including existing Analytics users',async()=>{
  await fixture(({meta:m,storage,scripts,calls})=>{
    storage.set('ayubowan.analytics-consent.v1',JSON.stringify({version:1,analytics:true,updatedAt:Date.now()}));
    m.enableMetaPixel();m.trackMetaEvent('Lead');assert.equal(scripts.length,0);
    assert.equal(m.validPixelId('1415083738354658'),true);
    for(const id of ['','G-210T1MNEKE','<script>','123'])assert.equal(m.validPixelId(id),false);
    for(const raw of [null,'bad','{}',JSON.stringify({version:1,marketing:'true',updatedAt:Date.now()}),JSON.stringify({version:1,marketing:true,updatedAt:1}),JSON.stringify({version:1,marketing:true,updatedAt:Date.now()+10000})])assert.equal(m.parseMarketingConsent(raw),null);
    m.saveMarketingConsent(false);m.enableMetaPixel();
    m.saveMarketingConsent(true);m.enableMetaPixel('invalid');assert.equal(scripts.length,0);assert.equal(calls().length,0);
  });
});

test('Meta consent loads one base tag, disables auto config, strips private URL data and counts each experience once',async()=>{
  await fixture(({meta:m,scripts,calls})=>{
    m.saveMarketingConsent(true);m.enableMetaPixel();m.enableMetaPixel();m.trackMetaPageView();
    assert.equal(scripts.length,1);assert.equal(scripts[0].src,'https://connect.facebook.net/en_US/fbevents.js');
    assert.deepEqual(calls().find(c=>c[0]==='set'),['set','autoConfig',false,'1415083738354658']);
    assert.deepEqual(calls().find(c=>c[0]==='init'),['init','1415083738354658']);
    assert.equal(calls().filter(c=>c[2]==='PageView').length,1);
    assert.deepEqual(calls().find(c=>c[2]==='ViewContent')[3],{content_ids:['barcelona-city-tour'],content_type:'product',content_category:'experience'});
    assert.equal(window.location.href,'https://ayubowanbarcelona.es/experiences/barcelona-city-tour/');
    window.location=new URL('https://ayubowanbarcelona.es/es/plan-your-trip/?experience=barcelona-city-tour&guests=3&date=2026-11-20&email=secret&fbclid=abcDEF_123456789#token');
    m.trackMetaPageView();m.trackMetaPageView();
    assert.equal(window.location.search,'?fbclid=abcDEF_123456789&experience=barcelona-city-tour&guests=3');
    assert.equal(window.location.hash,'');assert.equal(calls().filter(c=>c[2]==='PageView').length,2);
    assert.doesNotMatch(JSON.stringify(calls()),/secret|private|2026-11-20|token/);
  });
});

test('Contact, saved Lead and live checkout events use minimal typed data and deduplicate request IDs',async()=>{
  await fixture(({meta:m,calls})=>{
    m.saveMarketingConsent(true);m.enableMetaPixel();
    m.trackMetaEvent('Contact',{method:'whatsapp'});
    m.trackMetaEvent('Lead',{category:'experience',eventId:'lead-random'});
    m.trackMetaEvent('Lead',{category:'experience',eventId:'lead-random'});
    m.trackMetaEvent('InitiateCheckout',{category:'meal',quantity:2,value:30,eventId:'checkout-random'});
    assert.equal(calls().filter(c=>c[2]==='Lead').length,1);
    assert.deepEqual(calls().find(c=>c[2]==='Contact')[3],{contact_method:'whatsapp'});
    assert.deepEqual(calls().find(c=>c[2]==='InitiateCheckout')[3],{content_category:'meal',num_items:2,value:30,currency:'EUR'});
    assert.ok(calls().filter(c=>c[0]==='trackSingle').every(c=>c[1]==='1415083738354658'));
  });
});

test('private Studio/API/quote/order pages never load Meta or emit events, even after public navigation',async()=>{
  for(const path of ['/studio/','/es/studio/','/api/meals/order','/payment/','/es/payment/','/meal-order/','/es/meal-order/'])await fixture(({meta:m,scripts,calls})=>{
    m.saveMarketingConsent(true);m.enableMetaPixel();m.trackMetaEvent('Contact');assert.equal(scripts.length,0);assert.equal(calls().length,0);
  },`https://ayubowanbarcelona.es${path}#${'a'.repeat(64)}`);
  await fixture(({meta:m,calls})=>{
    m.saveMarketingConsent(true);m.enableMetaPixel();const count=calls().length;
    window.location=new URL('https://ayubowanbarcelona.es/studio/');m.trackMetaPageView();m.trackMetaEvent('Lead');assert.equal(calls().length,count);
  });
});

const receipt=()=>({id:'PRIVATE-QUOTE-REFERENCE',amountCents:15000,paidAt:new Date().toISOString(),status:'paid',mode:'live',category:'experience'});

test('only recent verified live purchases qualify; unpaid, sandbox, refunded, held and stale receipts are ignored',async()=>{
  await fixture(async({meta:m,session,scripts})=>{
    await m.rememberMetaPurchase(receipt());assert.equal(session.size,0);
    m.saveMarketingConsent(true);
    for(const change of [{status:'open'},{status:'refunded'},{status:'partially_refunded'},{mode:'test'},{held:true},{amountCents:0},{amountCents:1.5},{paidAt:null},{paidAt:'invalid'},{paidAt:new Date(Date.now()-86400001).toISOString()}])await m.rememberMetaPurchase({...receipt(),...change});
    assert.equal(session.size,0);assert.equal(scripts.length,0);
  },'https://ayubowanbarcelona.es/payment/#private');
});

test('private confirmed receipt queues only a one-way ID and minimal totals; public return emits exactly one Purchase',async()=>{
  await fixture(async({meta:m,session,scripts,calls})=>{
    m.saveMarketingConsent(true);await m.rememberMetaPurchase(receipt());await m.rememberMetaPurchase(receipt());
    assert.equal(scripts.length,0);
    const stored=JSON.stringify([...session.values()]);assert.doesNotMatch(stored,/PRIVATE|QUOTE|REFERENCE|token/);
    const rows=JSON.parse([...session.values()][0]);assert.equal(rows.length,1);assert.match(rows[0].eventId,/^[a-f0-9]{32}$/);
    window.location=new URL('https://ayubowanbarcelona.es/experiences/');m.enableMetaPixel();m.trackMetaPageView();
    await m.rememberMetaPurchase(receipt());window.location=new URL('https://ayubowanbarcelona.es/');m.trackMetaPageView();
    const purchase=calls().filter(c=>c[2]==='Purchase');assert.equal(purchase.length,1);
    assert.deepEqual(purchase[0][3],{value:150,currency:'EUR',content_category:'experience'});
    assert.doesNotMatch(JSON.stringify(calls()),/PRIVATE|QUOTE|REFERENCE|token/);
  },'https://ayubowanbarcelona.es/payment/#private');
});

test('withdrawal revokes Meta, expires only its cookies and drops pending conversions',async()=>{
  await fixture(async({meta:m,scripts,session,expired,calls})=>{
    m.saveMarketingConsent(true);m.enableMetaPixel();await m.rememberMetaPurchase(receipt());
    m.saveMarketingConsent(false);assert.equal(m.disableMetaPixel(),true);
    const count=calls().length;m.trackMetaEvent('Lead');m.enableMetaPixel();assert.equal(calls().length,count);
    assert.deepEqual(calls().at(-1),['consent','revoke']);assert.equal(scripts[0].removed,true);assert.equal(session.size,0);
    assert.ok(expired.some(c=>c.startsWith('_fbp=')));assert.ok(expired.some(c=>c.startsWith('_fbc=')));
    assert.ok(expired.every(c=>!c.startsWith('_ga=')&&!c.startsWith('owner_session=')));
  });
});

test('a refund or hold observed before public return cancels the unsent purchase',async()=>{
  for(const change of [{status:'refunded'},{held:true}])await fixture(async({meta:m,calls})=>{
    m.saveMarketingConsent(true);await m.rememberMetaPurchase(receipt());
    await m.rememberMetaPurchase({...receipt(),...change});
    window.location=new URL('https://ayubowanbarcelona.es/');m.enableMetaPixel();
    assert.equal(calls().filter(c=>c[2]==='Purchase').length,0);
  },'https://ayubowanbarcelona.es/payment/#private');
});

test('blocked browser storage cannot break payments or bypass advertising consent',async()=>{
  await fixture(async({meta:m,scripts})=>{
    window.localStorage={getItem(){throw Error('blocked');},setItem(){throw Error('blocked');}};
    window.sessionStorage={getItem(){throw Error('blocked');},setItem(){throw Error('blocked');},removeItem(){throw Error('blocked');}};
    m.enableMetaPixel();assert.equal(scripts.length,0);
    m.saveMarketingConsent(true);m.enableMetaPixel();assert.equal(scripts.length,1);
    await m.rememberMetaPurchase(receipt());m.refreshMarketingConsent();assert.equal(m.readMarketingConsent(),null);
  });
});
