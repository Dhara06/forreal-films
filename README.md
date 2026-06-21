# Atelier Noir — Cinematic Photography Portfolio

A timeless, cinematic portfolio template built for a wedding & brand
photography studio, using **Next.js 15 (App Router) + TypeScript +
Tailwind CSS**, with **GSAP/ScrollTrigger**, **Lenis**, **Framer Motion**,
and **SplitType** wired together for film-like motion.

## Theme

- **Mood:** Timeless · Elegant · Cinematic · Emotional
- **Palette:** Ivory `#F4F1E8` · Black `#0A0A0A` · Warm Gold `#BFA37A` · White `#FFFFFF`
- **Type:** Cormorant Garamond (display, used in regular + italic) paired with Inter (body/UI, set in wide-tracked uppercase for labels)
- **Signature motif:** viewfinder "frame corners" that appear on hover over every image, plus a pinned, scroll-scrubbed horizontal filmstrip in the Weddings section — scrolling the page literally rolls the reel.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Project structure

```
app/
  layout.tsx       — fonts (next/font), global SmoothScroll wrapper
  page.tsx          — assembles all sections
  globals.css       — tokens, grain texture, frame-corner motif, scrollbar
components/
  SmoothScroll.tsx  — mounts Lenis and syncs it to GSAP's ticker/ScrollTrigger
  Header.tsx        — fixed nav, transparent → ivory on scroll
  Hero.tsx          — full-bleed cinematic intro, SplitType title reveal
  Weddings.tsx      — editorial grid + pinned horizontal filmstrip (ScrollTrigger)
  Branding.tsx      — inverse (black) split layout for brand work
  Services.tsx      — four "chapters" with hover-reveal descriptions
  About.tsx         — portrait layout + pull quote + stats
  Contact.tsx        — CTA + minimal underline form
hooks/
  useSplitTextReveal.tsx — reusable SplitText line-reveal component
lib/
  gsap.ts           — registers ScrollTrigger once on the client
```

## Wiring explained

- **Lenis ↔ GSAP**: `SmoothScroll.tsx` creates the Lenis instance, calls
  `lenis.raf()` from `gsap.ticker`, and forwards Lenis's `scroll` event to
  `ScrollTrigger.update`, so every pinned/scrubbed animation tracks the
  eased scroll position instead of the native one.
- **SplitType reveals**: `SplitReveal` splits any heading into lines, wraps
  each line in a clipping span, and animates the inner span up from
  `yPercent: 110`. Pass `trigger="load"` for the hero (plays on mount) or
  `trigger="scroll"` (default) for everything below the fold.
- **Pinned filmstrip**: `Weddings.tsx` measures the track's scrollWidth and
  drives a horizontal `x` tween scrubbed to vertical scroll while the
  section is pinned — a classic GSAP "horizontal scroll" pattern.

## Replacing placeholder imagery

Every photo is currently a CSS gradient placeholder inside a `Frame`-style
`div` with `.frame-corners` for the hover motif. Swap these for real
photography with `next/image`:

```tsx
import Image from "next/image";

<div className="frame-corners relative aspect-[4/5] overflow-hidden">
  <span className="fc-tl" />
  <span className="fc-br" />
  <Image src="/images/your-photo.jpg" alt="..." fill className="object-cover" />
</div>
```

Add real images to `public/images/` and update the relevant components
(`Hero`, `Weddings`, `Branding`, `About`).

## Customizing copy & colors

- Studio name, nav links: `components/Header.tsx`
- Hero headline/subhead: `components/Hero.tsx`
- Filmstrip captions, grid labels: `components/Weddings.tsx`
- Service chapters & pricing note: `components/Services.tsx`
- Studio bio & stats: `components/About.tsx`
- Form fields & socials: `components/Contact.tsx`
- Color tokens & fonts: `tailwind.config.ts` (`ivory`, `ink`, `gold`, `paper`)
