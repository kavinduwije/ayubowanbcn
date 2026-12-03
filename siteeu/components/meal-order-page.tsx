"use client";
import { useEffect, useState } from "react";
import { ArrowLeft, ArrowUpRight, Check, CreditCard, LoaderCircle, MapPin, MessageCircle, RefreshCw, Truck, Utensils } from "lucide-react";
import { Brand } from "./brand";
import { localPath, siteConfig, textFor, whatsappUrl, type Locale } from "@/lib/site-config";
import { mealMeats, mealMoney, mealSambols, mealStatusLabels, type MealOrder } from "@/lib/meals";
import { rememberMetaPurchase } from "@/lib/meta-pixel";

export function MealOrderPage({locale}:{locale:Locale}) {
  const t=(en:string,es:string)=>textFor(locale,en,es);
  const [token,setToken]=useState(""),[order,setOrder]=useState<MealOrder|null>(null),[error,setError]=useState(""),[busy,setBusy]=useState(false),[mode,setMode]=useState("");
  async function load(value:string,signal?:AbortSignal){
    if(!/^[a-f0-9]{64}$/.test(value)){setError(t("Open your private order link or contact Ayubowan for help.","Abre el enlace privado del pedido o contacta con Ayubowan."));return;}
    try{
      const response=await fetch("/api/meals/order",{method:"POST",headers:{"Content-Type":"application/json"},cache:"no-store",body:JSON.stringify({token:value}),signal});
      const data=await response.json();if(!response.ok)throw new Error(data.error||t("Could not load your meal order.","No pudimos consultar el pedido."));
      setOrder(data.order);setMode(data.mode);setError("");
      void rememberMetaPurchase({id:data.order.id,amountCents:data.order.amount_cents,paidAt:data.order.paid_at,status:data.order.payment_status,mode:data.mode,category:"meal",held:data.order.needs_attention>0||data.order.refund_pending_cents>0||data.order.refund_problem>0});
    }catch(failure){if(!signal?.aborted)setError(failure instanceof Error?failure.message:t("Please try again.","Vuelve a intentarlo."));}
  }
  useEffect(()=>{
    const value=window.location.hash.slice(1);setToken(value);const controller=new AbortController();void load(value,controller.signal);
    const interval=window.setInterval(()=>{if(!document.hidden)void load(value,controller.signal);},60_000);
    return()=>{controller.abort();window.clearInterval(interval);};
  },[locale]);
  async function resume(){
    setBusy(true);setError("");try{
      const response=await fetch("/api/meals/order",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({token,resume:true})});
      const data=await response.json();if(!response.ok)throw new Error(data.error||"Checkout unavailable");
      if(data.paid){await load(token);return;}const url=new URL(data.url);if(url.protocol!=="https:"||url.hostname!=="checkout.stripe.com")throw new Error("Invalid checkout destination");window.location.assign(url.href);
    }catch(failure){setError(failure instanceof Error?failure.message:t("Please try again.","Vuelve a intentarlo."));}finally{setBusy(false);}
  }
  const paid=order?.payment_status==="paid";
  const problem=order&&(order.needs_attention>0||["refunded","partially_refunded","disputed"].includes(order.payment_status)||order.refund_pending_cents>0);
  const help=whatsappUrl(t(`Hello Ayubowan, I have a question about meal order ${order?.id??""}.`,`Hola Ayubowan, tengo una pregunta sobre el pedido ${order?.id??""}.`));
  const time=(value:string)=>new Intl.DateTimeFormat(locale==="es"?"es-ES":"en-GB",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit",timeZone:"Europe/Madrid"}).format(new Date(value));
  return <main className="payment-page meal-order-page"><header className="studio-header"><a href={localPath("/",locale)} aria-label="Ayubowan Barcelona"><Brand/></a><a href={`${locale==="en"?"/es/meal-order/":"/meal-order/"}#${token}`}>{locale==="en"?"Español":"English"}</a></header>
    <div className="payment-intro"><span className="eyebrow"><Utensils size={15}/>{t("YOUR SRI LANKAN MEAL","TU COMIDA DE SRI LANKA")}</span><h1>{paid?t("A little taste", "Un pequeño sabor"):t("Your meal,", "Tu comida,")}<br/><em>{paid?(order?.status==="delivered"?t("of home, delivered.","a hogar, entregado."):t("of home is coming.","a hogar está en camino.")):t("all in one place.","todo en un lugar.")}</em></h1><p>{t("Keep this private page to follow your payment, preparation and delivery.","Conserva esta página privada para consultar el pago, la preparación y la entrega.")}</p></div>
    {mode==="test"&&<p className="meal-test-note">{t("SANDBOX ORDER · No real payment, preparation or delivery.","PEDIDO DE PRUEBA · Sin pago real, preparación ni reparto.")}</p>}
    {order?<div className="payment-grid"><article className="payment-details"><span className="eyebrow">{order.id}</span><h2>{t("Your rice & curry","Tu arroz con curry")}</h2>{order.items.map((item,index)=><div className="meal-confirm-line" key={index}><strong>{item.quantity} × {mealMeats.find(meat=>meat.id===item.meat)?.[locale]}</strong><span>{mealSambols.find(sambol=>sambol.id===item.sambol)?.[locale]}</span><small>{t("With white rice, dhal curry and papadam","Con arroz blanco, curry de dhal y papadam")}</small></div>)}<section><h3><MapPin size={18}/>{t("Your delivery address","Tu dirección de entrega")}</h3><p>{order.address}<br/>{order.address_extra&&<>{order.address_extra}<br/></>}{order.postcode} {order.town}</p>{order.latitude!==null&&order.longitude!==null&&<p className="small-note">{t("Entrance pin saved with your order.","Marcador de la entrada guardado con el pedido.")}</p>}</section><section><h3>{t("Allergen information you accepted","Información de alérgenos aceptada")}</h3><p className="quote-written">{order.allergens}</p></section><section><h3>{t("Your meal & delivery terms","Condiciones de comida y entrega")}</h3><p>{order.terms}</p></section><p className="small-note">{t("Seller:","Vendedor:")} {siteConfig.name} · {siteConfig.operatorName}. <a href={localPath("/legal/",locale)}>{t("Seller details","Datos del vendedor")}</a></p></article>
    <aside className="payment-summary"><span className="eyebrow">{t("YOUR FULL TOTAL","TU TOTAL")}</span><strong className="payment-total">{mealMoney(order.amount_cents,locale)}</strong><p>{t("Delivery and applicable taxes included.","Reparto e impuestos aplicables incluidos.")}</p>
      <div className={`meal-order-status ${problem?"meal-order-attention":""}`} role="status">{problem?<MessageCircle size={25}/>:paid?<Check size={28}/>:<CreditCard size={26}/>}<h2>{problem?t("Let’s check your order.","Revisemos tu pedido."):mealStatusLabels[order.status]?.[locale]??order.status}</h2><p>{problem?t("A payment, refund or delivery detail needs attention. Contact Ayubowan for the latest arrangements.","Un detalle del pago, reembolso o entrega requiere atención. Contacta con Ayubowan."):paid?t("We’ve verified your payment. The team can now prepare and deliver your meal.","Hemos verificado el pago. El equipo ya puede preparar y entregar tu comida."):t("Preparation starts only after Stripe confirms payment. Returning to this page does not itself confirm payment.","La preparación comienza cuando Stripe confirma el pago. Volver a esta página no confirma por sí solo el pago.")}</p></div>
      {paid&&!problem&&<><ol className="meal-progress">{["paid","preparing","out_for_delivery","delivered"].map((stage,index)=>{const current=["paid","preparing","out_for_delivery","delivered"].indexOf(order.status);return <li key={stage} className={index<=current?"done":""}>{index<=current?<Check size={15}/>:<span/>}{mealStatusLabels[stage][locale]}</li>;})}</ol>{order.delivery_due&&<div className="meal-arrival"><Truck size={22}/><div><span>{t("Delivery by","Entrega antes de")}</span><strong>{time(order.delivery_due)}</strong><small>{t("Barcelona time · within 3 hours of payment","Hora de Barcelona · hasta 3 h después del pago")}</small></div></div>}</>}
      {order.refunded_cents>0&&<p>{t("Refunded:","Reembolsado:")} {mealMoney(order.refunded_cents,locale)}</p>}{order.refund_pending_cents>0&&<p>{t("Refund processing:","Reembolso en trámite:")} {mealMoney(order.refund_pending_cents,locale)}</p>}
      {order.status==="awaiting_payment"&&!problem&&<button className="button button-dark" onClick={()=>void resume()} disabled={busy||Date.now()/1000>=order.checkout_expires}><CreditCard size={17}/>{t("Continue secure payment","Continuar al pago seguro")}<ArrowUpRight size={16}/></button>}
      {order.status==="expired"&&<a className="button button-dark" href={`${localPath("/sri-lankan-restaurants-barcelona/",locale)}#sri-lankan-meal`}>{t("Start a new meal order","Iniciar otro pedido")}</a>}
      <div className="payment-help">{help&&<a className="text-link" href={help} target="_blank" rel="noopener noreferrer"><MessageCircle size={17}/>{t("Ask about this meal order","Consultar este pedido")}</a>}<button className="text-link" onClick={()=>void load(token)} disabled={busy}><RefreshCw size={15}/>{t("Refresh order status","Actualizar estado del pedido")}</button></div><p className="small-note">{t("This page checks for updates automatically while open.","Esta página consulta las actualizaciones automáticamente mientras está abierta.")}</p>
    </aside></div>:!error?<p className="loading-state"><LoaderCircle className="spinner" size={20}/>{t("Checking your order and payment…","Consultando tu pedido y pago…")}</p>:null}
    {error&&<p className="form-error" role="alert">{error}</p>}<footer className="payment-footer"><a href={localPath("/sri-lankan-restaurants-barcelona/",locale)}><ArrowLeft size={14}/>{t("Back to the food guide","Volver a la guía gastronómica")}</a><span>{siteConfig.name} · {siteConfig.registrationNumber}</span></footer>
  </main>;
}
