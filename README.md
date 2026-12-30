# Meridian Construction & Design — Website

Premium construction company website built around the included house-construction
time-lapse film. The hero is a **scroll-driven film**: as you scroll, the empty plot
progressively builds itself into the completed luxury home (GSAP ScrollTrigger pins the
hero and scrubs through a preloaded frame sequence painted on a `<canvas>`).

## Run

```bash
npm install
npm run dev        # development server
npm run build      # production build -> dist/
npm run preview    # serve the production build
npm run typecheck  # TypeScript check
```

## Stack

- Vite + React + TypeScript
- GSAP + ScrollTrigger (pinned video hero, reveals, parallax, counters, process rail)
- Lucide icons
- Fraunces (display serif) + Manrope (UI sans) via Google Fonts

## The hero film (performance-optimized)

- **Mobile (<768px): no video at all.** Phones get a dedicated editorial hero
  (`src/components/HeroMobile.tsx`): the completed-home poster full-bleed with a slow
  Ken Burns drift, stacked CTAs and a stats strip. Zero video decoding and a fraction
  of the data. Services become a swipeable snap carousel; project cards go taller.
- **Desktop: preloaded frame sequence on `<canvas>`.** The film is extracted to 96
  WebP frames (`public/frames-desktop/`, 1280×720 q42, ~6.8MB total) preloaded 8 at a
  time behind a progress overlay, then painted with `drawImage()` as the scroll
  progress crosses each frame — no video decoder, no `currentTime` seeks, frame index
  updated directly from ScrollTrigger's smoothed progress. `public/hero-construction.mp4`
  (faststart, CRF 22) is kept only as an automatic failover (quantized seeks) if frame
  loading fails; a 7s timeout reveals the hero with whatever frames have arrived.

Source file: `Building_modern_house_time-lapse_c4a6cbaf_1080p.mp4` (repo root).
Posters `public/poster-start.jpg` / `public/poster-end.jpg` are frames extracted from
the film (start = empty plot, end = completed home) and double as the load fallback
and the CTA background. Regenerate all derivatives with ffmpeg if the film changes:

```bash
ffmpeg -ss 0.2 -i Building_modern_house_time-lapse_c4a6cbaf_1080p.mp4 -frames:v 1 -q:v 3 public/poster-start.jpg
ffmpeg -ss 3.7 -i Building_modern_house_time-lapse_c4a6cbaf_1080p.mp4 -frames:v 1 -q:v 3 public/poster-end.jpg
ffmpeg -i Building_modern_house_time-lapse_c4a6cbaf_1080p.mp4 -c:v libx264 -profile:v high -pix_fmt yuv420p -crf 22 -preset slow -c:a aac -b:a 96k -movflags +faststart public/hero-construction.mp4
mkdir public/frames-desktop && ffmpeg -i Building_modern_house_time-lapse_c4a6cbaf_1080p.mp4 -vf "scale=1280:720" -c:v libwebp -q:v 42 -preset picture public/frames-desktop/frame-%03d.webp
```

The frame count in `Hero.tsx` (`FRAME_COUNT = 96`) must match the extracted frames.
Other mobile optimizations: clip-path reveals and inner-image parallax are desktop-only
(they repaint per frame); gallery/service/about imagery uses responsive `srcset`
(700w/1200w/original) so phones don't download desktop-sized photos; the desktop hero
has no render loop — it paints only when the frame index changes, and the heavy
`frames-desktop/` payload is never requested on phones.

## Structure

- `src/App.tsx` — loader, scroll-progress hairline, global reveals/parallax/counters
- `src/components/Hero.tsx` — pinned scroll-scrubbed film hero (desktop canvas / phone switch)
- `src/components/HeroMobile.tsx` — dedicated no-video mobile hero
- `src/components/` — Navbar, About, Services, Projects (filter + lightbox), WhyUs,
  Process, Testimonials, Cta (quote form), Footer
- `src/data.ts` — all copy/content (services, projects, stats, process, testimonials)

## Before going live (placeholders to replace)

- Company name "Meridian", statistics (15+ / 250+ / 100% / 50+), and contact details in
  `src/data.ts` + `Cta.tsx` / `Footer.tsx` (currently a fictional `.example` address).
- Testimonials are explicitly marked as placeholders in the UI.
- Project photography is Unsplash stand-in imagery — swap for real project photos.
- The quote form validates inline and shows a confirmation; wire `onSubmit` in
  `src/components/Cta.tsx` to your CRM/mail endpoint.
- Social links in the footer point to platform homepages — update to real profiles.

## Accessibility & motion

- Skip link, labelled controls, visible focus rings, semantic landmarks.
- `prefers-reduced-motion`: loader, pinning, scrubbing and reveals are disabled; the
  hero shows the completed-home frame with its caption.
