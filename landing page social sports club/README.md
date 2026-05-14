# insane — Design System

A design system for **insane (social sports club)** — the first wellness social
sports club in Madrid, centered around yoga, gym, contrast therapy and a
restaurant.

The visual identity is borrowed directly from the **insane Brand Book 2026**
(provided as `uploads/insane_brandbook.pdf`, originally developed by Making
Great for the parent project insane / insane (kitchen)). The brand explicitly
supports a **descriptor system** — `insane (project)`, `insane (restaurant)`,
`insane (drop)`, etc. We extend it as **`insane (social sports club)`**, which
is the lockup used throughout this design system.

---

## Brand in one sentence

> _Conscious craziness._ Built on contrast, instinct and pure craving — every
> bite, every breath, every cold plunge becomes a statement.

The parent brand identity calls itself **"the playground for dirty bites and
loud taste"** (insane kitchen, Madrid, directed by Abraham Bénard). The
sister club takes that same posture — high-energy, social, warm, _funky_ —
and carries it into the wellness world: yoga, gym, contrast therapy, and a
restaurant under one roof.

---

## Sources

| Source | Path | Notes |
| --- | --- | --- |
| Brand Book 2026 (PDF, 51 pages) | `uploads/insane_brandbook.pdf` | Logo system, type, color, graphic elements, applications |
| Logo lockups | `uploads/insane_{black,grafito,mandarina,papaya,pomelo}.png` | Copied to `assets/logo-*.png` |
| Brand illustrations | `uploads/insane_ilustracion_{1..7}.png` | Copied to `assets/illustration-*.png` |
| Symbol (prohibido / no-entry) | `uploads/prohibido_3.png` | Copied to `assets/symbol-prohibido.png` |
| Fonts | `uploads/Fustat-Medium.ttf`, `uploads/InstrumentSerif-Regular.ttf` | Copied to `fonts/`. Other weights pulled from Google Fonts (canonical source) |
| Brand site | `www.insaneproject.com` (`@insane__project`) | Referenced from PDF colophon |

> Note: only Fustat **Medium** and Instrument Serif **Regular** were uploaded.
> The brand uses many Fustat weights (Regular, Medium, Bold, ExtraBold). Both
> typefaces are official Google Fonts releases, so `colors_and_type.css`
> imports the full families from Google Fonts — this is the canonical source,
> not a substitution. If you'd prefer self-hosted weights, drop the .ttf or
> .woff2 files into `fonts/` and we'll wire them up.

---

## What this product is (and isn't)

**insane (social sports club)** is a single-location wellness club in Madrid:

1. **Yoga** — group classes; mat practice
2. **Gym** — strength and conditioning floor
3. **Contrast therapy** — sauna + cold plunge / ice bath protocols
4. **Restaurant** — kitchen extension of the parent insane brand: zero-waste,
   high-flavor, casual / mid-to-high energy

It is positioned as a **club** (membership-led) rather than a drop-in
boutique. The two surfaces in this system are:

- **Landing page** — marketing site that sells the club concept and routes
  visitors to membership signup.
- **Signup form** — the membership flow itself.

There is no mobile app or product UI to recreate; this design system is
optimized for **marketing + onboarding**.

---

## Index

| File / folder | What's in it |
| --- | --- |
| `README.md` | _This file._ Overview, content fundamentals, visual foundations, iconography. |
| `SKILL.md` | Agent-skill manifest — load this skill to design with the insane brand. |
| `colors_and_type.css` | All color + type tokens. Both raw (`--insane-pomelo`) and semantic (`--fg-accent`, `.display-lg`, `.eyebrow`). |
| `fonts/` | Local TTFs for Fustat Medium + Instrument Serif Regular. |
| `assets/` | Logos (5 color variants), 7 brand illustrations, prohibido symbol. |
| `preview/` | Small HTML cards (~700×N) — the swatches/specimens the Design System tab renders. |
| `ui_kits/landing/` | High-fidelity landing page recreation — `index.html` + JSX components. |
| `ui_kits/signup/` | Membership signup form — `index.html` + JSX components. |

---

## Content fundamentals

The brand voice is **direct, lowercase, slightly rebellious, sensory**. It is
written like a manifesto, not like marketing copy. It assumes the reader is
in on the joke.

