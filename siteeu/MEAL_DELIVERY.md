# Sri Lankan meal delivery — local release, 18 October 2026

The restaurant/food guide now has a **Request a Sri Lankan meal** button in English and Spanish. It opens a meal form on the page. Each meal is **€15**, including delivery throughout **Barcelona province (08xxx postcodes)** and applicable taxes. The menu is white rice, dhal curry, papadam, one curry (black pork, beef or chicken) and coconut sambol or Kal mallum. Customers can add different meal choices/quantities, up to 20 meals per order.

Delivery is daily **09:00–01:00 Europe/Madrid**, within **three hours of confirmed payment**. New Checkouts stop just before **21:30**: Stripe requires at least 30 minutes until expiry, so the code leaves an extra minute for the request. Existing Checkouts expire by **22:00**. No advance-date orders are offered.

This release has **not been deployed**. No live payment was taken. The prepared preview uses only the existing `AYUBCNSTRIPTEST` sandbox key; the production site continues to use its existing private Stripe configuration when you publish.

## Preview locally

```sh
cd /Users/kavinduwijewickrama/ayubowanbcn/siteeu
npm run meals:prepare
npm run build
npm run preview
```

Open http://127.0.0.1:3004/sri-lankan-restaurants-barcelona/ or http://127.0.0.1:3004/es/sri-lankan-restaurants-barcelona/. If port 3004 is already running this project's preview, reuse it. A plain static server and `npm run dev` alone do not run the PHP meal APIs; use this PHP preview for the complete flow.

The preparation command reads `GOOGLE_MAPS_API_KEY` from `siteeu/.env.local`, writes `siteeu/private-deployment/meals.php` for a separate private upload, and prepares **isolated temporary** preview configuration. It never changes the production key, customer database or server. It preserves an existing `private-deployment/meals.php`; edit that file privately if the Maps key changes. These files and `.env` files are excluded from Git and release ZIPs.

Local Studio: http://127.0.0.1:3004/studio/, password **local-meals-preview**. This password applies only to isolated temporary preview data. Ordering starts paused. The local database persists across preview restarts; the preparation command does not reset orders/settings. Use synthetic, clearly labelled allergen text only in sandbox software tests, never on the production menu. Stripe's standard test card is `4242 4242 4242 4242`, a future expiry and any three-digit CVC. Do not prepare or deliver sandbox orders. The local preview verifies payment when the customer returns; it is not configured as a public Stripe webhook destination.

## Google Maps configured and verified

The supplied key initially returned **`ApiTargetBlockedMapError`** because it allowed only Places API. Read-only Cloud checks confirmed its project **tardeo59** already had Maps JavaScript API, Geocoding API and billing enabled. A separate key named **Ayubowan Barcelona delivery website**, resource ID `ayubowan-barcelona-delivery-web`, was created in that same project. Its API targets are only `maps-backend.googleapis.com` and `geocoding-backend.googleapis.com`; its website referrers are only `https://ayubowanbarcelona.es/*`, `http://127.0.0.1:3004/*` and `http://localhost:3004/*`.

The original shared Places key and its restrictions were preserved. The new browser key was saved privately to `siteeu/.env.local`, `private-deployment/meals.php` and the isolated preview configuration. No production website files or Stripe settings were changed. Real Google map rendering, address lookup and manual pin placement passed at English 1440px and Spanish 390px, with no Maps errors. Messages from an unrelated origin could not change the pin. The private configuration upload below is still needed for production.

These Cloud settings are already done for the prepared key. For a replacement key or a future project migration:

