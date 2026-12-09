# WebCare — business website

A complete, responsive, static marketing website for **WebCare**, a Nigerian website development, management and maintenance company.

Built with semantic HTML5, hand-written CSS and vanilla JavaScript. No framework, no build step, no package manager and no external requests — the Inter and Space Grotesk fonts are self-hosted.

## Visual direction

The site uses the **Signal** direction: warm off-white surfaces, strong ink typography, vivid cobalt (`#2447F5`) for structure and interaction, and acid lime (`#D9FF43`) as the high-energy accent. Space Grotesk carries headlines, brand marks, statistics and numerals; Inter carries body copy and controls.

The lime is deliberately used in small, high-impact places — the main CTA, the headline marker, pricing badges, success states and open FAQ icons — rather than as a background wash. Body text stays on accessible neutral tones.

## Structure

```
waas/
├── index.html                  # Single-page website
├── privacy.html                # Privacy policy page
├── css/
│   └── styles.css              # Design tokens, layout and components
├── js/
│   └── main.js                 # Config, navigation, reveals, form + WhatsApp
├── assets/
│   ├── fonts/
│   │   ├── inter-latin-variable.woff2
│   │   ├── space-grotesk-variable.woff2
│   │   ├── OFL.txt             # Inter font licence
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

## Deploy to Vercel

1. Push this folder to a Git repository (the folder itself should be the project root).
2. In Vercel, choose **Add New → Project**, import the repository and keep the framework preset as **Other**.
3. Leave the build command and output directory empty — this is plain static HTML.
4. Deploy.

`vercel.json` only adds security headers. No rewrites or build steps are required.

## Before launch — replace the placeholders

Search for these values across the project and update them:

| Placeholder | Where |
| --- | --- |
| `2348000000000` | `js/main.js` (`SITE.whatsappNumber`) and fallback `href` values in `index.html` |
| `+234 800 000 0000` | `js/main.js` (`SITE.phoneDisplay`), `index.html`, JSON-LD |
| `hello@webcare.ng` | `js/main.js` (`SITE.email`), `index.html`, `privacy.html`, JSON-LD |
| `https://webcare.ng` | canonical/OG tags in both HTML pages, JSON-LD, `robots.txt`, `sitemap.xml` |

The WhatsApp number must contain only the country code and number, with no `+`, spaces or dashes.

### WhatsApp messages

All WhatsApp links are generated from the `SITE` object at the top of `js/main.js`. The message is selected with a `data-wa` attribute, for example:

```html
<a href="https://wa.me/2348000000000" data-wa="pricing-business">Enquire about Business</a>
```

Edit `SITE.messages` in `js/main.js` to change what each link says. The form appends the selected service automatically to the prepared message.

### Contact form behaviour

There is no backend. On submit:

1. The form validates name, business, service and message (and checks an email/phone if one is entered).
2. If anything is invalid, inline errors appear and focus moves to the first invalid field.
3. If valid, the page opens WhatsApp with a formatted message ready for the visitor to send.

Nothing is stored by the website, and the page never shows a fake “message sent” confirmation. If a visitor’s browser blocks the new tab, the status area includes an “Open WhatsApp manually” link. If you later want enquiries by email instead, replace the `window.open(...)` handoff at the end of `initEnquiryForm()` with a request to your form endpoint and update the note beneath the form.

### Portfolio placeholders

The three project cards are deliberately marked **Preview slot** and their buttons are disabled. Do not replace them with invented client work.

To publish a real project:

1. Replace the SVG in `assets/img/` with a real screenshot (keep a 3:2 ratio; use WebP/AVIF where possible and update the `src` and `width`/`height`).
2. Update the industry, project name, description and technology chips in `index.html`.
3. Replace the disabled `<button>` with a link to the case study:

```html
<a class="btn btn--sm" href="projects/example.html">
  View project
  <svg aria-hidden="true" focusable="false"><use href="#i-arrow"/></svg>
</a>
```

4. Remove the “Preview slot” badge and the “Case study coming soon” note for that card.

### Prices and copy

Development and maintenance prices, features and FAQ answers are all in `index.html`. The four pricing notes below the plans are intentional and should stay unless the commercial terms change.

### Privacy policy

`privacy.html` is a working policy based on how the site actually behaves, but it is not legal advice. Review it with a legal adviser before launch and add your registered business details where appropriate.

### Social preview image

`assets/img/og-image.png` is a 1200 × 630 branded image. Replace it if the brand or positioning changes, and keep the absolute `og:image` URL in `index.html` pointing at the live domain.

## Design and maintenance

- Design tokens (colours, radii, shadows) live at the top of `css/styles.css`.
- Components are grouped with numbered section comments in both CSS and JS.
- All icons are an inline SVG sprite near the top of `index.html`. WhatsApp icons use the same sprite.
- The hero dashboard and care report are illustrative HTML/CSS, labelled as previews in the interface.
- Fonts: [Inter](https://rsms.me/inter/) for body copy and [Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk) for display type. Both are self-hosted variable WOFF2 files under the SIL Open Font License (`assets/fonts/`).
- Social preview and favicons use the Signal palette and Space Grotesk; regenerate them together if the brand changes.
- No analytics, tracking scripts, cookie banners or third-party embeds are included. The privacy page reflects this. If you add analytics later, update the policy and remove the relevant statements.

## Checks performed

- Desktop (1440), tablet (1024/820) and mobile (390/360/320) layouts.
- Mobile menu: opens, locks scrolling, closes on link, Escape, outside click and desktop resize.
- Scroll-spy navigation and internal anchor targets.
- FAQ accordion with native `<details>`/`<summary>`.
- Form validation: empty fields, short message, optional contact field, valid submission.
- WhatsApp links: correct number, URL-encoded text and service-specific messages.
- No horizontal overflow from 320 px to 1440 px.
- No console errors.
- Self-hosted assets and fonts; portfolio images use `loading="lazy"`.
- Axe accessibility scan reports zero violations at desktop and mobile widths.
- HTML validated with zero errors; images, anchors, OG metadata, robots and sitemap checked.
- Lighthouse (mobile emulation, local server): **94 performance, 100 accessibility, 100 best practices, 100 SEO**.

## Accessibility notes

- Skip link, semantic landmarks, one H1, labelled sections and buttons.
- Visible focus styles; form errors use `aria-invalid`, `aria-describedby` and a live status region.
- The mobile menu exposes `aria-expanded`/`aria-controls` and an accessible name that changes with state.
- Motion respects `prefers-reduced-motion`.
- Image alts describe the placeholders; update them with real project screenshots.
