# Jordan Vale — Portfolio (Organic Brutalism Theme)

A production-ready personal portfolio built with **Next.js 14**, **Tailwind CSS**, and **Framer Motion**. The design aesthetic is **"Organic Brutalism"** — a warm cream/bone light theme with raw ink-black typography, terracotta/rust accents, hand-drawn SVG doodle decorations, and wildly asymmetric editorial layouts.

Think: a luxury art director's sketchbook crossed with a Bauhaus manifesto.

## 🎨 Design Aesthetic

- **Theme:** Light — cream, bone, ink-black, rust/terracotta, sage
- **Typography:** Playfair Display (editorial serif) + Space Mono (technical) + DM Sans (body)
- **Layout:** Asymmetric, ruled-paper backgrounds, left margin line, editorial column grids
- **Personality:** Deliberate, handcrafted, warm but structured

## ✨ Unique Features

| Feature | Description |
|---|---|
| **Magnetic cursor** | Ink-blob shaped cursor ring with spring physics, morphs on hover/click |
| **3D tilt cards** | Projects use `perspective` + `rotateX/Y` physics on mouse move |
| **SVG path draw-on** | Hand-drawn doodle paths animate in on scroll (wave, star, diamond) |
| **Stacked paper hero** | Three layered "paper" cards with staggered rotation reveal |
| **Scrolling marquee** | Infinite ticker with serif italic text and rust diamond separators |
| **Accordion timeline** | Click-to-expand experience entries with animated height |
| **Letter-paper form** | Contact form styled as ruled writing paper with ink underlines |
| **Ruled line backgrounds** | CSS repeating-gradient mimics notebook paper throughout |
| **Parallax hero** | `useScroll` + `useTransform` depth effect on scroll |
| **Typewriter roles** | Cycling role titles with a blinking cursor |

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

```bash
# Build for production
npm run build
npm start
```

## 📁 Project Structure

```
/app
  layout.tsx      → Playfair Display + Space Mono + DM Sans fonts, metadata
  page.tsx        → All section assembly
  globals.css     → Paper grain, ruled lines, cursor styles, ink borders

/components
  /ui
    MagneticCursor.tsx   → Blob-ring cursor with spring tracking
    Navbar.tsx           → Hand-underline active states, mobile drawer
    BackToTop.tsx        → Ink-shadow floating button
  /sections
    Hero.tsx         → Stacked paper cards + parallax + typewriter
    Marquee.tsx      → Infinite scrolling serif ticker
    About.tsx        → Asymmetric editorial layout + SVG wave
    Skills.tsx       → Brutalist table format + animated ink bars
    Projects.tsx     → Full-bleed editorial cards + 3D tilt
    Experience.tsx   → Click-to-expand accordion timeline
    Contact.tsx      → Letter-paper form aesthetic
    Footer.tsx       → Minimal ink-on-cream footer

/data
  portfolio.ts    → All content — update this first!

/hooks
  useMagneticHover.ts  → Magnetic button hover effect
  useTiltCard.ts       → 3D perspective tilt on mouse
  useTypewriter.ts     → Typewriter cycling text

/lib
  animations.ts   → inkReveal, stampIn, slideUp, pathDraw variants
```

## 🎨 Customization

### Update Content
Edit `/data/portfolio.ts` — name, bio, skills, projects, experience, socials.

### Colors
Edit `tailwind.config.ts`:
```ts
colors: {
  cream: '#F5F0E8',      // Page background
  rust: '#C4522A',       // Primary accent
  ochre: '#C9922A',      // Secondary accent
  sage: '#5C7A5E',       // Tertiary / availability
  ink: '#1A1208',        // Text / borders
}
```

### Fonts
Swap `Playfair_Display`, `Space_Mono`, `DM_Sans` in `app/layout.tsx` and update `tailwind.config.ts` `fontFamily`.

## 📝 Notes

- Contact form logs to `console.log` — wire up Resend, Formspree, or similar
- All animations respect `prefers-reduced-motion` via Framer's `useReducedMotion`
- Custom cursor is hidden on touch devices (no `mousemove` event)
- `box-shadow` used for ink-offset shadows, not `filter: drop-shadow`

## 📄 License

MIT
