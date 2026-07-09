# Jannat Barbers — Five Website Design Directions

Five fundamentally different, launch-ready website concepts for **Jannat Barbers**
(barbershop / men's grooming · Instagram [@jannatbarbers](https://www.instagram.com/jannatbarbers/)).
One brand essence — *Jannat* means **paradise** — interpreted through five distinct
creative worlds. Everything runs **locally**; nothing is hosted online.

---

## 1. Project overview

A single Vite multi-page project containing an index landing page, five complete
standalone websites, and a `/guide` route documenting the whole process. Each site
is its own self-contained creative direction — different layout, palette, typography,
motion language, section structure and conversion strategy — not a re-skin of one template.

| # | Direction | In a line |
|---|-----------|-----------|
| 01 | **Paradise — Luxe Noir** | Dark, cinematic, gold-on-black members'-lounge luxury |
| 02 | **Heritage — Traditional Barber** | Warm cream/oxblood classic craft with a barber-pole motif |
| 03 | **Street Fresh — Neo-Brutalist** | Bold, kinetic, electric-accent, marquee energy |
| 04 | **Considered — Minimal Editorial** | Calm Scandinavian restraint, hairline grid, light type |
| 05 | **Ethereal — Immersive Aurora** | Live WebGL aurora, glassmorphism, 3D-tilt, futuristic |

> **Honesty note:** Instagram and Google were blocked by this environment's network
> policy, so the client's real photos, menu, prices, address, hours, reviews and team
> could not be extracted. Every site is built from **verified facts only** (name,
> industry, real Instagram, and the meaning of "Jannat"); all other details are
> **clearly-labelled placeholders** — nothing about the business is invented. Full
> detail in [`/client-research`](./client-research/README.md) and the `/guide` route.

---

## 2. Install dependencies

```bash
npm install
```

The only dependency is **Vite**.

## 3. Run locally

```bash
npm run dev
```

Then open **http://localhost:3000/**. (If port 3000 is busy, Vite prints the actual
port in the terminal — use that.)

## 4. Local preview URLs

| Route | Page |
|-------|------|
| http://localhost:3000/ | Index of all five directions |
| http://localhost:3000/site-01/ | Site 01 — Luxe Noir |
| http://localhost:3000/site-02/ | Site 02 — Heritage |
| http://localhost:3000/site-03/ | Site 03 — Neo-Brutalist |
| http://localhost:3000/site-04/ | Site 04 — Minimal Editorial |
| http://localhost:3000/site-05/ | Site 05 — Immersive Aurora |
| http://localhost:3000/guide/ | Project guide |

> Include the **trailing slash** on site routes (e.g. `/site-01/`).

## 5. Folder structure

```
.
├── index.html            # Root landing / index of all directions
├── site-01/              # Luxe Noir        (index.html · styles.css · main.js)
├── site-02/              # Heritage
├── site-03/              # Neo-Brutalist
├── site-04/              # Minimal Editorial
├── site-05/              # Immersive Aurora
├── guide/                # /guide documentation route
├── client-research/      # Research notes + verified brand facts (brand-facts.json)
├── vite.config.js        # Multi-page config, dev/preview on port 3000
├── package.json
└── README.md
```

Each `site-0X/` folder is fully self-contained (its own HTML, CSS and JS) so any
single direction can be lifted out and shipped on its own.

## 6. Tools & frameworks used

- **Vite** — dev server, multi-page routing, production build & preview (only dependency).
- **Vanilla HTML5 + modern CSS + ES-module JavaScript** — no UI framework, no runtime libs.
- **Raw WebGL + Canvas 2D** — site 05's animated aurora background, with graceful fallback.
- **System font stacks only** — no web-font downloads; fast and offline-consistent.

## 7. Asset notes

- **No external images or network requests.** All visuals are generated in code —
  SVG wordmarks/monograms/line-art, CSS gradients/patterns/grain, and Canvas/WebGL.
- This avoids broken links, keeps every site offline-capable, and avoids
  misrepresenting the real premises with stock or generated "shop" photos.
- When ready, real Instagram photography drops straight into the hero and gallery slots.

## 8. Known limitations

- Instagram/Google were unreachable in this environment, so real photography, exact
  menu, pricing, address, hours, reviews and team could not be pulled in.
- Contact details, hours and prices are **conventional placeholders, clearly marked**,
  for the owner to replace. No testimonials, reviews, awards or claims were fabricated.
- The service menu is a standard, editable template — confirm against the real offering.

## 9. Build for production locally

```bash
npm run build      # outputs static files to /dist
npm run preview    # serves /dist locally at http://localhost:3000
```

The build is fully static (plain HTML/CSS/JS) — the contents of `/dist` can be opened
from any static file server.

## 10. Optional deployment (future step — not required)

The project is intentionally **local-only**. If you ever choose to publish, the static
`/dist` output can be dropped onto any static host. This is a future option, not part
of the deliverable.

---

Made as a design proposal for Jannat Barbers. Not affiliated with the business.
See the `/guide` route for the full research, creative rationale and techniques.
