# Smiirestro — direct restaurant experience

[**Open customer experience**](https://smriti2303.github.io/smriti-portfolio/demos/customer/index.html?brand=restaurant) · [Live customer journey tests](https://smriti2303.github.io/smriti-portfolio/qa/customer.html) · [Original technical workbench](https://smriti2303.github.io/smriti-portfolio/demos/lab/?project=restaurant)

## Customer-facing application

A restaurant prototype designed for direct ordering: browse an illustrative menu, filter by listed ingredients, choose pickup, dine-in or delivery, plan meals for a group within a budget, and show an approximate per-person cost.

- Distinct, mobile-first storefront with images, separate views, smooth transitions, reduced-motion support, and opt-in feedback sounds.
- Local sample table reservations with group size, date/time, duplicate-slot prevention and cancellation; shareable meal-plan downloads and selected fulfillment-time receipts.
- Product details, search, stock limits per basket, favourites and up to three-item comparisons.
- Guest checkout, up-front totals, demo promo code DIRECT10, payment success/failure recovery, sample receipt downloads, order history, status progression and reordering.
- Clearly labelled sample email/phone-code verification. The public demo does not collect contact details, submit real orders or move money.
- Browser-local persistence; reset removes only the synthetic demo state.

## Reproduce live tests

The two storefronts passed nine checked journey stages at each of 320, 390 and 1366 CSS pixels in Chrome on 22 December 2026. [Run the six storefront/viewport scenarios yourself](https://smriti2303.github.io/smriti-portfolio/qa/customer.html). The tests use fictional data; they are not evidence of successful payment-provider transactions, a real restaurant, shipping, or physical-device testing.

## Run the local customer application

Requires Node.js 20 or newer. From the repository root:

```bash
cd customer-app
node --test test.mjs
node server.mjs
````

Open http://127.0.0.1:8080/ (default brand: restaurant). No third-party dependencies. All five backend unit tests pass with credentials unset, including amount calculation, quantity validation, signature tamper detection and disabled integrations.

## Optional provider integrations (local, deliberate test only)

The server binds to loopback and enables credentials only from environment variables. Never commit secrets or share them in chat.

| Environment variables | Purpose |
| --- | --- |
| RAZORPAY_TEST_KEY_ID, RAZORPAY_TEST_KEY_SECRET | Razorpay **test** checkout; key ID must begin with rzp_test_. Server computes price and verifies HMAC, captured amount, currency and order ID before returning verified. Live keys are not enabled. |
| TWILIO_ACCOUNT_SID, TWILIO_API_KEY, TWILIO_API_SECRET, TWILIO_VERIFY_SERVICE_SID | Optional Twilio Verify email/SMS test endpoint. Configure appropriate service channels before use. |
| VERIFY_ALLOWED_CONTACTS | Comma-separated, owner-approved test recipients. The local server refuses all other contacts and limits requests. Sending provider messages can incur charges. |

The public static app uses simulated payment and an intentionally visible demo code. The local optional adapters are not end-to-end tested against external providers because no approved credentials or test recipients were provided. The provider session is short-lived, in memory, and local only. Production deployment requires a persistent database, inventory and order transaction handling, real menu/product data, secure HTTPS/session architecture, provider merchant onboarding, webhook reconciliation and refunds, privacy notice and operational testing. This is not a production commerce backend.

Provider docs: [Razorpay Standard Checkout](https://razorpay.com/docs/payments/payment-gateway/web-integration/standard/integration-steps) · [Twilio Verify](https://www.twilio.com/docs/verify/api/verification).

---

## Original workbench and implementation

# Restaurant order studio

[**Launch interactive workbench**](https://smriti2303.github.io/smriti-portfolio/demos/lab/?project=restaurant) · [Original code](https://github.com/Smriti2303/Smiirestro/tree/main) · [Portfolio](https://smriti2303.github.io/smriti-portfolio/)

## What it does

Category and price filters, basket quantities, calculated sample receipt and CSV export.

**Scope:** No real orders/payments.

## Visual preview

[![Actual tested application interface](https://raw.githubusercontent.com/Smriti2303/smriti-portfolio/main/demos/lab/screenshots/restaurant.jpg)](https://smriti2303.github.io/smriti-portfolio/demos/lab/?project=restaurant)

Screenshot captured by the portfolio browser test workflow. Select it to launch the workbench.

## Run locally

No installation is needed for the browser workbench. From the repository root, run:

```bash
python -m http.server 8080
```

Open `http://localhost:8080/workbench/`. Reset sample restores the original fixtures. Toggle Theme to switch light/dark appearance. CSV exports neutralize spreadsheet formula prefixes.

```bash
node --test workbench/test.cjs
```

The tests cover shared data-processing functions. Responsive, interactive checks run in the [portfolio repository](https://github.com/Smriti2303/smriti-portfolio/actions).



## Interactive acceptance walkthrough

[Open the live workbench](https://smriti2303.github.io/smriti-portfolio/demos/lab/?project=restaurant) · [Run the portfolio's live QA checks](https://smriti2303.github.io/smriti-portfolio/qa/index.html)

Create a dine-in or takeaway order, adjust quantities, apply a valid discount, view the itemized sample receipt, and export session order history.

The browser workbench uses synthetic data and simulates the listed workflows; it does not connect to production services or perform real transactions. Run `node --test workbench/test.cjs` to verify the shared local data-processing engine.
