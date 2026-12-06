# Sky Glass IPTV Website

A modern, editorial-style Next.js website for Sky Glass IPTV service, built with TypeScript, Tailwind CSS, and GSAP animations.

## Features

- **Modern Design System**: Custom design tokens with light/dark themes
- **Smooth Animations**: GSAP + ScrollTrigger + Lenis smooth scroll
- **Fully Responsive**: Mobile-first design (360px → 1920px)
- **Accessibility**: WCAG AA compliant, keyboard navigation, reduced motion support
- **SEO Optimized**: Metadata, OpenGraph, semantic HTML
- **Performance**: Next.js 14, optimized images (AVIF/WebP), lazy loading

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS + Custom CSS tokens
- **Animation**: GSAP, ScrollTrigger, Lenis, Framer Motion
- **Icons**: Phosphor Icons
- **Fonts**: Bricolage Grotesque (display), Inter (body)

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

```bash
npm run build
npm start
```

## Project Structure

```
skyglass-iptv/
├── app/
│   ├── layout.tsx          # Root layout with fonts and theme script
│   ├── page.tsx            # Main page composition
│   └── globals.css         # Global styles and Tailwind imports
├── components/
│   ├── Navbar.tsx          # Navigation bar with theme toggle
│   ├── Button.tsx          # Button component (primary/secondary/text)
│   ├── SectionHeader.tsx   # Section header with index
│   ├── ThemeToggle.tsx     # Light/dark mode toggle
│   ├── Accordion.tsx       # Accordion component for FAQ
│   ├── SmoothScroll.tsx    # Lenis smooth scroll provider
│   └── Footer.tsx          # Footer with links and legal
├── sections/
│   ├── Hero.tsx
│   ├── ValueProposition.tsx
│   ├── Pricing.tsx
│   ├── PriceComparison.tsx
│   ├── ValueExplainer.tsx
│   ├── WhatIs.tsx
│   ├── Features.tsx
│   ├── DeviceCompatibility.tsx
│   ├── IPTVPlayers.tsx
│   ├── AndroidGuide.tsx
│   ├── HowItWorks.tsx
│   ├── ResellerProgram.tsx
│   ├── Troubleshooting.tsx
│   ├── BenefitsGlance.tsx
│   └── FAQ.tsx
├── styles/
│   └── tokens.css          # Design system tokens
└── lib/
    └── theme.ts            # Theme management utilities
```

## Design System

### Color Palette

**Light Theme**
- Background: `#FFFFFF`
- Surfaces: `#F6F6F7`, `#EFEFF1`
- Text: `#111214` (primary), `#5B5F66` (secondary)
- Accent: `#0066FF`

**Dark Theme**
- Background: `#17191E`
- Surfaces: `#1E2127`, `#262A31`
- Text: `#ECEDEF` (primary), `#9CA1AB` (secondary)
- Accent: `#3385FF`

### Typography

- **Display**: Bricolage Grotesque (600)
- **Body**: Inter (400, 500)
- **Scale**: 12px → 120px (responsive)

### Spacing

8px base scale: 8, 16, 24, 32, 40, 48, 64, 80, 96, 128, 160, 192px

## Placeholders to Replace

1. **Device frame images** - Add real device mockups in Hero, WhatIs sections
2. **Logo/wordmark** - Replace text logo with brand asset
3. **Favicon** - Add `favicon.ico` to `/app`
4. **Social share image** - Add OpenGraph image (1200×630px)
5. **WhatsApp number** - Update `href="https://wa.me/"` with real number
6. **Contact details** - Add contact form or email links
7. **Legal pages** - Create Privacy Policy, Terms, Refund Policy pages
8. **Footer links** - Update placeholder links with actual pages

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Android)

## Performance Targets

- Lighthouse Performance: 90+
- Lighthouse Accessibility: 95+
- Lighthouse Best Practices: 90+
- Lighthouse SEO: 95+

## License

All rights reserved.
