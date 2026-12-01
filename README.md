# AI Services Near Me — Official Website & Admin Platform

**Business Name:** AI Services Near Me (a division of IC Solutions Inc.)  
**Domain:** AIServicesNearMe.com  
**Headquarters:** Phoenixville, Pennsylvania  
**Service Area:** Nationwide, United States  
**Telephone:** 215-801-4924  

---

## Architecture Overview

- **Frontend:** React 19, TypeScript, Vite 8, Tailwind CSS v4, React Router v7
- **Backend / SEO Server:** Express (`server.ts`) running on port `3000`
  - Injects route-specific `<title>`, `<meta name="description">`, `<meta name="robots">`, `<link rel="canonical">`, Open Graph, Twitter Card tags, and JSON-LD structured data (`Organization`, `Service`, `BreadcrumbList`, `Article`) directly into initial HTML responses for search engine crawlability
  - Dynamically generates `/sitemap.xml` and `/robots.txt` (excluding `/admin` and `/api/*`)
  - Enforces server-side IP rate limiting and honeypot/timing spam protection (`/api/public/submission-guard`)
  - Provides an optional, SSRF-protected server-side notification webhook (`/api/public/notify-admin`) that remains inactive until configured
- **Database & Authentication:** Firebase Firestore + Firebase Authentication (Google Sign-In)
  - Hardened `firestore.rules` enforce default-deny, strict schema/key/size validation, server-verified timestamps (`request.time`), PII isolation (public visitors can submit leads/video requests/waitlist entries, but ONLY verified admins can read, list, update, or delete them), and publication gates for articles and testimonials.

---

## Setup Instructions

1. **Install dependencies:**
   ```bash
   npm install
   ```
2. **Environment variables:** Copy `.env.example` to `.env` and set values as needed:
   - `APP_URL` — Canonical site URL (e.g., `https://aiservicesnearme.com`) used in `sitemap.xml`, `robots.txt`, and canonical tags
   - `ADMIN_NOTIFICATION_WEBHOOK_URL` *(optional)* — HTTPS webhook URL (e.g., Zapier/Make/Cloud Function/SMTP bridge) to notify admins on new lead submissions
   - `ADMIN_NOTIFICATION_EMAIL` *(optional)* — Destination reference for external notification bridges
   - `GEMINI_API_KEY` *(optional)* — Only required if you choose to enable server-side LLM features in the future
3. **Run locally in development:**
   ```bash
   npm run dev
   ```
4. **Run unit tests (validation, assessment rules, admin metrics, CSV export):**
   ```bash
   npx --yes tsx --test src/utils/logic.test.ts
   ```
5. **Build and run in production:**
   ```bash
   npm run build
   npm start
   ```

---

## Deployment Instructions (Google Cloud Run / AI Studio)

1. Ensure `firebase-applet-config.json` points to your production Firebase project and `firestore.rules` have been deployed (`firebase deploy --only firestore:rules` or via AI Studio Deploy Rules).
2. Build the client bundle with `npm run build`.
3. Deploy the container running `npm start` (`NODE_ENV=production tsx server.ts`) listening on `PORT=3000` (or Cloud Run's injected `PORT`).
4. Map your custom domain `aiservicesnearme.com` and set `APP_URL="https://aiservicesnearme.com"` in your Cloud Run service environment variables.
5. Add `aiservicesnearme.com` to **Firebase Console -> Authentication -> Settings -> Authorized domains** so Google Sign-In works on the custom domain.

---

## Estimated Monthly Operating Expenses (Low-Traffic SMB Launch)

- **Google Cloud Run (scale-to-zero):** $0–$10/month (covered largely by Cloud Run free tier for typical SMB website traffic)
- **Firebase Firestore & Auth (Spark / Blaze low usage):** $0/month on Spark free tier; pay-as-you-go pennies/month once exceeding free daily reads/writes
- **Custom Domain (`aiservicesnearme.com`):** ~$12–$15/year via domain registrar
- **Optional Paid Integrations (only if enabled later):**
  - Transactional email provider (Postmark / SendGrid / Resend): $0–$15/month
  - Calendly / Google Workspace Calendar: existing business plan or $0–$12/user/month
  - Stripe checkout (when marketplace checkout is activated later): standard per-transaction processing fees only, $0 monthly fixed fee

---

## Manual Configuration Checklist Before Public Launch

- [ ] **Review & Harden Firestore Security Rules:** Review `firestore.rules` in Firebase Console before broad public sharing.
- [ ] **Admin Sign-In Test:** Visit `/admin` and sign in with the authorized owner Google account (`icitssolved@gmail.com`). Add any additional admin UIDs via the Firestore `admins/{uid}` collection if needed.
- [ ] **Legal Review:** Open `/admin` -> **Articles, Videos & Legal** -> review and customize Privacy Policy, Terms & Conditions, Accessibility Statement, and Communication Preferences with legal counsel, then change status from `Draft Pending Review` to `Published`.
- [ ] **Business Contact Details:** In `/admin` -> **Contact & Integrations**, optionally add a public business email, business hours, street address (if desired), and verified social media URLs.
- [ ] **Pricing Configuration:** In `/admin` -> **Services, Products & Pricing**, keep "Custom Quote" active or enter approved setup/monthly fees when ready.
- [ ] **Portfolio Videos:** Upload or embed actual AI commercial/spokesperson video URLs (YouTube/Vimeo/Loom) in `/admin` -> **Articles, Videos & Legal** to replace the clearly labeled placeholder slots on `/ai-video-generation`.
- [ ] **SEO & Analytics:** Enter your Google Analytics 4 Measurement ID (`G-...`) and Google Search Console verification token in `/admin` -> **Contact & Integrations**, then submit `https://aiservicesnearme.com/sitemap.xml` in Google Search Console.
- [ ] **Email / Calendar Integrations:** Configure `ADMIN_NOTIFICATION_WEBHOOK_URL` in server secrets if you want instant email/SMS notifications on new lead submissions, and link your verified Google Calendar or Calendly workflow before changing appointments from pending to auto-confirmed.