1. Open [Google Cloud Console](https://console.cloud.google.com/) and select the project that owns this key.
2. In **APIs & Services → Library**, enable **Maps JavaScript API** and **Geocoding API**. Confirm that the project has the required Maps billing setup.
3. In **APIs & Services → Credentials**, select the key used for this website. Under **API restrictions**, allow Maps JavaScript API and Geocoding API. Preserve services needed by other applications if this is a shared key; a dedicated website key is preferable.
4. Under **Application restrictions**, use **Websites / HTTP referrers** for this browser key. Authorize `https://ayubowanbarcelona.es/*`. For development also allow `http://127.0.0.1:3004/*` (and `http://localhost:3004/*` only if you use it). Do not remove all restrictions. If the current key is a server/IP-restricted key used elsewhere, create a separate website-restricted key and update `GOOGLE_MAPS_API_KEY` privately instead of breaking that application's restriction.
5. Save and allow the settings to propagate. Reload the form, select **Place a pin on the map**, then **Find this address on the map**. Tap a point or move the map under the center pin to adjust the entrance. Confirm that the pin matches the typed address. Browser GPS is optional and requires permission; it can be inaccurate, so the confirmation remains necessary.
6. Use Cloud quotas and billing alerts appropriate for your traffic. Maps has billable usage and is not guaranteed to remain free. No Places/Autocomplete subscription or cloud map ID is needed for this implementation.

Maps loads only after an explicit click, inside a same-origin PHP frame with its own CSP. The browser necessarily receives the Maps **browser credential** at runtime; website/API restrictions protect it. Stripe secret keys stay server-side. We store the user-entered address and the selected, confirmed coordinates, not Google's formatted address result or continuous location history. Google attribution remains on the map.

References: [Google's error explanation](https://developers.google.com/maps/documentation/javascript/error-messages#api-target-blocked-map-error), [API key setup/restrictions](https://developers.google.com/maps/documentation/javascript/get-api-key), [Geocoding service setup](https://developers.google.com/maps/documentation/javascript/geocoding), [Maps pricing](https://developers.google.com/maps/billing-and-pricing/overview).

## Publish manually

1. Back up the existing public release and the private application data outside `public_html`. Preserve the current `ayubowan-private/config.php`, `stripe.php`, database, salt and sessions. The meal tables are created alongside existing records; no reset or destructive migration is needed.
2. Upload **ayubowan-siteeu-local-meals-20261018.zip** to `/domains/ayubowanbarcelona.es/` in Site.eu File Manager and extract **there**. It contains `public_html/`; extracting inside `public_html/` would create an incorrect nested folder. Publish all files together, including `.htaccess`, `page.php`, the API folder, `delivery-map.php`, `delivery-map.js` and `delivery-map.css`.
3. Upload the separately prepared **siteeu/private-deployment/meals.php** as `/domains/ayubowanbarcelona.es/ayubowan-private/meals.php` — **outside public_html**. Use permissions 0600 if the host permits. Do not upload `.env.local`, the root `.env`, local preview scripts, test keys or the whole private-deployment folder into the public website. Do not replace the existing Stripe or owner configuration.
4. Hard-refresh the food guide in English and Spanish, open the meal form and check the menu/€15 total, address/GPS and map. `/api/meals/config` should return JSON with `ready:false` initially. A 404 indicates missing API routing/files; a 503 indicates PHP/private storage configuration needs attention.
5. Sign in to the normal production `/studio/`. Open **Menu allergens & opening checkout** under **Your Sri Lankan meal orders**. Add the actual English and Spanish allergen information for **white rice, dhal, each of the three curries, papadam, coconut sambol and Kal mallum**, including actual sauces/garnishes and the kitchen's cross-contact information. This input is still missing: “yes show before pay” approved the display, but supplied no recipe facts. The website does not infer allergens from dish names. Save while leaving **Accept new meal orders** unchecked until the kitchen is ready.
6. Check the **existing live Stripe webhook** at `https://ayubowanbarcelona.es/api/payments/webhook` in Stripe Dashboard/Workbench. Reuse its current signing secret; the meal integration shares the endpoint with tour payments. It must deliver `checkout.session.completed`, `checkout.session.async_payment_succeeded`, `checkout.session.async_payment_failed`, `checkout.session.expired`, `charge.refunded`, `refund.created`, `refund.updated`, `refund.failed` and `charge.dispute.created`. Verify live and sandbox endpoint/mode settings separately. The local fixture signing secret is never a production webhook secret.
7. Once the actual menu/allergens, delivery operations, Maps setup and existing live Stripe configuration are ready, check **Accept new meal orders** and save. The form should then enable Stripe payment within service hours. The **Live/Sandbox** label in Studio and the form comes from the server's key mode; a sandbox key never creates a real payment. Pausing this setting stops new checkout creation/resumption; previously opened Stripe sessions may still complete until their expiry and must be monitored.
8. Verify the published flow and Stripe webhook deliveries with the operator's agreed production check. A paid return alone is not evidence that webhook delivery works when a customer closes the browser. Keep an operator monitoring Studio whenever new meal sales are enabled. Stripe handles card data and receipts according to your Dashboard settings; the app does not issue tax invoices or send kitchen/SMS/WhatsApp alerts automatically.

## Preparing and delivering an order

Studio lists meals separately from tour enquiries and refreshes meal orders every 30 seconds while visible, preserving unsaved allergen edits. It shows customer contact, typed address/entrance pin, meal choices, quantity, payment status and delivery deadline.

Only a **verified fully paid** order without a payment/refund/timing hold can move through **Start preparing → Mark out for delivery → Mark delivered**. Unpaid orders never release preparation. The three-hour deadline comes from the verified Stripe charge timestamp, not a browser countdown or webhook arrival time. A payment confirmed outside the accepted hours is held for operator review/contact rather than silently releasing preparation.

The customer returns to a private `/meal-order/#…` page with the payment/preparation/delivery state, delivery deadline and accepted menu/allergen/terms snapshot. The high-entropy token stays in the URL fragment, is submitted to the API in a POST body, and is excluded from analytics and sitemap. Customer email/phone are not returned by the public order endpoint. Keep the link private. It refreshes once a minute while visible and can resume an unexpired, unpaid Checkout.

Handle cancellations, eligible refunds and disputes in **Stripe Dashboard**, contacting the customer as needed. Signed events reconcile real Stripe refund status; pending/failed/partial refunds and disputes are held for manual attention. A delayed duplicate payment event cannot reset preparation or erase a refund. There is no automatic second charge, separate delivery fee, guide payout or food courier dispatch.

## Verification completed locally

- Production build/TypeScript; 28 existing frontend/domain tests; SEO export audit for all 64 public pages.
- Eight PHP meal test groups and six isolated HTTP groups: menu/quantity/price validation, delivery fields/pin acceptance, hours/DST, bilingual allergen readiness, immutable snapshots, idempotent checkout retries, verified payment/charge, duplicate/out-of-order events, refund-before-payment, late payments, authentication/CSRF, public/private data and sequential fulfilment.
- Existing 13 PHP/five HTTP tour-payment groups and seven PHP/two HTTP weather groups pass.
- English desktop 1440px and English/Spanish mobile 390px: meal form opens, mixed choice total updates, GPS coordinates are captured, payment is disabled while paused, no horizontal overflow or application runtime errors. The initial Cloud restriction error was resolved using the dedicated restricted key. Actual Google map rendering, address lookup, manual pin placement and untrusted-origin message rejection passed at desktop/mobile widths.
- Real **Stripe sandbox** Checkout created from the meal form, standard test-card payment, server-verified paid return with deadline, all three admin delivery transitions, actual sandbox refund and signed local webhook reconciliation passed. Studio mobile layout, the 30-second poll preserving unsaved allergen edits and private invalid-link handling also passed. The order/fixture records were isolated and removed afterward; no real money, production orders, deliveries or external messages were created. This does not independently verify production webhook deliveries, real receipt delivery or kitchen operations.

Payment design follows [Stripe's fulfillment guidance](https://docs.stripe.com/checkout/fulfillment.md?payment-ui=stripe-hosted): verify with Stripe, use signed webhooks and make processing idempotent. Browser redirects and customer-supplied totals are not authority for preparation.
