# Equity Enhancements — agency website v0.1.0
Premium local contractor customer-acquisition landing page. Static HTML/CSS/ES modules plus an optional Cloudflare Worker API. No runtime packages, paid services, tracking scripts or customer portal. Site preview deliberately does not collect leads and is marked noindex. Existing handyman repositories remain unchanged.

## Local preview
Use Node 22+ for tests: npm test. Run npm run preview with Python 3 and open http://localhost:8000. For Cloudflare development run npm run dev. See DEPLOYMENT.md.

## Editing
Copy and page sections: public/index.html; color and typography tokens: public/styles.css; logo: public/favicon.svg; calculator: public/calculator.js; interaction: public/app.js; lead API: src/worker.js. No admin dashboard is needed for the pilot. This repository is public: never commit secrets, personal information, lead records or private business plans.
