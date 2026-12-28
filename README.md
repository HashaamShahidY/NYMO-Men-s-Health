# NYMO Men’s Health website

Marketing site for `menshealth.nymoclinic.co.uk`, built in **Next.js** (App Router, TypeScript)
on the shared NYMO design system (see [DESIGN-SYSTEM.md](DESIGN-SYSTEM.md)).

```
app/              routes: home, product pages ([slug]), pricing, book-a-demo, legal, 404, sitemap, robots
components/core/  shared NYMO components (header, footer, sections, icons, behaviour runner)
components/site/  this site's interactive product screens
lib/core/         shared behaviour (plain JS, re-initialised on each page view)
lib/site/         content and page data, site-specific behaviour, metadata helper
styles/           theme tokens, core library, premium layer, site styles
public/           logo, photos (credits in images/CREDITS.md), company logos
```

## Develop

Node 20.9 or newer.

```
npm install
npm run dev        # http://localhost:3000
npm run build      # production build (every page is prerendered as static HTML)
npm run start      # serve the production build
npm run check:words # after a build: tests the wording rules below on every page
```

## Phone and email checks on the demo form

- **Format** (always on): UK numbers only, premium and 084/087/070 numbers refused, email format,
  a domain that can receive email, and "Did you mean gmail.com?". Rules: `lib/core/contact.ts`.
- **Codes** (a second step after the four fields): text, WhatsApp or phone call, and email. On
  Vercel they are off until these are set in Settings > Environment Variables, then redeploy:

| Variable | Value |
|---|---|
| `TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN` | from the Twilio console |
| `TWILIO_VERIFY_SERVICE_SID` | the Verify service (starts `VA`) |
| `NYMO_VERIFY_CHANNELS` | any of `sms,whatsapp,call,email` (default `sms,call`) |
| `NYMO_ENQUIRY_URL` | the Make webhook that fills the Nymo Sales Database sheet. Secret: see below |

`whatsapp` needs an approved WhatsApp business sender on the Verify service; `email` needs a
SendGrid account linked to it. In Twilio, allow the United Kingdom only and keep Fraud Guard on.
In WordPress the theme emails codes itself; Twilio goes in Settings > NYMO verification.

**Sales sheet.** Each finished enquiry is a form-encoded POST with `name`, `email`, `phone`,
`businessName`, `notes` and `leadSource` (always `Nymo Men's Health`), the names NYMO's other sites use.
Anyone with the webhook address can write to the sheet and this repository is public, so never
commit it: set it in Vercel, and in `.env.webhook.local` (`NYMO_ENQUIRY_URL=...`, ignored by git) for
the WordPress build. In WordPress it can be changed in Settings > General.

The server checks everything again (`app/api/`, or `wordpress/theme/verify.php`), and an enquiry
without valid codes is refused. `npm run build:wp` overwrites `.next`: run `npm run build` again
before `npm run start`.

## WordPress theme

The same site can be installed on a WordPress site as a theme (an exact copy; page text is
changed here, not in WordPress):

```
npm run build:wp -- --origin=https://menshealth.nymoclinic.co.uk
```

This writes `dist/nymo-mens-health-theme.zip`. In wp-admin: Appearance > Themes > Add New Theme > Upload
Theme, then Activate; Settings > Permalinks: Post name. Book a Demo enquiries are emailed
(Settings > General sets the address) and kept under Enquiries. The theme's PHP is in
`wordpress/theme/`; see its `readme.txt`. WordPress must sit at the root of the domain, and the
theme folder must stay named `nymo-mens-health`.

## Deploying on Vercel

Import the repository in Vercel: it detects Next.js, so keep the default settings. Every push
to `main` deploys.

Copies served on `*.vercel.app` send `X-Robots-Tag: noindex` (set in `next.config.ts`) so the
staging site is not indexed; the real domain is unaffected. `/thank-you/` is always noindex and is
left out of the sitemap.

## Wording rules (from the brief)

`npm run check:words` fails if a page breaks one of these:

- The homepage, header and footer never say "testosterone", "TRT" or a medicine name. Adverts must not either.
  TRT and testosterone appear only on the pages that need them, as plain facts.
- No promises about energy, muscle, sex drive or performance; no slang ("low T"), "boost" or "optimise";
  no before and after; nothing that suggests GPs miss or dismiss patients.
- No medicine names anywhere, including the example screens.

## Photos

Saved at `public/images/<name>-<width>.webp` and `.avif`, 16:9: `hero-results` at 800, 1200, 1600 and 2000px
wide, the others at 480, 800 and 1200px. Names, photographers and links: `public/images/CREDITS.md`. A photo with
any file missing is not shown, and the page still works.

## Still to confirm with NYMO (from the brief)

**Hold before publishing.** The brief asks NYMO to confirm that the product does what the site says.

Product
- Results from different dates side by side; repeat schedules and overdue lists.
- Pausing a membership from the clinical side when a review is overdue.
- What patients can see and do in the portal; branded websites ready to sell.
- NYMO Rx to NYMO PMR order status, and which laboratories connect. No laboratory is named.

Clinical and compliance
- Whether TRT may be named on the homepage. It is not named for now.
- A specialist to check the TRT, testosterone and erectile dysfunction pages and all example screens: the results,
  units and ranges are made up for illustration, and the 3, 6 and 12 month then yearly schedule must be checked
  against current BSSM guidance.
- The controlled drug wording: testosterone is described as a Schedule 4 controlled drug, with NYMO Rx and PMR records.
- Exact wording for DTAC, DCB0129, DSP Toolkit, Cyber Essentials and the penetration test.
- Privacy policy, terms and cookie policy: written from what the site does, for NYMO and its legal adviser to approve.

Commercial and technical
- Prices (every plan says "Priced by quote"), contact email (`SITE.email`), login address, logo, real screenshots.
- `menshealth.nymoclinic.co.uk` must be pointed at this site.
- The men’s health page on NYMO Clinic: redirect it here and remove its countdown. NYMO PMR keeps its own page and links here.
- `NYMO_ENQUIRY_URL` in Vercel: until it is set there, the form tells visitors their details were not
  sent and to call instead (a local copy still shows the thank-you page).

## Search settings (WordPress)

The WordPress pages are ready-made HTML, so `wordpress/theme/seo.php` writes Yoast SEO's settings into
them. Titles and descriptions start from `pageMeta()` in the pages and `lib/site/content.ts`;
keyphrases are in `wordpress/keyphrases.json`. After uploading a theme with new wording, press
"Update the search wording" in wp-admin. Anything changed in Yoast by hand is kept.
