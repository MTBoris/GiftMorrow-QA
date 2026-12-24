# GiftMorrow QA Automation

Practical QA testing project for https://giftmorrow.com/

## Tools
- Playwright
- JavaScript
- Node.js
- Postman
- Jira
- Chrome DevTools

## Automated test coverage
- Homepage smoke testing
- Order creation and checkout validation
- Mandatory consent validation
- Stripe checkout integration
- Product and price verification

## API testing
Geocoding API: 6 assertions passed, 0 failed.

## Installation
npm ci
npx playwright install chromium

## Run tests
npm test
npm run test:checkout
npm run report

## Limitations
Checkout testing creates an unpaid live Stripe session.
No payment is submitted.
Payment processing is outside the test scope.
