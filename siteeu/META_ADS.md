# Meta Pixel and Barcelona City Tour · 19 October 2026

This release is prepared locally for manual deployment. No ads, audiences or campaigns have been created, and no live website files have been uploaded.

## Pixel configuration

Public Pixel ID: **1415083738354658**, in `lib/site-config.ts`. The consent-controlled loader in `lib/meta-pixel.ts` implements Meta's base queue and loads `https://connect.facebook.net/en_US/fbevents.js` once. It initialises this Pixel and sends PageView on public pages after advertising consent. No secret, access token or additional environment variable is required for the browser Pixel.

The old Google Analytics preference does **not** grant Meta permission. Cookie settings now offers independent Analytics and Meta advertising choices in English and Spanish. Accept enables both, Reject declines both, and Save my choices permits the checked categories. Both choices default to off. Withdrawing consent revokes the appropriate vendor, deletes accessible cookies and pending advertising conversions, then reloads if a library was running. No unconditional `<noscript>` tracker is installed: that would contact Meta before a choice.

Our code disables Meta automatic event configuration before initialisation. **Also switch off Automatic advanced matching and Track events automatically without code in this Pixel's Events Manager settings.** We intentionally send explicit events rather than exposing entered enquiry/delivery fields to automatic capture. Do not add a second copy of the base code through a theme, tag manager or hosting plugin.

| Meta event | Actual trigger | Event data |
| --- | --- | --- |
| PageView | Public page viewed after advertising consent; once per pathname | Meta's normal public URL/browser/advertising context |
| ViewContent | Experience detail page viewed; or meal form explicitly opened | Experience slug/category; meal menu value €15 when opened |
| Contact | A WhatsApp, email or phone link is clicked | Contact method only; this does not prove a message or call happened |
| Lead | Travel enquiry successfully saved by `/api/inquiries` | Experience category and random request event ID; no personal fields or enquiry reference |
| InitiateCheckout | A valid **live** meal Stripe Checkout has been created and the browser is about to open it | EUR total, meal quantity/category, random request event ID |
| Purchase | A recent **live**, server-verified paid quote/order was loaded privately, then the customer returned to a public page in the same tab within 24 hours | Actual paid EUR total, category and one-way event ID |

Private quote, meal status, API and Studio pages never load Meta; their PHP Content Security Policy also excludes Meta. Purchase is consequently **delayed until public-page return**, rather than fired on the private receipt. If the customer leaves after payment, changes browser tab, blocks tracking or rejects marketing, it will not be measured. Do not assume this browser-only integration measures all Stripe revenue. Reopening a receipt in another tab can produce another browser event; use Stripe as the payment source of truth. No server-side Conversions API integration is configured; that would require a separate authorised token and server consent/attribution design.

Refunded, disputed, unpaid, held, stale and sandbox receipts are ineligible for a new Purchase. Refresh/polling and repeat public navigation in the same tab do not duplicate a recorded conversion. A later refund does not retract a previously sent Meta Purchase; reconcile refunds in Stripe.

Only minimal purchase totals/category, time and a one-way event ID are kept temporarily in session storage. Neither private URL tokens nor booking references are sent. Before loading Meta, public URLs are cleaned of unknown query parameters, trip dates and fragments. A valid `fbclid` and recognised planner experience/guest defaults can remain for attribution/navigation. The planner reads its defaults first, so the selected travel date remains in the form even when removed from the address bar. GA advertising storage, Google Signals and GA ad personalisation remain disabled independently of Meta permission.

## Check after manual deployment

