# WebCare — international website

A complete, responsive, static website for **WebCare**, an independent web design and website care studio working with small businesses worldwide.

Built with semantic HTML5, hand-written CSS and vanilla JavaScript. No framework, no build step, no package manager and no external requests. Inter and Space Grotesk are self-hosted.

## Positioning

This is the international-facing version of the WebCare site:

- US English, USD pricing and worldwide availability.
- Remote-first language, time-zone-friendly communication and a USD payment policy.
- A more editorial, senior-led studio voice rather than a large agency.
- Based in Nigeria, working with businesses across the US, UK, Europe and Australia.

Adjust the origin/location wording in `index.html` if the business wants to present differently.

## Visual direction

The site uses the **Signal** direction: warm off-white surfaces, ink typography, vivid cobalt (`#2447F5`) for structure and interaction, and acid lime (`#D9FF43`) for the highest-value actions and accents. Space Grotesk carries display type; Inter carries body copy.

## Structure

```
webcare-global/
├── index.html                  # Single-page website
├── privacy.html                # Privacy policy page
├── css/
│   └── styles.css              # Design tokens, layout and components
├── js/
│   └── main.js                 # Site config, navigation, form + WhatsApp
├── assets/
│   ├── fonts/
│   │   ├── inter-latin-variable.woff2
│   │   ├── space-grotesk-variable.woff2
│   │   ├── OFL.txt
│   │   └── OFL-SpaceGrotesk.txt
│   └── img/
│       ├── favicon.svg
│       ├── favicon-32.png
│       ├── favicon-512.png
│       ├── apple-touch-icon.png
│       ├── og-image.png        # 1200 × 630 social preview
│       ├── portfolio-restaurant.svg
│       ├── portfolio-logistics.svg
│       └── portfolio-retail.svg
├── robots.txt
├── sitemap.xml
└── vercel.json                 # Security headers only; no build config needed
```

## Run locally

From this folder:

```bash
python -m http.server 4173
```

Then open `http://127.0.0.1:4173/`. Opening `index.html` directly also works in most browsers, but a local server is closer to production.

## Deploy

This is a plain static site and can go straight to Vercel:

1. Push this folder to a Git repository. The folder itself should be the project root.
2. In Vercel, choose **Add New → Project**, import the repository and keep the preset as **Other**.
3. Leave the build command and output directory empty.
4. Deploy.

`vercel.json` only adds security headers. No rewrites or build steps are required.

## Before launch — replace the placeholders

| Placeholder | Where |
| --- | --- |
| `15550000000` | `js/main.js` (`SITE.whatsappNumber`) and fallback `href` values in `index.html` |
| `+1 (555) 000-0000` | `js/main.js` (`SITE.phoneDisplay`), `index.html`, JSON-LD |
| `hello@webcare.studio` | `js/main.js` (`SITE.email`), `index.html`, `privacy.html` |
| `https://webcare.studio` | canonical/OG tags in both HTML pages, JSON-LD, `robots.txt`, `sitemap.xml` |

The WhatsApp number must contain only the country code and number, with no `+`, spaces or dashes. The current `+1 (555) 000-0000` is a deliberately fictional placeholder.

## WhatsApp and the enquiry form

All WhatsApp links are generated from the `SITE` object at the top of `js/main.js`. The message is selected with a `data-wa` attribute, for example:

```html
<a href="https://wa.me/15550000000" data-wa="pricing-business">Start with Business</a>
```

Edit `SITE.messages` to change the prepared text.

There is no backend. On submit, the form:

1. Validates name, email, service and project details. Phone and budget are optional.
2. Shows inline errors and focuses the first invalid field if anything is missing.
3. Opens WhatsApp with a formatted brief containing the visitor's email, company, phone, service, budget and project details.

Nothing is stored by the website, and it never shows a fake “message sent” confirmation. Prefer email? The contact section links directly to `hello@webcare.studio`. If you later want enquiries by email only, replace the `window.open(...)` handoff in `initEnquiryForm()` with a request to your form endpoint.

## Pricing and terms

Prices are intentionally in USD:

- Launch Website — from **$950**
- Business Website — from **$1,900**
- Custom & E-commerce — from **$3,500**
- Ad-hoc Support — from **$85/task**
- Essential Care — **$149/month**
- Growth Care — **$299/month**

The site states a 50% deposit and balance before launch. These are commercial policies, not verified facts; confirm them with the business before publishing. Domain/hosting, taxes, timelines and payment methods should also be confirmed.

## Portfolio placeholders

The three project cards are marked **Preview slot** and the “View project” buttons are disabled. Do not replace them with invented work.

To publish a real project:

1. Replace the SVG in `assets/img/` with a real screenshot (keep a 3:2 ratio and update the `src`, `width` and `height`).
2. Update the industry, project name, description and technology chips in `index.html`.
3. Replace the disabled `<button>` with a case-study link:

```html
<a class="btn btn--sm" href="projects/example.html">
  View project
  <svg aria-hidden="true" focusable="false"><use href="#i-arrow"/></svg>
</a>
```

4. Remove the “Preview slot” badge and “Case study coming soon” note for that card.

## Privacy policy

`privacy.html` explains the actual behavior of the site and includes international data-transfer/GDPR-style language. It is not legal advice. Review it with a legal adviser and add the registered business details before launch.

## Design and maintenance

- Design tokens (colors, radii, shadows) are at the top of `css/styles.css`.
- Components are grouped with numbered comments in the CSS and JS.
- All icons come from the inline SVG sprite near the top of `index.html`.
- The hero dashboard and care report are illustrative HTML/CSS, labeled as previews.
- Fonts: [Inter](https://rsms.me/inter/) and [Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk), self-hosted variable WOFF2 under the SIL Open Font License.
- No analytics, tracking scripts, cookie banner or third-party embeds are included. Update the privacy policy if that changes.

## Checks performed

- Desktop (1440), tablet (1024/820) and mobile (390/360/320) layouts.
- Mobile menu, scroll-spy, anchor navigation, FAQ accordion and form validation.
- WhatsApp links and service/budget-specific message preparation.
- No horizontal overflow from 320 px to 1440 px, no console errors and no external requests.
- Axe accessibility scan: zero violations.
- HTML validator: zero errors.
- Lighthouse: 100 accessibility, 100 best practices, 100 SEO; performance checked locally.
