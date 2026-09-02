# Maryam Fatima — Portfolio

A React + Vite portfolio styled as a code editor, built with **Tailwind CSS**
and animated heavily with **framer-motion**. Theme: deep purple + white,
with a violet → fuchsia → indigo gradient as the signature accent — no gray
anywhere in the palette.

## Getting started

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (usually http://localhost:5173).

## Build for production

```bash
npm run build
npm run preview
```

## Project structure

```
tailwind.config.js        # purple/white theme colors, gradients, keyframes
postcss.config.js
src/
  main.jsx
  App.jsx                  # wires everything, including the ambient layers
  index.css                 # Tailwind directives + font import
  data/
    profile.js               # <-- edit this: name, role, projects, skills, links
  hooks/
    useTypedLines.js          # hero typewriter effect
    useActiveSection.js       # nav tab highlighting on scroll
  components/
    BackgroundBlobs.jsx        # ambient floating gradient shapes (fixed, behind content)
    ScrollProgress.jsx          # gradient bar tracking scroll position
    CursorGlow.jsx               # gradient glow that trails the pointer (desktop)
    Nav.jsx                       # spring entrance, animated dot + underline
    Hero.jsx                       # letter-by-letter name reveal, spinning gradient ring
    About.jsx
    Projects.jsx                   # renders ProjectCard for each project
    ProjectCard.jsx                 # 3D tilt-on-hover + cursor-tracking glow
    Skills.jsx                       # spring pop-in tags, hover wiggle
    Contact.jsx                       # spinning conic-gradient border
    Footer.jsx
```

## Theme

Defined once in `tailwind.config.js`:
- `ink` / `panel` / `panel2` / `border` — purple-based surfaces (no gray)
- `muted` — a light lavender used for secondary text instead of gray
- `violet` / `fuchsia` / `indigo` / `pink` — the accent family
- `gradient-brand` / `gradient-conic` / `gradient-radial-glow` — the shared
  gradients used across the hero, nav, cards, and contact card

Change these in one place to retheme the whole site.

## Animations (framer-motion)

This build leans in on motion:
- **Ambient**: floating blurred gradient blobs behind all content
  (`BackgroundBlobs`), a scroll-linked progress bar (`ScrollProgress`), and a
  gradient glow that follows the cursor (`CursorGlow`, desktop only).
- **Hero**: the name animates in letter by letter with a spring, the code
  block sits inside a continuously spinning conic-gradient ring, and the
  typewriter effect (`useTypedLines`) types out the code sample.
- **Nav**: springs in on load; the active tab gets an animated dot and a
  gradient underline that slides between tabs (`layoutId`).
- **Projects**: each `ProjectCard` tilts in 3D toward the cursor
  (`useMotionValue` + `useTransform` + `useSpring`) with a glow that tracks
  the pointer inside the card, on top of a staggered spring entrance.
- **Skills**: groups pop in with a spring stagger; individual tags pop in
  after, and wiggle slightly on hover.
- **Contact**: the card has a continuously spinning gradient border; each
  link slides and highlights on hover, with a bouncy tap state.

All scroll-triggered reveals use `viewport={{ once: true }}` so they don't
replay on every scroll up/down. framer-motion respects
`prefers-reduced-motion` for these automatically; the hand-rolled typewriter
effect checks it directly and shows the full text immediately when reduced
motion is requested.
