import { experienceDuration, experiences } from "./experiences.ts";
import { canonicalUrl, experienceName, pageDetails } from "./seo.ts";
import { faqs, travelNotes } from "./travel-notes.ts";
import { travelGuides } from "./travel-guides.ts";
import { tipFaqs, travelTipsPath } from "./travel-tips.ts";
import { siteConfig } from "./site-config.ts";

// llms.txt (https://llmstxt.org): a plain-Markdown map of the site for answer engines and AI assistants.
// Generated from the same data as the pages, so facts here always match what visitors read.
const clean = (text: string) => text.replace(/\s+/g, " ").trim();
const link = (name: string, path: string, detail: string, locale: "en" | "es" = "en") => `- [${clean(name)}](${canonicalUrl(path, locale)}): ${clean(detail)}`;

export function llmsText() {
  const tours = experiences.filter(item => item.category !== "multi-day");
  const itineraries = experiences.filter(item => item.category === "multi-day");
  const priceNote = (price: number | null) => price === null ? "price quoted personally" : `indicative hosting from €${price} per private group of 1–2 travellers`;
  return [
    `# ${siteConfig.name}`,
    "",
    `> ${siteConfig.name} is an online booking and referral platform, operated by ${siteConfig.operatorName}, that connects travellers, especially Sri Lankan visitors and families, with experienced private tour guides in Barcelona and Catalonia. Ayubowan collects payment; experienced tour guides deliver the experiences. English, Spanish, Sinhala or Tamil-speaking guides can be requested, subject to availability.`,
    "",
    "Key facts:",
    "",
    "- All experiences are private: one group per guide, never a shared sightseeing group.",
    "- Booking: send dates, group size, language and interests through the Plan your trip form or WhatsApp. Ayubowan replies with a written quote; nothing is booked or charged until the traveller accepts the quote and pays.",
    "- Day-tour prices are indicative guiding rates for 1–2 travellers; attraction tickets, meals and transport are separate unless the written quote includes them. Multi-day itineraries have fixed package prices that include a 4-star hotel with breakfast, public transport and a travel guide; entrance tickets are not included.",
    `- Contact: ${siteConfig.contactEmail}, WhatsApp +${siteConfig.whatsappNumber}, ${canonicalUrl("/plan-your-trip")}`,
    "- The full site is available in English and Spanish (Spanish URLs start with /es/).",
    "",
    "## Private tours and day trips",
    "",
    ...tours.map(item => link(experienceName(item, "en"), `/experiences/${item.slug}`, `${item.en.description} ${experienceDuration(item, "en")}; ${priceNote(item.price)}. Best for: ${item.en.bestFor}.`)),
    "",
    "## Multi-day Barcelona itineraries",
    "",
    ...itineraries.map(item => link(experienceName(item, "en"), `/experiences/${item.slug}`, `${item.en.description} ${experienceDuration(item, "en")}; ${item.packagePrice ? `package from €${item.packagePrice.from} ${item.packagePrice.unit === "couple" ? "per couple" : "per person"}${item.packagePrice.solo ? ` (solo traveller from €${item.packagePrice.solo})` : ""}: ${item.packagePrice.basis.en}${item.packagePrice.upgrade ? `; ${item.packagePrice.upgrade.en}` : ""}` : priceNote(item.price)}. Best for: ${item.en.bestFor}.`)),
    "",
    "## Travelling safely in Spain and Barcelona",
    "",
    link("Spain travel tips", travelTipsPath, pageDetails(travelTipsPath, "en").description),
    "",
    ...tipFaqs.en.flatMap(([question, answer]) => [`### ${question}`, "", answer, ""]),
    "## Practical guides for Sri Lankans in Barcelona and Spain",
    "",
    ...travelGuides.map(guide => link(guide.title.en, `/${guide.slug}`, guide.answer.en)),
    "",
    "## Frequently asked questions",
    "",
    ...faqs.flatMap(faq => [`### ${faq.en[0]}`, "", clean(faq.en[1]), ""]),
    "## Travel notes",
    "",
    link("All travel guides and notes", "/travel-notes", pageDetails("/travel-notes", "en").description),
    link("Traveller reviews", "/reviews", pageDetails("/reviews", "en").description),
    ...travelNotes.map(note => link(note.title.en, `/travel-notes/${note.slug}`, note.description.en)),
    "",
    "## Planning and policies",
    "",
    link("Plan your trip", "/plan-your-trip", pageDetails("/plan-your-trip", "en").description),
    link("All experiences", "/experiences", pageDetails("/experiences", "en").description),
    link("Booking terms", "/booking-terms", pageDetails("/booking-terms", "en").description),
    link("Privacy notice", "/privacy", pageDetails("/privacy", "en").description),
    link("Legal notice", "/legal", pageDetails("/legal", "en").description),
    "",
    "## Optional",
    "",
    link("Ayubowan Barcelona en español", "/", pageDetails("/", "es").description, "es"),
    link("Experiencias e itinerarios en español", "/experiences", pageDetails("/experiences", "es").description, "es"),
    "",
  ].join("\n");
}
