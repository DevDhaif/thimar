# Thimar - ثمار

A concept marketing site for a fictional Shariah-compliant micro-investment platform, built to showcase front-end, motion, RTL, and design-system engineering.

> Thimar is not a real company. Nothing on the site is a real financial product and no figure is real advice.

**Live sections:** bilingual hero, trust bar, product bento grid, "how it works", an interactive returns calculator, FAQ, security, and an app-download CTA.

## Highlights

- **Bilingual and RTL-first** - Arabic is the default language; every layout, animation, and icon mirrors correctly. Logical CSS properties throughout, Western digits forced in both locales, charts kept LTR per KSA convention.
- **Motion** - GSAP (ScrollTrigger, SplitText line reveals, DrawSVG) for scroll choreography, plus a custom WebGL liquid-mesh shader and a scroll-driven growth chart. All reduced-motion aware.
- **Self-hosted fonts** - Readex Pro variable, subset by script, served from the app (no external font requests).
- **SEO** - per-locale metadata, hreflang alternates, Open Graph image, JSON-LD (Organization, WebSite, FAQPage), sitemap, robots, web manifest.
- **Static** - both locales are prerendered (SSG); the Saudi Riyal glyph and the LinkedIn QR are generated at build time.
- **Accessible** - WCAG-AA contrast, visible focus rings, reduced-motion and reduced-transparency fallbacks.

## Stack

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · next-intl 4 · GSAP · Lenis · Phosphor Icons

## Getting started

```bash
pnpm install
pnpm dev      # http://localhost:3000  (redirects to /ar)
```

```bash
pnpm build    # production build (SSG)
pnpm start    # serve the build
pnpm lint
```

Set `NEXT_PUBLIC_SITE_URL` to your deployed origin so canonical URLs, sitemap, and JSON-LD resolve correctly.

## Structure

```
src/
  app/[locale]/      routes, layout, metadata, OG image
  app/               sitemap, robots, manifest, icon
  components/
    sections/        hero, trust, bento, how, calculator, faq, security, cta
    bento/           the six product micro-demos
    brand/           logo, card, phone mockup, riyal glyph, icons
    fx/              GSAP + WebGL: mesh, atmosphere, reveals, parallax, tilt
    layout/          header, footer, disclaimer, locale switch
    ui/              button, money, count-up
  i18n/              next-intl routing, request, navigation
  lib/               gsap setup, formatting, projection math, hooks
messages/            ar.json, en.json
public/fonts/        self-hosted Readex Pro (woff2)
```

## Deployment

Runs on any Node host (Vercel recommended). The Arabic-default redirect is handled by `src/proxy.ts` (Next.js 16 middleware), so a fully static export is not used.

## Credits

Concept, design, and build by [Dhaif](https://github.com/devdhaif). Fictional brand, for portfolio purposes only.
