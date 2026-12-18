# White-Label Insurance Broker Website

A reusable, config-driven B2C website template (informational + customer-service, no quote engine) for insurance brokers distributing through the
BeyondSure platform. One codebase → many broker sites by changing **`assets/js/config.js`** only.

The customer sees the **broker's** brand. BeyondSure is the underlying platform and is not shown.

---

## Quick start

1. Open `index.html` in a browser (works from the file system — no build step, no server needed).
2. Edit `assets/js/config.js`: company name, logo, colours, contact details, feature flags, partners, legal lines.
3. Replace placeholder images in `assets/images/` and the About/legal copy.
4. Point `api.baseUrl` at the platform API and set `api.useMock = false` when the backend is ready.

## Stack

HTML5 · CSS3 (CSS variables) · Vanilla JS · Bootstrap 5.3 · Font Awesome 6 · AOS · GSAP · Swiper · Google Fonts (Plus Jakarta Sans + Inter).
All libraries are vendored locally under `assets/` — no CDN dependency except Google Fonts.

## Folder structure

```
broker-website/
├── index.html                      Home
├── about.html  contact.html  faq.html  claims.html  renew.html  partners.html  careers.html
├── blog.html   blog-details.html
├── health-insurance.html  car-insurance.html  bike-insurance.html  life-insurance.html
├── term-insurance.html  travel-insurance.html  personal-accident.html  business-insurance.html
├── login.html  register.html
├── dashboard.html  my-policies.html  policy-details.html  claims-tracking.html  renewals.html
├── privacy-policy.html  terms.html  disclaimer.html  grievance.html  404.html
└── assets/
    ├── css/        bootstrap.min.css, style.css   (all theme/brand values are CSS variables)
    ├── js/
    │   ├── config.js        ← BROKER CONFIGURATION (the only file to edit per broker)
    │   ├── theme.js         applies config colours/fonts to CSS variables (runs in <head>)
    │   ├── api.js           data-access layer: getProducts(), getPolicies(), getClaims(), submitLead()…
    │   ├── components.js    header, mega menu, mobile offcanvas, footer, callback modal, WhatsApp button
    │   ├── main.js          interactions + config-driven renderers + page modules
    │   └── bootstrap.bundle.min.js
    ├── data/demo-data.js    DEMO/MOCK DATA ONLY — loaded when config.api.useMock = true
    ├── vendor/              aos, gsap, swiper, fontawesome
    ├── images/{logo,banners,products,icons,testimonials,blog}/
    └── fonts/
```

Header, footer, modals and the floating WhatsApp button are rendered by `components.js` from config,
so every page stays in sync and feature flags apply everywhere. Pages only contain:

```html
<div id="site-header"></div>  …page content…  <div id="site-footer"></div>
```

## Script load order (every page)

```
config.js → theme.js (head)  …  bootstrap → aos → gsap → swiper → demo-data.js → api.js → components.js → main.js
```

Remove `demo-data.js` from pages in production, or leave it — it's ignored when `api.useMock = false`.

## White-label configuration (`config.js`)

| Key | Purpose |
|---|---|
| `company` | name, shortName, tagline, logo path (empty = icon + text logo), favicon, description |
| `theme` | primary, primaryDark, secondary, accent, dark, fontDisplay, fontBody |
| `contact` | phone, email, whatsapp (digits only), address, hours, mapEmbedUrl |
| `social` | facebook, instagram, linkedin, youtube, x (empty = hidden) |
| `features` | product & module flags — `false` hides the item from menus, cards, footer, showcase |
| `stats` | trust counters; `null` hides the counter. All null → qualitative statements shown instead |
| `partners` | insurer partners the broker is **actually** tied up with (name + optional logo) |
| `legal` | licence line, CIN, disclaimer, grievance officer — must be approved by compliance |
| `nav` / `products` | navigation and product catalogue (labels, icons, links, optional "starting from") |
| `testimonials` | real, consented reviews. Empty → demo content is shown with a visible "Demo content" badge |
| `api` | `baseUrl` + `useMock` |

