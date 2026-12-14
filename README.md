# Equity Enhancements — agency website v0.1.0
Premium local contractor customer-acquisition landing page. Static HTML/CSS/ES modules plus an optional Cloudflare Worker API. No runtime packages, paid services, tracking scripts or customer portal. Site preview deliberately does not collect leads and is marked noindex. Existing handyman repositories remain unchanged.

## Local preview
Use Node 22+ for tests: npm test. Run npm run preview with Python 3 and open http://localhost:8000. For Cloudflare development run npm run dev. See DEPLOYMENT.md.

## Editing
Copy and page sections: public/index.html; color and typography tokens: public/styles.css; logo: public/favicon.svg; calculator: public/calculator.js; interaction: public/app.js; lead API: src/worker.js. No admin dashboard is needed for the pilot. This repository is public: never commit secrets, personal information, lead records or private business plans.

## Simple email contact form
The contact form now asks only for name, email and message. Formspree handles email delivery and spam filtering; no D1 setup is required. Set the Cloudflare Worker secret FORMSPREE_FORM_ID only after verifying the recipient and approving the privacy notice. See DEPLOYMENT.md. The previous optional D1 route remains disabled and is not used by this form.
