import { z } from "zod";
import { experiences } from "./experiences.ts";

export const GUIDE_LANGUAGES = ["English", "Sinhala", "Tamil", "Spanish"] as const;
export const VEHICLES = ["walking", "sedan", "van"] as const;
const futureDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/).refine((value) => {
  const date = new Date(`${value}T12:00:00Z`);
  const today = new Date();
  const todayString = `${today.getUTCFullYear()}-${String(today.getUTCMonth() + 1).padStart(2, "0")}-${String(today.getUTCDate()).padStart(2, "0")}`;
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value && value >= todayString;
}, "Choose a valid future travel date");
/** Mirrors php/core.php normaliseInquiry: the planner and the quick enquiry form share one endpoint. */
export const inquirySchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.union([z.literal(""), z.string().trim().email().max(254)]).default(""),
  phone: z.string().trim().max(32).regex(/^[+\d\s()\-]*$/)
    .refine((value) => value === "" || (value.replace(/\D/g, "").length >= 7 && value.replace(/\D/g, "").length <= 15)).optional().default(""),
  date: z.union([z.literal(""), futureDate]),
  dateTo: z.union([z.literal(""), futureDate]).default(""),
  flexible: z.boolean().default(false),
  source: z.string().max(30).regex(/^[a-z_]*$/).default(""),
  guests: z.number().int().min(1).max(20),
  language: z.enum(GUIDE_LANGUAGES),
  vehicle: z.enum(VEHICLES),
  experiences: z.array(z.string().refine((slug) => experiences.some((experience) => experience.slug === slug)))
    .max(experiences.length).refine((values) => new Set(values).size === values.length),
  message: z.string().trim().max(2500).default(""),
  consent: z.literal(true),
  locale: z.enum(["en", "es"]),
  website: z.string().max(200).default(""),
  requestId: z.string().uuid(),
}).strict().superRefine((value, context) => {
  if (!value.email && !value.phone) context.addIssue({ code: "custom", path: ["email"], message: "Add an email or a WhatsApp number" });
  if (!value.date && !value.flexible) context.addIssue({ code: "custom", path: ["date"], message: "Choose a date or mark dates as flexible" });
  if (value.dateTo && (!value.date || value.dateTo < value.date)) context.addIssue({ code: "custom", path: ["dateTo"], message: "The end date must follow the start date" });
  if (!value.experiences.length && !value.source) context.addIssue({ code: "custom", path: ["experiences"], message: "Choose at least one experience" });
  if (value.vehicle === "sedan" && value.guests > 3) {
    context.addIssue({ code: "custom", path: ["vehicle"], message: "Choose a van for more than three guests" });
  }
  if (value.vehicle === "van" && value.guests > 7) {
    context.addIssue({ code: "custom", path: ["vehicle"], message: "Groups over seven need a custom transport quote" });
  }
});

export type Inquiry = z.infer<typeof inquirySchema>;
export type Plan = Pick<Inquiry, "experiences" | "guests" | "vehicle">;
/** Fixed multi-day package price for the whole party: per person (solo rate for one traveller) or per couple/room of two. */
export function packageTotal(pkg: { from: number; unit: "person" | "couple"; solo?: number }, guests: number) {
  if (pkg.unit === "couple") return pkg.from * Math.ceil(guests / 2);
  return guests === 1 && pkg.solo ? pkg.solo : pkg.from * guests;
}
export function estimatePlan(plan: Plan): { host: number | null; transport: number | null; packages: number | null; total: number | null; custom: boolean } {
  const selected = experiences.filter((item) => plan.experiences.includes(item.slug));
  if (selected.some((item) => item.price === null && !item.packagePrice)) {
    return { host: null, transport: null, packages: null, total: null, custom: true };
  }
  const guided = selected.filter((item) => !item.packagePrice);
  const packages = selected.reduce((total, item) => total + (item.packagePrice ? packageTotal(item.packagePrice, plan.guests) : 0), 0);
  const multiplier = plan.guests <= 2 ? 1 : plan.guests <= 4 ? 1.4 : 1.8;
  const host = Math.round(guided.reduce((total, item) => total + (item.price ?? 0), 0) * multiplier);
  const transport = plan.vehicle === "walking" ? 0 : guided.reduce((total, item) => {
    const dayTrip = item.category === "day-trip";
    return total + (plan.vehicle === "van" ? (dayTrip ? 220 : 100) : (dayTrip ? 140 : 60));
  }, 0);
  return { host, transport, packages, total: host + transport + packages, custom: plan.guests > 7 };
}
