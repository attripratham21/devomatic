# Devomatic Immersive Website

An original Lusion-inspired immersive website starter for Devomatic. It uses its own content, layout, visual language and generated artwork; it does not copy Lusion's proprietary code or assets.

## Requirements
- Node.js 20.9+
- npm

## Run locally
```bash
npm install
cp .env.example .env.local
npm run dev
```
Open http://localhost:3000.

## Configure Cal.com
Edit `.env.local` and set:
```env
NEXT_PUBLIC_CAL_URL=https://cal.com/YOUR-USERNAME/YOUR-EVENT
NEXT_PUBLIC_SITE_URL=https://devomatic.in
```
The current starter links consultation CTAs to this event URL. For an inline Cal.com embed, add the official Cal.com embed package or embed snippet for the exact event from your Cal.com account. Do not expose private API keys in browser code.

## Included
- Responsive homepage and navigation
- Fully internal Services directory and individual service detail pages
- Digital Workspace landing page and six dedicated service pages
- Products directory and individual product pages
- Industry directory and individual industry pages
- Portfolio directory and six case-study detail pages
- About, Contact, Pricing, FAQ, Resources, Blog and Booking pages
- Custom Three.js hero sculpture (no forced loader)
- GSAP ScrollTrigger reveal, staggered service transitions, scroll progress and hero camera choreography
- Animated orbit environments and interactive service exploration
- Digital Workspace interactive six-service selector
- Product, portfolio, process and contact sections
- Generated emerald 3D visual assets
- Next.js metadata, Open Graph, robots and sitemap
- Organization JSON-LD
- Reduced-motion support

## Before production
1. Verify all service descriptions and product capabilities.
2. Replace the concept portfolio panel with real, approved project screenshots and case studies.
3. Add actual Cal.com event URL.
4. Verify phone, email, address and legal pages.
5. Add Google Analytics and Search Console verification.
6. Validate JSON-LD and sitemap after deployment.
7. Run `npm run build` and test on mobile devices.

## Important
The included 3D hero is procedurally generated with Three.js. The supplied PNGs are high-quality static artwork for visual sections and fallback imagery; they are not animated 3D models.

## Updated positioning (December 2026)
Devomatic is positioned as an India-based product engineering and ongoing company-support partner for clients in the United States, United Kingdom, UAE/Dubai and Europe. The homepage now leads with product lifecycle support, extended-team delivery, white-label execution, QA, maintenance and technical operations rather than presenting Devomatic primarily as a one-off website agency.

The homepage motion layer includes an animated Three.js orbital product sculpture, pointer response, scroll-linked 3D movement, staged hero entrance, clipped section reveals, scroll parallax and interactive hover feedback. Motion respects the user's reduced-motion preference in the 3D scene and CSS.

Before launch, replace conceptual portfolio/product visuals and sample case-study copy with approved client work, confirm the actual service capacity and time-zone coverage, and set `NEXT_PUBLIC_CAL_URL` to the real booking event URL.

## Homepage immersive hero refresh
- Reworked `components/HeroScene.tsx` into a layered WebGL sculpture with interlocking torus-knot ribbons, transparent glass loops, orbiting panels, floating glass satellites and a particle field.
- Added pointer-responsive camera/object movement, continuous idle float/rotation, and GSAP scroll-linked rotation/scale/camera movement.
- Added generated hero artwork at `public/images/hero-floating-sculpture.png` plus floating interface chips and ambient orbital rings.
- The hero is designed to show its visual immediately, without a forced loading screen. Reduced-motion preferences disable continuous CSS motion and the Three.js animation loop.


## Editorial immersive design update (based on supplied Lusion design research)
- Introduced an editorial showreel-style visual panel with a large cinematic image, hover zoom and central interaction motif.
- Added a pinned product-journey scene: an animated 3D-inspired tunnel made from layered rings, a glowing product core, floating labels and scroll-controlled transformations.
- Added staggered word-by-word heading reveals using GSAP ScrollTrigger.
- Added project-image mask reveals and zoom interactions.
- Re-art-directed the visual system toward soft lavender/off-white, electric blue and deep ink, complementing the supplied blue Devomatic logo.
- Retained Devomatic-specific messaging and service architecture: international product engineering, QA, maintenance, technical support, white-label delivery and operational support from India.
- The Three.js hero sculpture's materials and lighting have been shifted from emerald to electric blue/chrome.
- Mobile layouts and reduced-motion fallbacks are included.