Page copy that must read as the broker's name uses `<span data-broker>` / `<span data-broker-full>`; contact
values use `data-contact="phone|email|whatsapp|address|hours"`. Any element can be feature-gated with `data-feature="travel"`.

## Theming

`style.css` never hard-codes a brand colour. Everything uses `var(--primary)`, `var(--secondary)`, `var(--accent)`,
`var(--dark)` etc. `theme.js` writes `config.theme` into those variables and derives `--primary-rgb`, `--primary-dark`
and `--dark-2` automatically. Bootstrap's own `--bs-primary` is bridged so BS components follow the brand too.

## API integration

`assets/js/api.js` exposes: `getProducts, getPolicies, getPolicy(id), getClaims,
getRenewals, getTestimonials, getArticles, getCustomer, submitLead, submitCallback, submitClaim, submitContact,
login, verifyOTP, register, lookupRenewal`.

Each maps to an endpoint path (`/customer/policies`, `/leads`, `/callbacks`, …). Change the paths to match the platform
API; the UI code does not need to change. Requests use `credentials: "include"` — auth is expected to be
cookie/session based. **No API keys or secrets belong in any frontend file.**

## Forms

All forms use `class="js-form" data-api="<apiFunction>"` and get validation, loading, success and error states
automatically. Optional: `data-success="…"` message and `data-redirect="page.html"`.

## Scroll animations (AOS)

AOS is initialised once in `main.js` (`duration 600`, `offset 60`, `once`, disabled for `prefers-reduced-motion`). Conventions used across pages:

- `data-aos-delay` / `data-aos-duration` must be multiples of **50** (AOS 2.3 only ships CSS for 50 ms steps; other values are silently ignored).
- Labels → headings → copy → CTA stagger `0 / 100 / 150 / 200…`; grids stagger by position in the row (`0 / 100 / 200`); FAQ items by `50` up to `250`.
- Text in a split layout enters toward the centre (`fade-right` on the left column, `fade-left` on the right); cards, grids and centred content use `fade-up`; CTA blocks use a subtle `zoom-in` with their content following.
- Put `data-aos` on the card's column/wrapper, not on the card, and never on a parent and child with the same effect.
- Travel distances are shortened in `style.css`, and sideways fades rise vertically below 992px so nothing enters from off-screen on phones/tablets.
- After an entrance finishes, `main.js` removes `data-aos` so hover lifts and transitions return to the element's own CSS. Call `AOS.refresh()` after JS shows, hides or filters content.

## Responsive

Tested at 1440 / 1366 / 1280 / 1200 / 1024 / 992 / 820 / 768 / 390 / 375 for horizontal overflow (none).

## CTA policy

There is **no quote, pricing or comparison functionality**. All calls to action are informational or service-led:
Explore Insurance · View Coverage · Explore Products · Renew Policy · Claim Support · Talk to an Advisor · Contact Us · Read Guide.
The primary conversion path is the call-back modal (`#callbackModal`) → `submitCallback()`.
Tablet (768–991) and small-desktop (992–1279) have dedicated header/layout rules. Mobile gets a sticky
Call / Talk to an Advisor bar on key pages (`<body data-sticky-cta="true">`).

## Production checklist

- [ ] Replace all placeholder text marked "Template text" / "placeholder" (About, legal pages, careers, team).
- [ ] Supply real insurer partners and logos you are authorised to use.
- [ ] Set `stats` only to verifiable figures, or leave `null`.
- [ ] Replace demo testimonials with consented reviews (or connect the testimonials API).
- [ ] Add real imagery (WebP) to `assets/images/`.
- [ ] Set `legal.licenceLine` / `cinLine` from the compliance team.
- [ ] Update `<link rel="canonical">` hosts (currently `https://www.example.com/…`).
- [ ] Configure the web server to serve `404.html` for not-found routes.
- [ ] Set `api.useMock = false` and `api.baseUrl`.
