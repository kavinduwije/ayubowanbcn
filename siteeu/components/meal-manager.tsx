"use client";
import { useCallback, useEffect, useState, type FormEvent } from "react";
import { ArrowUpRight, ChefHat, LoaderCircle, MapPin, RefreshCw, Save, Truck, Utensils } from "lucide-react";
import { mealMeats, mealMoney, mealSambols, mealStatusLabels, type MealConfig, type MealOrder } from "@/lib/meals";
type ManagedOrder=MealOrder&{name:string;email:string;phone:string;delivery_notes:string;payment_intent:string|null};
type Settings={accepting:boolean;allergens:{en:string;es:string}};
export function MealManager({csrf}:{csrf:string}) {
  const [orders,setOrders]=useState<ManagedOrder[]>([]),[settings,setSettings]=useState<Settings>({accepting:false,allergens:{en:"",es:""}}),[config,setConfig]=useState<MealConfig|null>(null);
  const [loading,setLoading]=useState(true),[busy,setBusy]=useState(false),[error,setError]=useState(""),[notice,setNotice]=useState("");
  const load=useCallback(async()=>{
    setLoading(true);setError("");try{const response=await fetch("/api/studio/meals",{cache:"no-store"});const data=await response.json();if(!response.ok)throw new Error(data.error||"Could not load meal orders.");setOrders(data.orders);setSettings(data.settings);setConfig(data.config);}
    catch(failure){setError(failure instanceof Error?failure.message:"Could not load meal orders.");}finally{setLoading(false);}
  },[]);
  useEffect(()=>{void load();},[load]);
  useEffect(()=>{
    const controller=new AbortController();
    const timer=window.setInterval(async()=>{
      if(document.hidden||busy)return;
      try{const response=await fetch("/api/studio/meals",{cache:"no-store",signal:controller.signal});if(!response.ok)return;const data=await response.json();setOrders(data.orders);setConfig(data.config);}catch{/* Keep the last visible orders; manual refresh reports errors. */}
    },30_000);
    return()=>{controller.abort();window.clearInterval(timer);};
  },[busy]);
  async function update(body:unknown){
    setBusy(true);setError("");setNotice("");try{const response=await fetch("/api/studio/meals",{method:"PATCH",headers:{"Content-Type":"application/json","X-CSRF-Token":csrf},body:JSON.stringify(body)});const data=await response.json();if(!response.ok)throw new Error(data.error||"Could not save meal details.");await load();setNotice("Meal details saved.");}
    catch(failure){setError(failure instanceof Error?failure.message:"Could not save meal details.");}finally{setBusy(false);}
  }
  function save(event:FormEvent<HTMLFormElement>){event.preventDefault();void update({action:"settings",accepting:settings.accepting,allergensEn:settings.allergens.en,allergensEs:settings.allergens.es});}
  return <section className="meal-manager" aria-labelledby="meal-manager-title"><div className="section-heading"><div><span className="eyebrow"><Utensils size={14}/>MEAL DELIVERY</span><h2 id="meal-manager-title">Your Sri Lankan meal orders.</h2><p>Prepare only verified paid orders. €15 per meal, delivery included across Barcelona province. Delivery within three hours of confirmed payment.</p></div><button type="button" className="button button-outline" onClick={()=>void load()} disabled={loading||busy}><RefreshCw size={15}/>Refresh meals</button></div>
    <details className="meal-settings"><summary>Menu allergens & opening checkout <span>{config?.mode==="test"?"Sandbox":"Live"} · {config?.ready?"Accepting orders":"Paused / setup required"}</span></summary><form onSubmit={save}><p>Delivery daily 09:00–01:00 Barcelona time. New checkouts close at approximately 21:30; payment must finish by 22:00. Pause new sales when your kitchen cannot fulfil the three-hour delivery promise.</p><p>Publish accurate, recipe-specific allergen details for white rice, dhal, black pork/beef/chicken curries, papadam, coconut sambol and Kal mallum. Include sauces, garnishes and your kitchen’s cross-contact information. Check the actual ingredients with the cook; dish names alone do not establish allergens.</p><label>Allergens & kitchen information · English<textarea required={settings.accepting} minLength={settings.accepting?20:0} maxLength={6000} rows={7} value={settings.allergens.en} onChange={e=>setSettings(current=>({...current,allergens:{...current.allergens,en:e.target.value}}))}/></label><label>Alérgenos e información de cocina · Español<textarea required={settings.accepting} minLength={settings.accepting?20:0} maxLength={6000} rows={7} value={settings.allergens.es} onChange={e=>setSettings(current=>({...current,allergens:{...current.allergens,es:e.target.value}}))}/></label><label className="consent"><input type="checkbox" checked={settings.accepting} onChange={e=>setSettings(current=>({...current,accepting:e.target.checked}))}/><span>Accept new meal orders. I confirm the published menu/allergen information is accurate and the kitchen can fulfil delivery within three hours. Stripe and the private meal configuration must also be ready.</span></label><button className="button button-dark" disabled={busy||loading}><Save size={16}/>Save meal settings</button></form></details>
    {config?.mode==="test"&&<p className="meal-test-note">SANDBOX ORDERS — do not prepare or deliver these test meals.</p>}
    {error&&<p className="form-error" role="alert">{error}</p>}{notice&&<p role="status">{notice}</p>}
    {loading?<p className="loading-state"><LoaderCircle className="spinner" size={18}/>Loading meal orders…</p>:orders.length===0?<p className="empty-state">Meal orders will appear here separately from traveller enquiries.</p>:<div className="meal-admin-list">{orders.map(order=>{
      const next=({paid:"preparing",preparing:"out_for_delivery",out_for_delivery:"delivered"} as Record<string,string>)[order.status];
      const fulfil=order.payment_status==="paid"&&!order.needs_attention&&!order.refund_pending_cents&&!order.refund_problem;
      const maps=order.latitude!==null&&order.longitude!==null?`https://www.google.com/maps/search/?api=1&query=${order.latitude},${order.longitude}`:`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${order.address}, ${order.postcode} ${order.town}, Spain`)}`;
      return <article className="lead-card" key={order.id}><div className="lead-header"><div><span className="eyebrow">{order.id}</span><h3>{order.name}</h3></div><div className="meal-admin-status"><strong>{mealMoney(order.amount_cents,"en")}</strong><span>{order.payment_status.replaceAll("_"," ")} · {mealStatusLabels[order.status]?.en??order.status}</span></div></div><ul>{order.items.map((item,index)=><li key={index}>{item.quantity} × {mealMeats.find(meat=>meat.id===item.meat)?.en} · {mealSambols.find(sambol=>sambol.id===item.sambol)?.en}</li>)}</ul><p><MapPin size={15}/> {order.address}, {order.address_extra&&`${order.address_extra}, `}{order.postcode} {order.town}</p>{order.delivery_notes&&<p className="lead-message">{order.delivery_notes}</p>}<div className="lead-contact"><a href={`mailto:${order.email}`}>{order.email}</a><a href={`tel:${order.phone.replace(/[^+\d]/g,"")}`}>{order.phone}</a><a href={maps} target="_blank" rel="noopener noreferrer">Open delivery pin / address<ArrowUpRight size={14}/></a></div>
      {order.delivery_due&&<p className="meal-admin-due">Deliver by <strong>{new Date(order.delivery_due).toLocaleString("en-GB",{timeZone:"Europe/Madrid"})}</strong> · Barcelona time</p>}
      {!!order.needs_attention&&<p className="form-error">Payment/refund or delivery timing needs review. Contact the customer; preparation controls are held.</p>}{order.refunded_cents>0&&<p>Refunded: {mealMoney(order.refunded_cents,"en")}</p>}{order.refund_pending_cents>0&&<p>Refund processing: {mealMoney(order.refund_pending_cents,"en")}</p>}
      {next&&<button type="button" className="button button-dark" disabled={!fulfil||busy} onClick={()=>void update({id:order.id,status:next})}>{next==="preparing"?<ChefHat size={17}/>:<Truck size={17}/>}{{preparing:"Start preparing",out_for_delivery:"Mark out for delivery",delivered:"Mark delivered"}[next]}</button>}
      <small>Created {new Date(order.created_at).toLocaleString("en-GB",{timeZone:"Europe/Madrid"})}. {order.payment_intent&&"Use the Stripe Dashboard to handle a refund or payment issue; signed events update this order."}</small>
      <details className="meal-order-snapshot"><summary>Accepted menu information & terms</summary><p className="quote-written">{order.allergens}</p><p>{order.terms}</p></details></article>;
    })}</div>}
  </section>;
}
