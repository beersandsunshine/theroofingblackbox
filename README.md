# The Roofing Black Box — Parent Brand Marketing Site

The marketing/sales site for **The Roofing Black Box** — a done-for-you growth
platform sold to roofing companies. This is the *parent brand* site. Every
capability is sold as its own **à la carte service**; the existing live estimate
tool (roofingblackbox.com) is listed here as **one** of those services and is
**not** touched by this repo.

## Stack
Plain static HTML/CSS/JS. No build step, no framework, no dependencies.
Deployed to Netlify (publishes repo root).

## Structure
```
index.html              Single-page site (all sections)
assets/css/styles.css   Aesthetic tokens + all styles
assets/js/services.js   >>> Service catalog (single source of truth) <<<
assets/js/app.js         Menu render, bundle picker, scorecard, scroll-reveal
netlify.toml            Deploy config + headers
robots.txt / sitemap.xml
```

## Adding a 9th service (the whole point)
Open `assets/js/services.js` and append one object to `BLACKBOX_SERVICES`:

```js
{
  id: "warranties",          // unique slug
  n: "09",                    // circle-glyph number
  title: "Warranty Program",
  tag: "Retention",
  blurb: "One-line pitch (no pricing).",
  bullets: ["Point one", "Point two", "Point three"],
  outcome: "The italic 'so what' line.",
  href: "https://...",        // optional external link
  linkText: "Learn more"      // optional link label
}
```

The service menu card, filters, and scorecard recommendations all render from
this array — nothing else to edit. (Optionally add the new `id` to a filter
group in `app.js`.)

## Sections
Hero (Address in / Signed proposal out) · Google-you problem grid · à la carte
service menu (core) · how-it-works flow · residential-vs-commercial split ·
Online Presence Scorecard (interactive) · referral partner program · CTA.

**No pricing anywhere** — by design.

## Aesthetic (locked)
near-black `#131316` · orange signal `#ff5a3c` · gold accent `#f4b740` · dark
cards `#212227` · light-section "sandwich" · circle-glyph motif · scroll-reveal
fade-ups · italic pull-quotes · system sans stack · no accent stripes/underlines.
Responsive, `prefers-reduced-motion` aware, keyboard focus states.

## Local preview
Just open `index.html` — or `npx serve .`

## Deploy
```
netlify deploy --prod --dir=.
```
Do **not** point this at the live estimate-tool Netlify site.
