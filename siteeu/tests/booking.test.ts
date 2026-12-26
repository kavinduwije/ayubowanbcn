import { test } from "node:test";
import assert from "node:assert/strict";
import { inquirySchema, estimatePlan } from "../lib/booking.ts";
import { experiences } from "../lib/experiences.ts";
const valid = () => ({ name:"Test Traveler",email:"traveler@example.com",phone:"+94 77 123 4567",date:"2027-12-01",guests:2,language:"Sinhala",vehicle:"walking",experiences:["barcelona-gaudi"],message:"A relaxed day please.",consent:true,locale:"en",website:"",requestId:crypto.randomUUID() });
test("accepts a complete enquiry and normalises contact whitespace",()=>{const data=valid();data.name="  Test Traveler  ";assert.equal(inquirySchema.parse(data).name,"Test Traveler");});
test("rejects missing privacy acknowledgement",()=>{assert.equal(inquirySchema.safeParse({...valid(),consent:false}).success,false);});
test("rejects impossible dates, past dates, invalid email, and oversized notes",()=>{for(const value of [{date:"2027-02-30"},{date:"2020-01-01"},{email:"bad"},{message:"x".repeat(2501)}])assert.equal(inquirySchema.safeParse({...valid(),...value}).success,false);});
test("rejects empty, repeated, and unknown experience choices",()=>{for(const values of [[],["barcelona-gaudi","barcelona-gaudi"],["unknown"]])assert.equal(inquirySchema.safeParse({...valid(),experiences:values}).success,false);});
test("enforces vehicle capacity and integer group size",()=>{for(const value of [{vehicle:"sedan",guests:4},{vehicle:"van",guests:8},{guests:2.5},{guests:21}])assert.equal(inquirySchema.safeParse({...valid(),...value}).success,false);});
test("rejects client-provided prices and unexpected properties",()=>{assert.equal(inquirySchema.safeParse({...valid(),estimateEur:1}).success,false);});
test("calculates a private hosting estimate for a two-person group",()=>{assert.deepEqual(estimatePlan({experiences:["barcelona-gaudi"],guests:2,vehicle:"walking"}),{host:120,transport:0,packages:0,total:120,custom:false});});
test("adds the transport allowance and group adjustment",()=>{assert.deepEqual(estimatePlan({experiences:["barcelona-gaudi","montserrat"],guests:4,vehicle:"van"}),{host:420,transport:320,packages:0,total:740,custom:false});});
test("larger groups receive a custom quote",()=>{assert.equal(estimatePlan({experiences:["barcelona-gaudi"],guests:8,vehicle:"walking"}).custom,true);});
test("an empty selection has a zero estimate",()=>{assert.equal(estimatePlan({experiences:[],guests:2,vehicle:"walking"}).total,0);});
test("new experiences and the full catalog can be requested",()=>{
  assert.equal(inquirySchema.safeParse({...valid(),experiences:experiences.map(item=>item.slug)}).success,true);
  for(const slug of ["camp-nou-barca","gothic-quarter","barcelona-nightlife","barcelona-city-beaches","mallorca-island-escape","ibiza-old-town-and-coast","penedes-vineyards-and-cava"]){
    assert.equal(inquirySchema.safeParse({...valid(),experiences:[slug]}).success,true);
  }
});
test("newly priced experiences have complete estimates, including mixed plans and transport",()=>{
  const rates = {"camp-nou-barca":140,"gothic-quarter":120,"barcelona-nightlife":160,"barcelona-city-beaches":120,"mallorca-island-escape":320,"ibiza-old-town-and-coast":320,"penedes-vineyards-and-cava":240};
  for(const [slug,price] of Object.entries(rates)) {
    assert.deepEqual(estimatePlan({experiences:[slug],guests:2,vehicle:"walking"}),{host:price,transport:0,packages:0,total:price,custom:false});
    assert.deepEqual(estimatePlan({experiences:["barcelona-gaudi",slug],guests:2,vehicle:"walking"}),{host:120+price,transport:0,packages:0,total:120+price,custom:false});
    const dayTrip = experiences.find(item=>item.slug===slug)!.category==="day-trip";
    const allowance=dayTrip?220:100;
    const host=Math.round(price*1.4);
    assert.deepEqual(estimatePlan({experiences:[slug],guests:4,vehicle:"van"}),{host,transport:allowance,packages:0,total:host+allowance,custom:false});
  }
});
test("multi-day itineraries are listed, bookable and always have fixed package estimates",()=>{
  const slugs=["barcelona-3-day-itinerary","barcelona-4-day-itinerary","barcelona-honeymoon-3-day","barcelona-honeymoon-4-day","barcelona-small-groups-3-day","barcelona-small-groups-4-day"];
  for(const slug of slugs){
    const item=experiences.find(x=>x.slug===slug)!;
    assert.ok(item && item.category==="multi-day" && (item.days===3||item.days===4));
    assert.equal(item.en.stops.length,item.days); assert.equal(item.es.stops.length,item.days);
    assert.equal(inquirySchema.safeParse({...valid(),experiences:[slug]}).success,true);
    assert.equal(estimatePlan({experiences:[slug],guests:2,vehicle:"walking"}).custom,false);
  }
});
test("multi-day itineraries carry the confirmed fixed package prices",()=>{
  const want={"barcelona-3-day-itinerary":[499,"person",649],"barcelona-4-day-itinerary":[629,"person",829],"barcelona-honeymoon-3-day":[1099,"couple",undefined],"barcelona-honeymoon-4-day":[1399,"couple",undefined],"barcelona-small-groups-3-day":[499,"person",undefined],"barcelona-small-groups-4-day":[579,"person",undefined]};
  for(const [slug,[from,unit,solo]] of Object.entries(want)){
    const p=experiences.find(x=>x.slug===slug)!.packagePrice!;
    assert.deepEqual([p.from,p.unit,p.solo],[from,unit,solo]);
    assert.ok(p.basis.en && p.basis.es);
  }
});
test("economy 3-day packages carry the flyer prices, sorted low to high, with no invented solo rate",()=>{
  const economy=experiences.filter(x=>x.economy);
  assert.deepEqual(economy.map(x=>[x.slug,x.packagePrice!.from,x.packagePrice!.unit,x.packagePrice!.solo]),[["barcelona-3-day-economy-dorm",199,"person",undefined],["barcelona-3-day-economy-private-room",299,"person",undefined],["barcelona-3-day-smart-budget-hotel",349,"person",undefined]]);
  for(const item of economy){
    assert.equal(item.category,"multi-day"); assert.equal(item.days,3);
    assert.equal(item.en.stops.length,3); assert.equal(item.es.stops.length,3);
    assert.match(item.packagePrice!.basis.en,/Based on 2 sharing.*T-casual.*not included/);
    assert.equal(item.economy!.tips.length,5);
    assert.match(item.packagePrice!.basis.en,/guide included/); assert.match(item.packagePrice!.basis.es,/guía turístico local incluido/);
    assert.ok(item.en.included.some(x=>/guide/.test(x)) && !item.en.excluded.some(x=>/guide/i.test(x)));
    assert.equal(inquirySchema.safeParse({...valid(),experiences:[item.slug]}).success,true);
  }
  assert.equal(estimatePlan({experiences:["barcelona-3-day-economy-dorm"],guests:2,vehicle:"walking"}).total,398);
  assert.equal(estimatePlan({experiences:["barcelona-3-day-economy-dorm"],guests:1,vehicle:"walking"}).total,199);
  assert.equal(estimatePlan({experiences:["barcelona-3-day-smart-budget-hotel"],guests:3,vehicle:"walking"}).total,1047);
});
test("each economy package has its own photos, used nowhere else on the site",()=>{
  const economy=experiences.filter(x=>x.economy), others=experiences.filter(x=>!x.economy);
  const otherSrcs=new Set(others.flatMap(x=>[x.image,...(x.gallery??[]).map(g=>g.src)]));
  const seen=new Set<string>();
  for(const item of economy){
    assert.ok(item.gallery && item.gallery.length>=5);
    assert.equal(item.image,item.gallery![0].src);
    for(const photo of item.gallery!){
      assert.ok(photo.src.startsWith("/images/eco-"),photo.src);
      assert.ok(!otherSrcs.has(photo.src),photo.src); assert.ok(!seen.has(photo.src),photo.src); seen.add(photo.src);
      assert.ok(photo.credit?.name && photo.credit.url && photo.credit.license);
    }
  }
});
test("package estimates use per-person, solo and per-couple prices and skip guiding/transport allowances",()=>{
  const e=(slugs,guests,vehicle="walking")=>estimatePlan({experiences:slugs,guests,vehicle});
  assert.deepEqual(e(["barcelona-3-day-itinerary"],1),{host:0,transport:0,packages:649,total:649,custom:false});
  assert.deepEqual(e(["barcelona-3-day-itinerary"],2),{host:0,transport:0,packages:998,total:998,custom:false});
  assert.deepEqual(e(["barcelona-4-day-itinerary"],1).total,829);
  assert.deepEqual(e(["barcelona-honeymoon-3-day"],2).total,1099);
  assert.deepEqual(e(["barcelona-honeymoon-4-day"],2,"van"),{host:0,transport:0,packages:1399,total:1399,custom:false});
  assert.deepEqual(e(["barcelona-small-groups-3-day"],4).total,1996);
  assert.deepEqual(e(["barcelona-small-groups-4-day"],1).total,579);
  assert.deepEqual(e(["barcelona-small-groups-4-day","barcelona-gaudi"],2),{host:120,transport:0,packages:1158,total:1278,custom:false});
  assert.equal(e(["barcelona-3-day-itinerary"],8).custom,true);
});
