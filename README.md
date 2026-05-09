# insane — Social Sports Club Landing Pages

A modern landing page and PMF testing suite for **insane**, a members-only social wellness club in Madrid featuring movement (yoga/gym), contrast therapy (sauna/cold plunge), and nutrition-focused cafe.

## Pages

- **index.html** — Manifesto + club philosophy
- **offer.html** — Founding membership offer (€180/month locked forever)
- **signup.html** — Waitlist signup form
- **validation.html** — Email confirmation landing (after signup)
- **investors.html** — Investor deck request

## Standalone Bundles

Single-file, fully self-contained HTML files (all assets inlined, no external dependencies):

- `insane-index.html`
- `insane-offer.html`
- `insane-signup.html`
- `insane-validation.html`
- `insane-investors.html`

Use these for easy deployment — just upload one HTML file and it works completely offline.

## Local Development

```bash
# Serve the project directory locally
python3 -m http.server 8000
# Or with Node
npx http-server

# Open in browser
http://localhost:8000/pmf/offer.html
```

## Assets

- **Fonts**: Fustat (display), Instrument Serif (editorial), system sans (UI)
- **Colors**: Pomelo (#FE4820), Paper (#F4EFE7), Black (#000000), Graphite (#808080)
- **Illustrations**: Hand-drawn SVG set of 7 brand illustrations

## Design System

See `colors_and_type.css` for typography, spacing, and color tokens.

## Author

Designed and built for market validation in Madrid, May 2026.
