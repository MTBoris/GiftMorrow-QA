# GiftMorrow QA Automation Portfolio

Hands-on software testing project for [GiftMorrow](https://giftmorrow.com/), a digital gift platform.

## Technology stack
Playwright | JavaScript | Node.js | Postman | Jira | Git | Chrome DevTools

## Test results — December 23, 2026

| Test | Result | Execution time |
|---|---|---|
| Homepage smoke test | PASS | 4.0 s |
| E2E pre-payment checkout | PASS | 18.0 s |
| Geocoding API — 6 assertions | 6/6 PASS | 142 ms |

## Test coverage
- Homepage availability
- Order creation flow
- Negative consent validation
- Recipient information
- Checkout price and product verification
- Stripe checkout navigation
- REST API response validation
- Geographic coordinates and timezone verification

## Repository structure
- `tests/` — Playwright automated tests
- `postman/` — Postman API test collection

## Installation

```bash
npm ci
npx playwright install chromium
```

## Run the homepage test

```bash
npm test
```

## API testing
Import `postman/giftmorrow-api.postman_collection.json`
into Postman and run the collection.

## Safety and limitations
The checkout test is disabled by default.
Only the site owner or an authorized tester should enable
the live checkout test with ALLOW_LIVE_CHECKOUT=1.
It creates an unpaid Stripe session.
No payment is submitted or validated.
