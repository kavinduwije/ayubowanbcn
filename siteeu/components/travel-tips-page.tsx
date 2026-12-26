import { ArrowUpRight, Check, Phone, Plus, Smartphone } from "lucide-react";
import { PageShell } from "./site-pages";
import { beachFlags, tipChecklist, tipFaqs, tipHours, tipPhrases, tipRecovery, tipSources, tipTricks, travelTipsReviewedAt } from "@/lib/travel-tips";
import { localPath, textFor, type Locale } from "@/lib/site-config";
import { halfSizes, srcSet } from "@/lib/images";

export function TravelTipsPage({ locale }: { locale: Locale }) {
  const t = (en: string, es: string) => textFor(locale, en, es);
  const reviewed = new Intl.DateTimeFormat(locale === "es" ? "es-ES" : "en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${travelTipsReviewedAt}T00:00:00Z`));
  const phrases = tipPhrases[locale];
  return <PageShell locale={locale}><div className="tips-page">
    <nav className="container breadcrumbs" aria-label={t("Breadcrumb", "Ruta de navegación")}><a href={localPath("/", locale)}>{t("Home", "Inicio")}</a><span aria-hidden="true">/</span><span>{t("Spain Travel Tips", "Consejos de viaje")}</span></nav>
    <header className="container tips-intro">
      <div>
        <h1>{t("One day in Spain,", "Un día en España,")}<br/><em>{t("safely home by night.", "y de vuelta sin sustos.")}</em></h1>
        <p>{t("Spain is one of the safest countries you can visit, and petty theft in busy places is the main thing to watch for. These travel tips follow a day in Barcelona, or any Spanish city, hour by hour, from the airport to your front door.", "España es uno de los países más seguros que puedes visitar, y los hurtos en lugares concurridos son la principal precaución. Estos consejos de viaje siguen un día en Barcelona, o en cualquier ciudad española, hora a hora, del aeropuerto a tu puerta.")}</p>
      </div>
      <aside className="tips-sos" aria-labelledby="tips-sos-title">
        <h2 id="tips-sos-title">{t("Save this first", "Guarda esto primero")}</h2>
        <a className="tips-sos-number" href="tel:112"><Phone size={26} aria-hidden="true"/>112</a>
        <p>{t("Police, ambulance and fire. Free, anywhere in Spain, with interpreters by phone.", "Policía, ambulancia y bomberos. Gratis, en toda España y con intérpretes por teléfono.")}</p>
        <a className="tips-sos-app" href="https://alertcops.ses.mir.es/publico/alertcops/en" target="_blank" rel="noopener noreferrer"><Smartphone size={18} aria-hidden="true"/><span>{t("Get AlertCops, the free police app that translates your chat", "Descarga AlertCops, la app gratuita de la policía que traduce tu chat")}</span><ArrowUpRight size={16} aria-hidden="true"/></a>
      </aside>
    </header>

    <section className="tips-day" aria-label={t("Travel tips by hour", "Consejos hora a hora")}>
      <ol className="container tips-hours">{tipHours.map(hour => <li key={hour.time} className={hour.image ? "tips-hour has-image" : "tips-hour"}>
        <div className="tips-clock"><time>{hour.time}</time><span>{hour.place[locale]}</span></div>
        <div className="tips-hour-body">
          <h2>{hour.title[locale]}</h2>
          <p>{hour.story[locale]}</p>
          <ul>{hour.tips.map(tip => <li key={tip.en}><Check size={17} aria-hidden="true"/><span>{tip[locale]}</span></li>)}</ul>
          {hour.link && <a className="text-link" href={localPath(hour.link.path, locale)}>{hour.link.label[locale]}<ArrowUpRight size={16} aria-hidden="true"/></a>}
          {hour.time === "17:00" && <dl className="tips-flags">{beachFlags.map(flag => <div key={flag.tone}><dt><span className={`tips-flag tips-flag-${flag.tone}`} aria-hidden="true"/>{flag.name[locale]}</dt><dd>{flag.meaning[locale]}</dd></div>)}</dl>}
        </div>
        {hour.image && <figure><img src={hour.image.src} srcSet={srcSet(hour.image.src)} sizes={halfSizes} alt={hour.image.alt[locale]} width="1400" height="900" loading="lazy"/><figcaption>{t("Photo:", "Foto:")} <a href={hour.image.credit.url} target="_blank" rel="noopener noreferrer">{hour.image.credit.name}</a></figcaption></figure>}
      </li>)}</ol>
    </section>

    <section className="container section tips-tricks" aria-labelledby="tips-tricks-title">
      <div className="tips-heading"><h2 id="tips-tricks-title">{t("Spot the trick: four common tourist scams.", "Reconoce el truco: cuatro estafas a turistas.")}</h2><p>{t("Most thefts begin with a small distraction. Know these four and you will see them coming. Open each one for your move.", "Casi todos los hurtos empiezan con una distracción. Si conoces estas cuatro, las verás venir. Abre cada una para saber qué hacer.")}</p></div>
      <div className="tips-trick-list">{tipTricks.map(trick => <details key={trick.name.en}><summary><span><strong>{trick.name[locale]}</strong><span>{trick.scene[locale]}</span></span><Plus size={20} aria-hidden="true"/></summary><p><b>{t("Your move:", "Qué hacer:")}</b> {trick.move[locale]}</p></details>)}</div>
    </section>

    <section className="tips-pocket"><div className="container section tips-pocket-grid">
      <div><h2>{t("Before you step out", "Antes de salir")}</h2><p>{t("Tick these off at the door.", "Repásalo en la puerta.")}</p><div className="tips-checklist">{tipChecklist.map(item => <label key={item.en}><input type="checkbox"/><span>{item[locale]}</span></label>)}</div></div>
      <div><h2>{t("Words for your pocket", "Palabras de bolsillo")}</h2><p>{phrases.intro}</p><dl className="tips-phrases">{phrases.items.map(item => <div key={item.say}><dt lang={locale === "es" ? "ca" : "es"}>{item.say}</dt><dd>{item.means}{item.sound && <span>{item.sound}</span>}</dd></div>)}</dl></div>
    </div></section>

    <section className="container section tips-recovery" aria-labelledby="tips-recovery-title">
      <div className="tips-heading"><h2 id="tips-recovery-title">{t("If you are robbed or lose your passport", "Si te roban o pierdes el pasaporte")}</h2><p>{t("Take a breath. Then do these four things in order.", "Respira. Después, sigue estos cuatro pasos en orden.")}</p></div>
      <ol>{tipRecovery.map(step => <li key={step.title.en}><h3>{step.title[locale]}</h3><p>{step.text[locale]}</p>{step.link && <a className="text-link" href={localPath(step.link.path, locale)}>{step.link.label[locale]}<ArrowUpRight size={16} aria-hidden="true"/></a>}</li>)}</ol>
    </section>

    <section className="container section tips-questions" id="questions">
      <h2>{t("Is Spain safe? Quick answers", "¿Es segura España? Respuestas rápidas")}</h2>
      <div className="faq-list">{tipFaqs[locale].map(([question, answer]) => <details key={question}><summary>{question}<Plus size={19} aria-hidden="true"/></summary><p>{answer}</p></details>)}</div>
      <div className="tips-sources"><p>{t("Reviewed", "Revisado el")} <time dateTime={travelTipsReviewedAt}>{reviewed}</time>. {t("Rules and services can change, so check the official pages:", "Las normas y los servicios pueden cambiar; consulta las fuentes:")}</p><ul>{tipSources.map(source => <li key={source.url}><a href={source.url} target="_blank" rel="noopener noreferrer">{source.name}</a></li>)}</ul></div>
    </section>
  </div></PageShell>;
}
