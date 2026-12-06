# Content Map — Sky Glass IPTV

Every heading, paragraph, list item, plan detail, table cell, CTA, and FAQ from `content.md` is accounted for verbatim below and mapped in logical editorial story order. Zero copy has been deleted, shortened, summarized, or rewritten.

---

## Metadata & SEO (`app/layout.tsx`, `app/sitemap.ts`, `app/robots.ts`)
- **SEO Title**: `Sky Glass IPTV | Sky Glass App IPTV & Buy IPTV Subscription`
- **Meta Description**: `Buy Sky Glass IPTV! Download IPTV Skyglass app, compare UK IPTV subscription plans, check compatible devices and get simple Sky glass setup guide. Contact Us!`

---

## Global Chrome (`components/Navbar.tsx`)
- Brand mark (`logo-light.png` / `logo-dark.png` derived from `logo-transparent.PNG`)
- Section navigation links (`Plans`, `Features`, `Devices`, `Setup Guide`, `Reseller`, `FAQ`)
- Primary CTA (`View IPTV Subscription Plans` → `#pricing`)
- Theme toggle (Light / Dark, follows system preference, persisted in `localStorage` with zero flash)
- Accessible mobile drawer (`< 1024px`) with 44px+ touch targets

---

## Hero (`sections/Hero.tsx`) — Contained 12-Col Asymmetric Split
- **H1**: `Sky Glass IPTV | Download Sky Glass App IPTV | Buy IPTV UK Subscription`
- **Paragraph 1**: `Discover Sky Glass IPTV and explore a convenient way to enjoy 4K IPTV UK streaming on compatible devices. Watch television, channels (BBC, Sky, ITV, and more), movies, all sports, news, web series, and more on Sky Glass IPTV.`
- **Paragraph 2**: `The Sky Glass app brings together an easy-to-navigate viewing experience, while Skyglass IPTV helps users explore available entertainment options, installation guidance, and subscription information.`
- **Paragraph 3**: `Viewers can use Skyglass IPTV on Smart TV, Firestick, Android, iOS, iPhone, Windows, MAG Box, Enigma2 & many more. Get started with clear Sky Glass IPTV setup instructions, explore IPTV Skyglass available plans, and find the right guidance for your device.`
- **CTAs**:
  1. `View IPTV Subscription Plans` (`#pricing`)
  2. `Get Sky Glass IPTV Free Trial` (`#trial`)
  3. `Contact Us` (`#contact`)
- **Visual**: Architectural 16:9 Smart TV hardware frame + companion mobile frame breaking the grid edge with clearly marked replaceable screen slots (`[PLACEHOLDER: 16:9 TV UI Screenshot]`).

---

## Section 01 — UK Provider Overview (`sections/ValueProposition.tsx`) — Full-Bleed Raised Band, Offset Editorial Split
- **H2**: `Best Skyglass IPTV Provider in the UK to Get Premium IPTV Streaming`
- **Lead Paragraph**: `Sky Glass IPTV and Skyglass IPTV: Explore premium streaming options, flexible subscriptions, and easy setup guidance across the UK.`
- **Body Paragraph**: `Enjoy a simple Sky Glass IPTV experience with quick activation, easy setup, and helpful support. Access available British live TV, sports, movies, and on-demand entertainment through compatible devices. Choose a flexible IPTV UK subscription, explore HD and 4K content, and start streaming with your Skyglass IPTV login.`
- **CTA**: `Contact Us` (`#contact`)

---

## Section 02 — Benefits & Metrics at a Glance (`sections/BenefitsGlance.tsx`) — Architectural Hairline Strip
*(Positioned early-to-mid or after Troubleshooting per content flow; kept in exact `content.md` sequence as Section 13 below so document story order matches `content.md` 1:1.)*

---

## Section 02 — Subscription Plans (`sections/Pricing.tsx`, `#pricing`) — 12-Col Asymmetric Bento (3 Standard + Featured 12-Month)
- **Index**: `01`
- **H2**: `Choose the Best Sky Glass IPTV Subscription Plan`
- **Subtitle 1**: `Find the best deals on IPTV Sky Glass - #1 HD Premium IPTV UK Streaming Services at the best discounted rates.`
- **Subtitle 2**: `Starting from £10 per month & You will get the best value at £4.15 if you choose a yearly or 12-month IPTV plan.`
- **Plan Cards (4)**:
  1. `1 MONTH` | `Duration: One month` | `STANDARD` | `£10` | `CATALOGUE CATEGORIES` + 6 verbatim checklist items
  2. `3 MONTHS` | `Duration: Three months` | `STANDARD` | `£20` | `CATALOGUE CATEGORIES` + 6 verbatim checklist items
  3. `6 MONTHS` | `Duration: Six months` | `STANDARD` | `£30` | `CATALOGUE CATEGORIES` + 6 verbatim checklist items
  4. `12 MONTHS` | `Duration: Twelve months` | `STANDARD` | `£50` | `BEST VALUE` | `CATALOGUE CATEGORIES` + 6 verbatim checklist items