1. Back up the current public files and preserve the entire existing private directory. Upload/extract the new complete dated ZIP in `/domains/ayubowanbarcelona.es/`, so it replaces `public_html/`. See `DEPLOYMENT.md` and `MEAL_DELIVERY.md` for the existing private meal/Stripe setup.
2. Open a fresh browser profile/incognito window with extensions disabled. Before a cookie choice, DevTools Network should show no `connect.facebook.net` or `facebook.com/tr` requests.
3. In Meta Events Manager, choose the dataset/Pixel **1415083738354658**, open **Test Events**, and open your public website using its test-website flow. Meta's UI labels can vary. Use the test session rather than generating ordinary production conversions for checks.
4. Accept Meta advertising (either Accept, or tick only Meta and Save my choices). Confirm one PageView and, on `/experiences/barcelona-city-tour/`, one ViewContent for this Pixel. If testing only Meta, Google Analytics must not load.
5. Click a WhatsApp link: expect Contact, not Lead or Purchase. Send a clearly labelled real test enquiry once: expect Lead only after the saved-enquiry confirmation. This creates an enquiry for the team to identify as a test; do not submit invented customer contacts. A rejected or failed enquiry must not count.
6. Use Cookie settings to reject advertising. After the page reload, Meta must stop; repeat in Spanish and on a phone. Confirm users with an old Analytics acceptance still see the new Meta choice.
7. Test Stripe in its sandbox separately. Sandbox checkout/purchases deliberately do **not** send production Meta conversions. To verify a live Purchase event, observe the next genuine paid booking/order with the customer's permission and public return; do not create a live charge merely to activate the Pixel. Compare actual payments in Stripe.
8. Use Meta Pixel Helper if desired to confirm the Pixel ID and avoid duplicate installations. In Events Manager review Test Events/Diagnostics, then normal activity after deployment and consenting visits. A local build alone cannot activate production status. Ad blockers and refused consent reduce observable activity.
9. Before spending, select this dataset and the event appropriate to your campaign. **Lead** fits travel-enquiry campaigns. A WhatsApp click is **Contact**, not a completed booking. Use Ads Manager's actual event availability; Purchase measurement currently has the public-return limitation above. Confirm your landing page, official ticket exclusions, offer and creative match the ad.

Validation: production build/TypeScript and secret-excluding package scan passed; 37 unit tests (including nine Pixel groups), 13 PHP/five HTTP payment groups, eight PHP/six HTTP meal groups, and the SEO export audit across 66 public URLs passed. Desktop 1440px and EN/ES mobile 390px browser checks covered default-off/granular/withdrawn and legacy consent, autoplay/dots/drag, ticket/route links, no overflow, successful-versus-failed enquiry events, and an isolated mocked verified receipt/public return. The actual Meta library and public Pixel configuration also generated the expected PageView/ViewContent requests in a normal-browser production-origin simulation served from localhost; all Meta event requests were intercepted before transmission. Meta's bot filter suppresses headless automation, so use a normal browser for your own Test Events check. No production customer enquiry, live charge, ad campaign or production deployment was created.

Primary references: [Meta Pixel setup](https://developers.facebook.com/docs/meta-pixel/get-started/), [standard events](https://developers.facebook.com/docs/meta-pixel/reference/), [consent API](https://developers.facebook.com/docs/meta-pixel/implementation/gdpr/), [Meta privacy](https://www.facebook.com/privacy/policy/). Meta documentation returned rate limits/login restrictions during this implementation; validate account-side settings in your signed-in Events Manager. No account-side status has been claimed or changed.

## Barcelona City Tour experience

EN: `/experiences/barcelona-city-tour/`; ES: `/es/experiences/barcelona-city-tour/`.

Includes an auto-advancing/swipeable three-image gallery, a five-stage sample itinerary, private guide estimate, shared-bus disclosure, inclusions/exclusions, dated official ticket cards, route/map/timetable links, public transport alternatives and a WhatsApp private-transfer quote CTA. The guide estimate follows the existing four-hour Gaudí guide estimate: **€120 per private group of 1–2**, provisional and confirmed in writing. This is not a resale price for the bus ticket and does not establish an operator partnership.

Official adult starting fares checked 19 October: **€29.70 / 24 hours**, **€39.60 / 48 hours** online; standard fares **€33 / €44**. Discounts, availability and ticket terms can change; travellers book the separate tickets with the official operator. The two routes are alternatives within the four-hour guiding plan, not a promise to see every stop. Sinhala/Tamil are not advertised as onboard audio languages. Sources: [official tickets](https://barcelona.city-tour.com/en/tickets), [standard fares](https://barcelona.city-tour.com/en/rates), [map/timetable](https://barcelona.city-tour.com/en/map-schedule), [Green Route](https://barcelona.city-tour.com/en/routes/east-route-green), [Orange Route](https://barcelona.city-tour.com/en/routes/orange-route).
