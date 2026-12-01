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

## Deployment Instructions (AI Studio, Google Cloud Run & Firebase)

This project is preconfigured for production deployment using native Node 22 (`node server.ts`), a multi-stage `Dockerfile`, and Firebase CLI configuration (`firebase.json` + `.firebaserc`):

### Option A: Deploy Directly from Google AI Studio (Fastest)
1. Click **Deploy** in AI Studio to publish the app to Google Cloud Run (automatically runs `npm run build` and starts the production server with `npm start` -> `node server.ts`).
2. Firestore security rules (`firestore.rules`) are already deployed to Firebase project `gen-lang-client-0203721111` (database `ai-studio-aiservicesnearm-2d5893e0-d85d-457e-bc83-ddbd76076a48`).

### Option B: Standalone Google Cloud Run Deployment (`gcloud` + `Dockerfile`)
1. Deploy Firestore rules (if deploying from a local terminal):
   ```bash
   firebase deploy --only firestore:rules
   ```
2. Build and deploy to Google Cloud Run using the included `Dockerfile`:
   ```bash
   gcloud run deploy ai-services-near-me \
     --source . \
     --region us-east1 \
     --allow-unauthenticated \
     --set-env-vars "NODE_ENV=production,APP_URL=https://aiservicesnearme.com"
   ```

### Option C: Publish to GitHub & Auto-Deploy with GitHub Actions
1. Click the **Save to GitHub** icon in the AI Studio toolbar to push this project to a new or existing GitHub repository.
2. Every push and pull request to `main` automatically runs `.github/workflows/ci-deploy.yml` (TypeScript check, `firestore.rules` ESLint validation, unit tests, and production build).
3. To enable automatic Google Cloud Run deploys on every push to `main`, add the following in your GitHub repository under **Settings → Secrets and variables → Actions**:
   - **Repository Variable** `GCP_PROJECT_ID`: your Google Cloud project ID (e.g., `gen-lang-client-0203721111`)
   - **Repository Variable** `APP_URL`: `https://aiservicesnearme.com`
   - **Repository Secret** `GCP_SA_KEY`: JSON key for a Google Cloud service account with Cloud Run Admin, Cloud Build Editor, Artifact Registry Writer, and Service Account User roles.

### Custom Domain & Authentication Setup
1. Map `aiservicesnearme.com` (and `www.aiservicesnearme.com`) in **Cloud Run -> Domain Mappings** and set `APP_URL="https://aiservicesnearme.com"`.
2. Add `aiservicesnearme.com` and your Cloud Run URL to **Firebase Console -> Authentication -> Settings -> Authorized domains** so Google Sign-In works on `/admin`.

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