- **Checklist Items (all 4 plans)**:
  - `✓ 22,000+ Live TV Channels`
  - `✓ 100,000+ Movies & TV Series`
  - `✓ HD, Full HD & 4K Streaming`
  - `✓ EPG & Catch-Up TV`
  - `✓ Compatible with All Devices`
  - `✓ 24/7 Customer Support`
- **CTAs**:
  1. `View Skyglass IPTV Pricing` (`#compare`)
  2. `Contact Us` (`#contact`)

---

## Section 03 — Price Comparison & Longer-Term Value (`sections/PriceComparison.tsx` + `sections/ValueExplainer.tsx`, `#compare`)
### Part A: Comparison Table (`sections/PriceComparison.tsx`) — Full-Bleed Surface Band
- **Index**: `02`
- **H2**: `Compare Skyglass IPTV Subscription Prices`
- **Intro**: `Choose the Sky Glass IPTV subscription that suits your viewing needs and budget. Whether you want a short-term option or a full year of access, compare the available plans and find the right option.`
- **Columns**: `Subscription` | `Price` | `Monthly Equivalent` | `Suitable For`
- **Rows**:
  - `1 Month` | `£10` | `£10.00/month` | `New users looking for a flexible starting option.`
  - `3 Months` | `£20` | `£6.67/month` | `Regular viewers looking for better monthly value.`
  - `6 Months` | `£30` | `£5.00/month` | `Users who prefer extended access.`
  - `12 Months` | `£50` | `£4.17/month` | `Long-term users looking for the lowest monthly cost.`
- **CTA**: `WhatsApp Us for Subscription` (`[PLACEHOLDER: WhatsApp URL]`)

### Part B: Value Breakdown (`sections/ValueExplainer.tsx`, `#trial`) — Offset 4-Col Intro + 8-Col Hairline Ledger
- **H2**: `Get More Value With a Longer Subscription`
- **Intro**: `If you plan to use Sky Glass IPTV regularly, a longer subscription can offer better value over time.`
- **Items**:
  - `1 Month: A flexible option for new users who prefer a shorter commitment.`
  - `3 Months: A suitable choice for regular viewers who want access for a few months.`
  - `6 Months: A longer option for users who prefer fewer renewal periods.`
  - `12 Months: The best value option, offering the lowest equivalent monthly cost of just £4.17 compared with the shorter plans.`
- **Closing Paragraphs**:
  - `With the 12-month subscription, you can enjoy a full year of access while paying less per month than you would with shorter subscription options.`
  - `Compare the available plans and choose the duration that suits your needs.`
- **CTAs**:
  1. `View Subscription Plans` (`#pricing`)
  2. `Get a 24-hour Free Trial` (`#contact`)

---

## Section 04 — What Is Sky Glass IPTV? (`sections/WhatIs.tsx`) — Signature Pinned Scroll Moment
- **Index**: `03`
- **H2**: `What Is Sky Glass IPTV?`
- **Paragraph 1**: `Sky Glass IPTV is an internet-based streaming solution that allows users to access available television content through compatible devices and IPTV applications.`
- **Paragraph 2**: `Unlike traditional cable or satellite TV, IPTV delivers content over an internet connection. Users need a compatible IPTV player and valid subscription details to access the available content.`
- **Paragraph 3**: `If you are exploring Sky Glass IPTV or Skyglass IPTV, remember that an IPTV app and a subscription are different. Installing an app alone does not provide access to channels or on-demand entertainment.`
- **CTAs**:
  1. `View Subscription Plans` (`#pricing`)
  2. `Check Installation Guide` (`#guide`)
- **Signature Scroll Moment**: Cleanly drawn laptop/tablet player frame pinned on desktop via GSAP `ScrollTrigger` while the 3 conceptual blocks (Streaming Solution → Internet Delivery → App vs. Subscription) advance alongside it, updating the active diagram state inside the screen placeholder.

---

