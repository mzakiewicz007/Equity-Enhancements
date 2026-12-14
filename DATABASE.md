# Database
D1 optional, not provisioned. migrations/0001_leads.sql defines leads table: generated UUID, UTC created_at, name, business, email, optional phone, trade, town, budget, capacity, optional message, consent. No public reads or updates. Owner restricts dashboard permissions and approves retention, deletion, backups and notification process before enabling. Do not store sensitive personal data. Turnstile tokens are not stored. Never commit lead data or secrets. Test migrations and recovery on a separate database before production.

The new email-only contact form does not use D1. Formspree and the recipient mailbox handle contact records. Confirm provider retention and deletion settings before activation; keep the old D1 route disabled.
