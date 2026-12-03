export const quoteTextFields = [
  { name: "title", label: "Booking title", min: 5, max: 160 },
  { name: "providerName", label: "Experienced tour guide’s name", min: 2, max: 160 },
  { name: "providerContact", label: "Provider’s business contact", min: 5, max: 254 },
  { name: "itinerary", label: "Agreed itinerary, inclusions & price breakdown", min: 20, max: 6000 },
  { name: "terms", label: "Booking, cancellation & refund terms", min: 30, max: 6000 },
] as const;

export function validateQuoteText(values: Record<string, unknown>) {
  for (const field of quoteTextFields) {
    const value = values[field.name];
    const length = typeof value === "string" ? Array.from(value.trim()).length : 0;
    if (typeof value !== "string" || length < field.min || length > field.max) {
      return { field: field.name, message: `${field.label} must contain ${field.min}–${field.max.toLocaleString("en-GB")} characters after trimming surrounding spaces (currently ${length}).` };
    }
  }
  return null;
}
