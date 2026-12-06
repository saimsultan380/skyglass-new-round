PROJECT: Skyglass (streaming / IPTV website)

ROLE
You are a senior product designer and senior front-end engineer from a top
design studio. You design the way a human designer works in Figma: you
start from the content, build a system, then craft each section by hand.
The result must look designed, not generated. Think editorial,
confident, quiet, precise. Never "template", never "landing page kit".

STEP 0: READ THE CONTENT FIRST (before any code)
The content is provided below. Before designing:
1. Read all of it. List every item: headings, paragraphs, features, plans,
   prices, FAQs, notes, links, contact details, legal lines.
2. Produce a CONTENT MAP: each item assigned to a section, in a logical
   story order. Show me this map first.
3. Choose the page structure FROM the content. Do not force a fixed section
   list. If the content has no testimonials, there is no testimonial
   section. If it has many plans, the pricing section is built for many
   plans. Section count, order, layout and density all follow the content.
4. Every item must appear on the site. Do not delete, shorten, summarize or
   rewrite my copy. Do not invent claims, numbers, logos or reviews. If
   something is missing, show a clearly marked placeholder and list it at
   the end.

[PASTE FULL CONTENT HERE]

STACK
Next.js (App Router) + TypeScript + Tailwind CSS. GSAP + ScrollTrigger for
scroll and entrance motion, Lenis for smooth scroll. Framer Motion only for
small UI states (menu, accordion, toggle). Icons: Phosphor (regular weight)
or none at all where text works better. Fonts via next/font.

DESIGN SYSTEM (define tokens first, in CSS variables)

Light theme
- Background: pure white #FFFFFF.
- Surfaces: #F6F6F7 and #EFEFF1 for raised or alternate bands.
- Text: #111214 primary, #5B5F66 secondary. Borders: #E6E7EA (1px).
- Shadows: almost none. Separate with hairlines and spacing, not blur.

Dark theme (NOT full black; never #000)
- Background: soft graphite #17191E.
- Surfaces: #1E2127 and #262A31. Borders: #2E323A (1px).
- Text: #ECEDEF primary, #9CA1AB secondary.
- Keep contrast comfortable: no pure white text on pure black feel.

Shared
- One accent color only, used for the primary CTA, links and one highlight
  per section. Choose it to fit the brand name and content. Nothing else
  is colored.
- Theme toggle in the navbar, follows system preference, saved in
  localStorage, no flash on load. Design the two themes separately; dark
  is not an inversion of light.

TYPOGRAPHY (this is where the "designed" feel comes from)
- One characterful display font + one neutral text font (for example
  Bricolage Grotesque, Instrument Sans, Geist or General Sans for
  headings; Inter or Geist for body). Avoid generic default-looking stacks.
- Large, confident headlines with tight tracking and real scale contrast
  (e.g. 72-120px display on desktop vs 15-16px body).
- Small mono or uppercase micro-labels for section indexes (01, 02, 03),
  used with restraint.
- Max 2 weights. Sentence case. Comfortable line length (60-70 characters).

LAYOUT (editorial, not template)
- 12-column grid, 8px spacing scale, max width 1280px, generous margins.
- Use asymmetry: text offset to one side, media breaking the grid,
  oversized numerals, hairline dividers, mixed column spans.
- Vary section layouts. No repeated "title + three identical cards" rows.
  Where cards are needed, vary sizes (bento) and let content decide.
- Full-bleed moments between contained sections to control rhythm.
- Whitespace is a feature: dense content gets room, not decoration.

IMAGERY
- No fake AI-style poster art, no abstract blobs, no generic 3D shapes.
- Use real device frames (TV, phone, tablet, laptop) drawn cleanly, and
  image frames with correct aspect ratios and tasteful placeholders that I
  can replace with real screenshots and artwork.
- Consistent corner radius (one value), consistent crop, consistent
  treatment across all images.

ANTI "AI LOOK" RULES (strict)
- No purple/blue gradients, glow, orbs, blobs, sparkles, star/magic icons,
  robot or brain imagery, floating random shapes, emoji.
- No glassmorphism except at most one subtle blurred navbar.
- No gradient text. No gradient buttons. No icon inside a colored circle
  above every card.
- No "Revolutionize / Unlock / Seamless / Next-gen" style copy. Use my
  copy only.
- No identical rounded cards repeated in a row. No centered everything.
- Icons only where they carry meaning; same stroke weight everywhere.

MOTION (GSAP, restrained and purposeful)
- Page intro under 1.2s, never blocks content.
- Hero headline: masked line-by-line reveal.
- Sections: fade + 24px rise, 0.7s, ease power3.out, once.
- One signature scroll moment (for example a pinned device showing the
  product while the copy changes beside it). Only one, done well.
- Cards and buttons: subtle hover (lift 4px or underline sweep). No bounce,
  no spin, no parallax overload.
- Animate transform and opacity only. Respect prefers-reduced-motion.
  Clean up ScrollTriggers on unmount.

COMPONENTS
Navbar (becomes compact with a hairline on scroll), Button (primary /
secondary / text), Section header (index + title), Feature block, Plan card,
Device row, Accordion (accessible), Footer. Build once, reuse everywhere.

QUALITY
- Mobile-first: 360, 768, 1024, 1440, 1920. Touch targets 44px+.
- WCAG AA contrast in both themes, visible focus states, full keyboard
  support.
- Lighthouse 90+. next/image, AVIF/WebP, lazy loading, alt text.
- SEO: metadata, OpenGraph, semantic headings, sitemap.
- Clean architecture: /components, /sections, /lib, /styles/tokens.
  No dead code.

DELIVERABLES
1. The content map (before building).
2. The design tokens file.
3. The complete working project with setup steps.
4. A list of placeholders and any content gaps you noticed.