## Homepage product and work showcase
- Added image-led cards for Devomatic HMS, Devomatic Flow and Devomatic Learn.
- Added six selected-work cards: Chintan Chikitsa, Light Space Well Being, Hospital Management System, Property Operations Portal, AI Support Workspace and Digital Commerce Experience.
- Chintan Chikitsa and Light Space Well Being cards link to their live websites.
- Generated illustrative UI/website visuals are clearly identified as previews or concepts, not captured client screenshots.
- New local WebP assets live under `public/images/showcase/`.


## Full-site completion update (V10)
- Added three full editorial journal articles and individual article routes.
- Added Privacy Policy and Website Terms pages, with explicit notes to verify actual data flows and obtain jurisdiction-specific legal review.
- Added a branded 404 page.
- Added product preview imagery to the Products directory and individual product detail pages.
- Rebuilt the portfolio around two linked live wellness websites plus four clearly labelled illustrative product concepts; removed unsupported client names and performance metrics from the new portfolio index.
- Added project detail pages for all six selected-work entries.
- Added Journal, Contact, Privacy and Website Terms navigation links.
- Booking page now avoids embedding the generic Cal.com homepage when no real event URL is configured; it shows direct contact options instead.
- Updated homepage consultation CTA to route through the booking page.
- Removed an unverified 24/7 support promise and replaced it with support-by-agreement language.

## Production setup still required
1. Set `NEXT_PUBLIC_CAL_URL` to the actual public Cal.com event URL.
2. Replace the contact form's mailto fallback with a secure form/API integration (and configure spam protection).
3. Review Privacy Policy and Website Terms with counsel and align them with the actual vendors, analytics, form processing and jurisdictions.
4. Replace generated concept images with approved screenshots for any product or project that is already live.
5. Install dependencies and run `npm run build`; this environment's npm install attempt timed out, so a production build could not be verified here.


## V13 motion and contact update

- Added a site-wide animated ambient gradient and moving grid treatment, with reduced-motion support.
- Added a persistent WhatsApp contact action using the Devomatic contact number.
- Added a persistent Cal.com booking action and wired the booking page to https://cal.com/devomatic/15min.
- Updated the primary homepage and reusable subpage CTA sections to offer both booking and WhatsApp.


## December 30, 2026 UI and journal corrections
- Replaced the native desktop pointer with a subtle green outlined ring and center point; it is disabled for touch and reduced-motion users.
- Kept the midnight-blue ambient visual treatment and mouse-reactive liquid background.
- Changed the quick-contact dock to two wide, stacked pill buttons (WhatsApp and Book a call), matching the supplied footer screenshot rather than the small bottom-right floating stack.
- Added the article “Why Devomatic Supports Other Companies: Building Better Products Through Global Technology Partnerships” and updated the article renderer to display every paragraph/list item in its content arrays.
- Replaced the outdated contact email with contact@devomatic.in across the source.

The source changes have been inspected, but a production build has not been run because dependencies are not installed in this environment.


## December 30, 2026 UI and journal corrections
- Replaced the native desktop pointer with a subtle green outlined ring and center point; it is disabled for touch and reduced-motion users.
- Kept the midnight-blue ambient visual treatment and mouse-reactive liquid background.
- Changed the quick-contact dock to two wide, stacked pill buttons (WhatsApp and Book a call), matching the supplied footer screenshot rather than the small bottom-right floating stack.
- Added the article “Why Devomatic Supports Other Companies: Building Better Products Through Global Technology Partnerships” and updated the article renderer to display every paragraph/list item in its content arrays.
- Replaced the outdated contact email with contact@devomatic.in across the source.

The source changes have been inspected, but a production build has not been run because dependencies are not installed in this environment.


## SEO and Firebase update
- Page-specific canonical metadata and social metadata are generated through `lib/seo.ts`.
- Sitemap and robots routes are in `app/sitemap.ts` and `app/robots.ts`.
- Breadcrumb UI and BreadcrumbList structured data are included on detail pages.
- The contact form writes constrained enquiry documents to Firestore after Firebase configuration. See `FIREBASE-CONFIGURATION.md`.
- Deploy `firebase/firestore.rules` before enabling the live form.
- Firebase form submission does not send email notifications.