**Casing**
- Headlines and the wordmark are **always lowercase**. _Always._
- The descriptor system is also lowercase: `insane (social sports club)`,
  `insane (sauna)`, `insane (drop)`.
- Eyebrow / utility labels (timestamps, location stamps, system tags) are
  **UPPERCASE** with wide tracking — they look like signage or print
  classifications, not UI chrome.
- ALL CAPS body copy is forbidden — it kills the lowercase voice.

**Person / address**
- Mostly **second person** ("you come to genuinely enjoy yourself") and
  **first-person plural manifesto** ("we propose a shift", "we're building
  something worth craving").
- No corporate "our team" — it's "we" or no subject at all.

**Tone**
- _Sensory_, not feature-list. Talk about heat, contrast, rhythm, craving,
  music — not "amenities" or "wellness benefits".
- Bold short statements, often as posters: 3–7 words. "_Let's get funky._"
  "_A boundary becomes a creative challenge._" "_Imposible resistirse._"
- Comfortable with **Spanish ↔ English code-switching** (`imposible
  resistirse (sandwich drop)`). The club is in Madrid; bilingual is native.
- Tag-style metadata in brackets: `[FEED EXAMPLE]`, `[BEHIND THE SCENES]`,
  `[IN REAL TIME]`, `[ANALOG + GRAPHIC]`. Use these as section markers and
  poster eyebrows.

**Examples to imitate** (lifted from the brandbook)
- _conscious craziness_
- _let's get funky._
- _a boundary becomes a creative challenge._
- _zero waste, full taste_
- _the playground for dirty bites & loud taste_
- _we're building something worth craving. soon, madrid._

**Examples to avoid**
- "Welcome to insane! We're a premium wellness destination…" (too soft / corporate)
- "Our world-class facilities include…" (feature-list voice)
- "Book your free trial today!" (CTA-speak — see CTA section below)

**CTAs**
- Imperative, lowercase, short. "_become a member._" "_join the club._"
  "_book a class._" "_reserve a table._"
- Avoid `!`, avoid emoji.

**Emoji**
- **Not used.** The visual personality comes from the hand-drawn
  illustrations (sandwich-with-wings, fish-in-suit, lobster-phone, etc.) and
  the prohibido symbol — those carry the playful weight.

---

## Visual foundations

### Color
- **Pomelo `#FE4820` is the hero.** It carries 70%+ of brand recognition.
  When in doubt: pomelo on paper, pomelo on black, pomelo on white. Mandarina
  and Papaya are siblings used for combinations and graphic elements; they
  are not "secondary" in the muted-palette sense — they are equally hot.
- **Black + Graphite + White are the structural neutrals.** All three may
  appear in the same composition (e.g. graphite logotype on white).
- **No blues, greens, purples, gradients to off-brand colors.** The color
  system is intentionally a citrus + neutral world.
- **Color combinations should maximize contrast** — pomelo on black, papaya
  on white, mandarina on graphite. Hot on hot (papaya block + mandarina
  type) is allowed and on-brand for posters.
- An off-white **`#F4EFE7` ("paper")** is used as the warm canvas for
  marketing surfaces — it's softer than pure white and reads as risograph /
  newsprint.

### Type
- **Fustat** is the primary face. Lowercase. Tight `-3%` tracking on
  headlines and the wordmark. `-3%` line-spacing on Fustat headlines.
  Weights: ExtraLight → Black; default body is Regular/Medium, default
  display is Bold/ExtraBold.
- **Instrument Serif Italic** is the editorial accent — used **sparingly**,
  one phrase per composition, as a "_let's get funky_" or "_passionate
  magician_" pull-quote layered between Fustat blocks. Never as body copy.
- Headlines are typically **enormous** (96–144px on desktop) and crash into
  the edges of the layout. Restraint is not a brand value here.

### Spacing & layout
- **Generous outer padding, tight inner rhythm.** Headlines hug; body copy
  has air around it.
- **Posters compose on a hard grid** — large hot color block, lowercase
  display headline, small bracketed tag. Borrow this for hero sections.
- Fixed elements are rare. The brand prefers **scrolling marquees** of the
  word `insane insane insane` and **stacked poster blocks** rather than
  sticky chrome.

### Backgrounds & imagery
- **Hand-drawn black-line illustrations** on warm paper or hot pomelo
  backgrounds — this is the brand's signature texture. Sandwiches with
  wings, fish in suits, lobster phones, croquette, sauna-glasses, no-entry
  signs. Always crisp linework, never filled or gradient.
- **Full-bleed flat color blocks** — pomelo, mandarina, papaya, black —
  with a single illustration or wordmark dropped on top.
- **Photography**, when present, is warm, grainy, hands-and-food close-ups
  or movement-blurred bodies. No glossy stock.
- **No gradients** in the brand palette. No noise overlays. No glassmorphism.

### Animation
- **Restrained.** Marketing motion is mostly:
  - Marquee scroll of the wordmark or _"imposible resistirse"_ at constant speed.
  - Slow fades and 6–10px translate-up entrances on scroll.
  - Letter-by-letter reveal on huge display headlines (optional).
- **No springs, no bounces, no parallax 3D.** Easing is `cubic-bezier(0.2,
  0.8, 0.2, 1)` — confident ease-out — at 240–480ms.

### Hover & press
- **Hover** = invert color block. Pomelo button → black on hover. Black
  button → pomelo on hover. Underline thickens from 1px to 2px on text links.
- **Press** = same color, 96% scale, 80ms snap.
- No drop-shadow lift. No glow.

### Borders & dividers
- **1px solid black hairlines.** Or 1.5px on hot surfaces.
- The poster aesthetic uses **bracket-rules** (e.g. `[ … ]`) and
  **all-caps eyebrows above 1px rules** — prefer those over generic
  card-borders for marketing layouts.

### Shadows
- **Almost never.** The brand is print-led, not Material. The only allowed
  elevation is a subtle `shadow-card` on floating UI (dropdowns, the signup
  form on top of imagery). Do not use shadows to "make things pop" —
  that's what hot color is for.

### Corner radius
- **Mostly 0px** — sharp, poster-correct edges.
- 6–12px on signup form fields and modals (these are interactive UI, not
  brand surfaces, so a small radius is permitted for ergonomics).
- 999px (pill) on filter chips, tags, and the membership-status badge.

### Cards
- **Flat color block + 1px black border + sharp corners.** Optionally a
  small bracketed eyebrow tag in the top-left.
- Padding: 32–48px. No drop shadow.

### Transparency & blur
- **Avoid blur.** No frosted nav bars. No backdrop-filter.
- Transparency is OK only for:
  - 0% → 60% black gradient as a protection layer over images so display
    type stays legible (this is the only blessed gradient).
  - 8–12% white inks on a hot color background for inset borders.

### Imagery vibe
- **Warm, grainy, hands-on.** Color photography is warm-pushed. Black-and-
  white is high-contrast and slightly grainy. Always ungimmicky — no
  Photoshop comp aesthetics, no AI-flat-vector look.

---

## Iconography

The brand has **no icon font**. Iconography is split into three buckets:

1. **Hand-drawn illustrations.** Seven master illustrations live in
   `assets/illustration-*.png` — these are the headline iconographic
   language. They appear as merch, stickers, poster details, social posts.
   Use them at large size, 1–3 per page max. Treat them like art, not UI
   chrome.

2. **The prohibido symbol.** `assets/symbol-prohibido.png` is the brand's
   secondary mark — built from "the dot and stem of the letter 'i'" but
   rendered as a no-entry sign. It carries the brand's "what is forbidden
   becomes desire" idea. Use it as a profile picture, favicon, sticker,
   loading state, or as a button-pressed micro-illustration. Do not place
   text or images _inside_ it.

3. **System UI icons.** For real interface needs (close button, chevron,
   menu, calendar, search), there is no in-brand set, so we **substitute
   Lucide** — its 1.5px stroke weight and outline-only style is the closest
   match to the hand-drawn linework. Loaded via CDN:
   `https://unpkg.com/lucide@latest`. Color them either `--insane-black` or
   `--insane-pomelo`. **This is a substitution; flagged here so it can be
   replaced with a custom set later.**

**Emoji**: not used. **Unicode chars**: used sparingly — `→`, `↗`, `(`, `)`,
`/`, `&`, `[ ]`, `+`. The parentheses descriptor and the bracket eyebrow are
brand-defining and should appear often.

---

_Continued in component cards under `preview/` and full demos under `ui_kits/`._