## Section 05 — Core Features (`sections/Features.tsx`, `#features`) — Asymmetric Editorial Bento + CTA Band
- **Index**: `04`
- **H2**: `Why Do Millions of Users Trust Our IPTV Service in the UK?`
- **Intro**: `Discover what makes Sky Glass IPTV worth exploring. From an easy-to-use Sky Glass app to flexible subscription options, we focus on making your IPTV streaming experience simple and convenient.`
- **8 Numbered Features**:
  - `1. Extensive Entertainment Library` — `Explore a wide selection of live TV channels, movies, and TV series, bringing different entertainment categories together through your Sky Glass IPTV experience.`
  - `2. HD, Full HD & 4K Streaming` — `Enjoy available streaming quality options, including HD, Full HD, and 4K, depending on your device, internet connection, and content availability.`
  - `3. Anti-Freeze Technology` — `Experience smoother IPTV streaming with anti-freeze technology designed to help reduce interruptions and buffering during supported live TV and on-demand playback.`
  - `4. EPG & 7-Day Catch-Up` — `Stay informed with an Electronic Programme Guide (EPG) and access supported catch-up content, making it easier to follow programmes and revisit recent broadcasts.`
  - `5. Easy Installation & Setup` — `Get started with easy IPTV Sky Glass app installation guidance, helping you configure compatible devices without unnecessary technical complications or confusing instructions.`
  - `6. Flexible IPTV Subscription Plans` — `Choose from 1, 3, 6, and 12-month Sky Glass IPTV subscription plans to find an option that matches your viewing preferences and budget.`
  - `7. Multi-Device Compatibility` — `Access your IPTV experience on supported Firestick, Android, and other compatible devices, with connection limits depending on your selected subscription plan.`
  - `8. Helpful Customer Support` — `Get assistance with installation, account access, and common technical issues so you can find clear answers whenever you need help.`
- **Embedded Callout**:
  - **H3**: `Ready to Explore Sky Glass IPTV?`
  - **Copy**: `Choose your preferred subscription, explore the available features, and get started with a plan that suits your entertainment needs.`
  - **CTAs**: `View Skyglass IPTV Installation Guide` (`#guide`) | `Get Started Today` (`#pricing`)

---

## Section 06 — Supported Devices (`sections/DeviceCompatibility.tsx`, `#devices`) — 12-Col Split + Architectural Device Matrix
- **Index**: `05`
- **H2**: `Sky Glass IPTV Compatibility and Supported Devices`
- **Paragraph 1**: `One of the most common questions about IPTV applications is whether they work on a particular television or streaming device.`
- **Paragraph 2**: `The answer depends on the application version, operating system, hardware, and installation method.`
- **Paragraph 3**: `The following table provides a general compatibility overview. Confirm the exact supported models before installation.`
- **9 Device Rows** (`Firestick / Fire TV`, `Android Devices`, `Android Box`, `Smart TV`, `Roku Devices`, `iPhone / iOS Devices`, `macOS / Windows`, `STB / MAG Box`, `Enigma2`) with exact model lists.
- **CTAs**: `View Installation Guide` (`#guide`) | `Get a 24-hour Free Trial` (`#contact`)

---

## Section 07 — Recommended IPTV Players (`sections/IPTVPlayers.tsx`, `#players`) — Full-Bleed Directory Table
- **Index**: `06`
- **H2**: `Best IPTV Players for Sky Glass IPTV`
- **Intro**: `Choose a compatible IPTV player for your device to load your Sky Glass IPTV subscription. App availability varies by model, operating system, region, provider login format, and installed app version.`
- **Table Headers**: `Platforms` | `Recommended IPTV Players`
- **11 Platform Rows**: Verbatim copy for `Firestick / Fire TV`, `Android TV / Boxes`, `Samsung / LG Smart TVs`, `iOS Apps`, `Apple TV Apps`, `Windows Apps`, `macOS Apps`, `Roku Devices`, `MAG / STB Devices`, `Formuler Devices`, `Enigma2 Devices`.

---

## Section 08 — Sky Glass for Android (`sections/AndroidGuide.tsx`, `#android`) — 2-Column Editorial Advisory + Android Phone Frame
- **Index**: `07`
- **H2**: `Sky Glass for Android`
- **Paragraphs**:
  - `If you are looking for sky glass for android, first check whether your device supports the application.`
  - `Android phones, tablets, Android TV devices, and Android TV Boxes can have different installation requirements. An APK designed for one Android environment may not work correctly on another.`
  - `Before downloading, check:`
- **Checklist**:
  - `Your Android version.`
  - `Available storage.`
  - `Device compatibility.`
  - `The authenticity of the installation file.`
  - `Whether the application requires separate account details.`
- **Sub-section**:
  - **H3**: `Sky Glass App Android Installation`
  - `The installation process generally involves obtaining the compatible application, installing it through an approved method, and following the account setup instructions.`
  - `If you are using an APK, only use a download source that has been verified by the application provider.`
  - `For detailed instructions, visit our Installation Guide.`

---

