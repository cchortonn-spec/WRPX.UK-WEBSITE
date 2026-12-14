# WRPX.UK — Kitchen Wrapping South Yorkshire

Website for WRPX, a kitchen wrapping specialist serving Sheffield, Doncaster, Barnsley, Rotherham, Leeds, Huddersfield and Chesterfield.

## Tech stack

- **Next.js** (App Router)
- **TypeScript**
- **Tailwind CSS**

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
npm start
```

## Deploy

Build and deploy the output of `next build` to any host that supports Node.js (e.g. Vercel, Netlify).

## Kitchen quote form setup (photos + email)

The `/kitchen-wrapping-quote/` form uploads photos to Cloudinary and then emails you the lead via Resend.

### 1) Add environment variables

Copy `.env.example` to `.env.local` and fill values:

```bash
cp .env.example .env.local
```

Required keys:
- `CLOUDINARY_CLOUD_NAME`
- `CLOUDINARY_API_KEY`
- `CLOUDINARY_API_SECRET`
- `RESEND_API_KEY`
- `LEAD_TO_EMAIL`

Optional:
- `LEAD_FROM_EMAIL` (a verified sender address in Resend)

## Enquiry analytics

Google Analytics is already on the site as one tag. `components/GoogleAnalytics.tsx` loads `gtag/js?id=G-XK2PXVX5XM` once, after the visitor accepts cookies. Google sends that tag on to the WRPX property `G-4D32FG8MK0` (the www.wrpx.co.uk stream). The direct script `gtag/js?id=G-4D32FG8MK0` returns 404, so that measurement ID is not loaded as its own tag. There is no `NEXT_PUBLIC_GA_MEASUREMENT_ID` in the code and none is required in Vercel. Adding a second `gtag('config')` would count page views twice.

The same four events are sent to that existing tag and to Vercel Web Analytics. Each one includes the page path (`page_path` and `location`). Names, email addresses, phone numbers and message text are not sent.

- `generate_lead` — the server accepted a form enquiry. Also includes `form_name` (`contact` or `kitchen-wrapping-quote`) and `form_location` (the page path).
- `phone_click` — a click on a `tel:` link
- `whatsapp_click` — a click on a WhatsApp link (`wa.me`, `api.whatsapp.com`, or any other WhatsApp link)
- `email_click` — a click on a `mailto:` link

Analytics calls are ignored if the browser blocks them, or if the visitor has not accepted cookies yet.

### 2) Restart dev server

If dev server is already running, stop and restart:

```bash
npm run dev
```

### 3) Test the form

Open `http://localhost:3000/kitchen-wrapping-quote/` and submit with at least 2 photos.
