# Tropea — White Coconut Oil

A magical, animated product website for **Tropea White Coconut Oil (750 ml)**,
crafted by **[NebultaX](https://nebultax.com)**.

Built with real modern web technology — not a single HTML file:

- **Next.js 15** (App Router) + **React 19** + **TypeScript**
- Product bottle photo
  golden oil, a canvas-drawn label using the real logo, orbiting droplets
  and a halo ring
- **Framer Motion** — loader, staggered headline reveal, scroll parallax,
  scroll progress bar and reveal-on-scroll sections
- **next/image** + **next/font/local** for fast images and self-hosted type.
  The Fraunces and Manrope Latin variable fonts from Google Fonts are bundled
  in `app/fonts/` with their SIL Open Font Licenses, so builds do not fetch them.

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:3000

Production build:

```bash
npm run build
npm run start
```

Deploy easily on Vercel: import the folder/repo and deploy — no extra config.

## Business details (from Facebook)

WhatsApp **074 119 3166**, call **076 447 9628**, prices
**750 ml Rs. 1,260 / 500 ml Rs. 860**, free delivery on 3 × 750 ml,
based in Morawaka with island-wide delivery — taken from Tropea's
public Facebook profile on 16 Dec 2026. All of it lives in
**`lib/site.ts`**; verify prices there before going public.

## Replace the images later

All section images are listed in one place — `images` in **`lib/site.ts`**.
Drop new files into `public/images/` and point the paths at them, or use an
`https://images.unsplash.com/...` URL (already allowed in `next.config.mjs`).

Current images:

| File | Used for |
| --- | --- |
| `public/images/tropea-bottle.png` | Hero bottle + final CTA (your image, transparent) |
| `public/images/tropea-logo.png` | Logo (trimmed, transparent) |
| `public/images/detail-*.jpg` | Story, benefit cards, ritual banner, gallery — detail crops from your bottle image, ready to swap |

## Project structure

```
app/
  layout.tsx      Fonts + SEO metadata
  page.tsx        All sections: hero, story, uses, ritual, 3D product,
                  WhatsApp order form, steps, gallery, FAQ, footer
  globals.css     Full design system + animations + responsive rules
components/
lib/
  site.ts         WhatsApp number, links, replaceable image paths
public/images/    Logo, bottle and section images
```

## Notes

- The order form writes the WhatsApp message for the customer and shows a
  live preview. Price and delivery are confirmed on WhatsApp, as in the
  original site.
- Animations respect `prefers-reduced-motion`.
- Footer credit: **Website crafted by NebultaX · nebultax.com**