## Section 09 — How It Works (`sections/HowItWorks.tsx`, `#guide`) — Oversized Numeral Process Columns
- **Index**: `08`
- **Eyebrow**: `HOW IT WORKS - 4 EASY STEPS to Get IPTV Skyglass`
- **H2**: `START STREAMING WITH SKY GLASS IPTV IN FOUR SIMPLE STEPS` (styled in editorial sentence/display case while preserving exact text)
- **4 Steps**:
  - `STEP 01` — `CHOOSE YOUR PLAN` — `Select your preferred Sky Glass IPTV subscription plan from the available 1, 3, 6, or 12-month options. Choose the connection option that suits your viewing needs.`
  - `STEP 02` — `COMPLETE YOUR PAYMENT` — `Complete your order using one of the payment methods available. Follow the payment instructions to ensure your subscription request is processed successfully.`
  - `STEP 03` — `RECEIVE YOUR SKY GLASS IPTV LOGIN` / `GET YOUR LOGIN DETAILS` — `Once your payment is confirmed, receive your Skyglass IPTV login credentials and installation instructions through your registered email or WhatsApp, depending on the delivery method offered.`
  - `STEP 04` — `START WATCHING IPTV` / `CONNECT AND ENJOY` — `Open a compatible IPTV player on your supported device, enter your Sky Glass IPTV login details, and follow the setup instructions to access available live TV, movies, series, and on-demand entertainment.`
- **CTAs**: `Contact Us` (`#contact`) | `WhatsApp Us` (`[PLACEHOLDER: WhatsApp URL]`)

---

## Section 10 — Reseller Programme (`sections/ResellerProgram.tsx`, `#reseller`) — Full-Bleed Alternate Band, Asymmetric Split
- **Index**: `09`
- **Eyebrow**: `BECOME OUR PARTNER`
- **H2**: `Start Your Sky Glass IPTV Reseller Business`
- **Body**: `Grow your business with the Sky Glass IPTV reseller programme. Offer IPTV subscription plans to your customers, manage accounts through a dedicated reseller panel, and build your own customer base. Get the tools and guidance you need to manage your reseller activities without handling the technical infrastructure yourself.`
- **H3**: `Sky Glass IPTV Reseller Panel Benefits`
- **6 Benefits**: `Wholesale Credit Options`, `Dedicated Reseller Panel`, `Simple Subscription Activation`, `Reseller Support`, `Marketing Assistance`, `Business Flexibility` (all with exact descriptions).
- **CTA**: `Get Skyglass IPTV Reseller Panel` (`#contact`)

---

## Section 11 — Troubleshooting (`sections/Troubleshooting.tsx`, `#troubleshooting`) — Sticky Left Header + Right Accessible Accordion
- **Index**: `10`
- **H2**: `Common Sky Glass IPTV Problems and Their Solutions`
- **Intro**:
  - `Even when an application is installed correctly, users may sometimes experience technical problems.`
  - `Understanding the possible causes can help you identify the right solution.`
- **5 Accordion Topics**:
  1. `Sky Glass IPTV Is Not Working`
  2. `Sky Glass IPTV Login Not Working`
  3. `Sky Glass IPTV Buffering`
  4. `Sky Glass IPTV App Not Installing`
  5. `Movies or Live TV Not Loading`
- **CTAs**: `Contact Customer Support` (`#contact`) | `Troubleshooting Guide` (`#troubleshooting`)

---

## Section 12 — Benefits and Features at a Glance (`sections/BenefitsGlance.tsx`) — Hairline Metric Ledger + 4 Service Pillars
- **Index**: `11`
- **H2**: `Sky Glass IPTV Benefits and Features at a Glance`
- **4 Service Pillars**:
  - `Quick IPTV Subscription Activation`
  - `Secure Payment Options`
  - `Flexible Subscription Plans`
  - `Free IPTV Trial Available`
- **6 Key Metrics**:
  - `20K+ Live TV Channels`
  - `100K+ Movies & TV Series`
  - `4K Ultra HD Streaming`
  - `99.9% Service Uptime`
  - `5 Supported Connections`
  - `24/7 Customer Support`

---

## Section 13 — Frequently Asked Questions (`sections/FAQ.tsx`, `#faq`) — Asymmetric 4-Col Index + 8-Col Accordion
- **Index**: `12`
- **H2**: `Frequently Asked Questions About Sky Glass IPTV`
- **15 Q&A Items**: Questions `1` through `15` and their exact answers verbatim from `content.md`.

---

## Footer & Contact Anchor (`components/Footer.tsx`, `#contact`)
- Navigation anchors to every page section (`Plans`, `Compare Prices`, `Features`, `Supported Devices`, `IPTV Players`, `Android Setup`, `How It Works`, `Reseller Panel`, `Troubleshooting`, `FAQ`)
- Clearly marked placeholders (no invented claims, numbers, or fake contact details):
  - `[PLACEHOLDER: WhatsApp Number — e.g. +44 XXXX XXXXXX]`
  - `[PLACEHOLDER: Support Email — e.g. support@yourdomain.co.uk]`
  - `[PLACEHOLDER: Legal / Affiliation Statement & Policy Links — Privacy Policy, Terms of Service, Refund Policy]`
