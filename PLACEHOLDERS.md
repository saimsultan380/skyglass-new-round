# Placeholders & Content Gaps Audit

Per `prompt.md` Rule 4 (*"Do not delete, shorten, summarize or rewrite my copy. Do not invent claims, numbers, logos or reviews. If something is missing, show a clearly marked placeholder and list it at the end"*), all missing destinations, screenshots, and source-copy discrepancies are documented below.

---

## 1. Visual Screenshot Placeholders (Hardware Frames)
Cleanly drawn architectural hardware frames (`6px` consistent radius, exact aspect ratios) have been built in `components/DeviceFrame.tsx` with clearly marked replaceable screen slots:

1. **Hero Smart TV 16:9 Screen** (`sections/Hero.tsx`)
   - Target path: `/public/images/hero-tv-ui.webp` (`16:9`, recommended `1920×1080`)
2. **What Is IPTV Laptop / Player 16:10 Screen** (`sections/WhatIs.tsx`)
   - Target path: `/public/images/player-overview.webp` (`16:10`, recommended `1600×1000`)
3. **Android Handset 9:18 Screen** (`sections/AndroidGuide.tsx`)
   - Target path: `/public/images/android-app-ui.webp` (`9:18`, recommended `900×1800`)

*(Note: Your `logo-transparent.PNG` was processed into `/public/images/logo-light.png` and a dark-surface legible `/public/images/logo-dark.png` so the navbar and footer brand marks render cleanly in both themes without flash.)*

---

## 2. Contact, Trial & Action URL Placeholders
`content.md` includes CTAs for WhatsApp, Contact Us, Free Trial, Installation Guide, and Reseller Panel, without providing external URLs, phone numbers, or email addresses:

1. **WhatsApp Number** (`components/Footer.tsx`)
   - Marked on-page as `[PLACEHOLDER: WHATSAPP] https://wa.me/44XXXXXXXXXX`
2. **Customer Support Email / Desk** (`components/Footer.tsx`)
   - Marked on-page as `[PLACEHOLDER: SUPPORT DESK] support@yourdomain.co.uk`
3. **Production Domain** (`app/layout.tsx`, `app/sitemap.ts`, `app/robots.ts`)
   - Currently set to `https://skyglassiptv.co.uk` — update `metadataBase` and `sitemap.ts` to your live domain before deployment.
4. **Legal & Affiliation Pages** (`components/Footer.tsx`)
   - Marked on-page as `[PLACEHOLDER: Privacy Policy]`, `[PLACEHOLDER: Terms of Service]`, `[PLACEHOLDER: Affiliation Notice]`, and `[PLACEHOLDER: © YEAR PROVIDER ENTITY]`.
   - Note: FAQ #2 explicitly advises users to check the provider's identity and affiliation statements; ensure your legal entity name and non-affiliation notice are completed in `components/Footer.tsx`.

---

## 3. Content Gaps & Discrepancies Noticed in `content.md`
Because `prompt.md` forbids rewriting your copy, every line from `content.md` was preserved verbatim. However, you should review these internal inconsistencies in `content.md`:

1. **12-Month Monthly Equivalent (`£4.15` vs `£4.17`)**:
   - Line 36 states: *"You will get the best value at **£4.15** if you choose a yearly or 12-month IPTV plan."*
   - Lines 110 & 122 state: **£4.17/month** (`£50 ÷ 12 = £4.166...`, which rounds to `£4.17`).
2. **Channel Count (`22,000+` vs `20K+`)**:
   - Plan cards (lines 42, 54, 66, 79) list **`22,000+ Live TV Channels`**.
   - Benefits at a Glance (line 360) lists **`20K+ Live TV Channels`**.
3. **Connection Limit Details**:
   - Plan cards do not specify the number of connections per plan, Step 01 says *"Choose the connection option that suits your viewing needs"*, and Benefits at a Glance (line 364) states **`5 Supported Connections`**. Clarify whether `£10–£50` includes 1 connection or up to 5 connections.
4. **Downloader Code Pending**:
   - FAQ #7 notes: *"The verified code for this website should be published in the installation guide once the destination has been confirmed."* No numerical Downloader code is present in `content.md` yet.
5. **Standalone Installation Guide URL**:
   - Multiple sections link to *"Installation Guide"* (`#guide`, currently anchored to the 4-step setup section). If you plan a dedicated multi-device tutorial page (`/installation-guide`), update `#guide` links once that copy is ready.
