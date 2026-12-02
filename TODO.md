# Omphix Digital — Delivery ToDo

## 1. Brand foundation and site shell
- [x] Deep midnight/navy (#050B24 / #0A1438) surfaces with electric violet/purple (#5B1BFF / #6E2BFF) and bright cyan/electric blue (#00B8FF) accents, plus crisp off-white/soft slate reading surfaces. (Brand tokens in `client/src/index.css`; verified in compiled CSS.)
- [x] A distinctive Omphix logo mark and wordmark built in code (the referenced "Mphix Digital Logo.png" was not supplied with the brief), favicon, and consistent brand metadata. (`Logo.tsx`, `logo-mark.png`, `favicon.svg`, `app.config.ts` logoUrl.)
- [x] Sticky site header with anchor navigation and a working mobile menu. (Accessible dialog, focus trap, Escape/scroll lock, `Header.tsx`.)
- [x] Footer with direct South African business contact details (email, phone, Johannesburg location, business hours). (`Footer.tsx`.)
- [x] No mention of losing a child, grief, or personal bereavement anywhere on the site. (Copy scan clean.)
- [x] No mention of wanting to become a partner, partner programs, or Microsoft certifications anywhere on the site. (Copy scan clean.)

## 2. Hero section
- [x] Crisp headline and subcopy highlighting resilient IT management, cloud infrastructure, and practical AI & data systems for modern organizations. ("Built to hold. Engineered to move." + subcopy.)
- [x] Primary action "Request a Consultation" and secondary action "Explore Capabilities". (Both linked to the relevant sections.)
- [x] Animated geometric brand visual echoing continuity, forward momentum, and purposeful building; restrained and performant. (Orbiting SVG rings, pulsing nodes, floating status chips; reduced-motion aware.)

## 3. Purpose & Approach section
- [x] Concise section reflecting intentionality, adaptability, and building systems meant to last, expressed in a polished, corporate-friendly voice. (Principles bento: Intentional by design, Adaptable by default, Built to last, plus "The Omphix standard".)

## 4. Services grid
- [x] Interactive/hover-responsive bento cards for IT Managed Services, Cloud Services, and AI & Data. (7/5/12 bento grid with lift, glow, and arrow transitions.)
- [x] Flexible UI icons (shifting geometric nodes, fluid lines, adaptable status indicators) that animate gently. (Three custom animated SVG icons.)
- [x] IT Managed Services card covers proactive monitoring, responsive helpdesk and endpoint support, patch and asset lifecycle management, security operations, and clear SLA-backed reliability.
- [x] Cloud Services card covers cloud architecture, workload migrations, secure hosting, identity and access controls, backup/resilience, and ongoing cost optimization.
- [x] AI & Data card covers data readiness, governance, analytics foundations, and practical AI workflows engineered around security, privacy, and measurable business impact.
- [x] Clear deliverables listed on every card; a service-level action pre-fills the inquiry form's Area of Interest. (Selection nonce syncs the select, scrolls with reduced-motion support, focuses the field.)

## 5. How We Work section
- [x] Three clear stages — Discover & Architect → Build & Secure → Operate & Evolve — with subtle step transitions and concrete outputs per stage. (Staggered reveals plus animated connector line.)

## 6. Contact / inquiry section
- [x] Clean intake form with Name, Company, Email, Area of Interest, and Message fields.
- [x] Client-side and server-side validation with clear, human error messages. (Trimmed Zod schema on both sides; tRPC error formatter returns the first friendly message.)
- [x] Submissions are saved to the managed database through a public tRPC procedure with basic spam protection. (Honeypot + per-client rate limit; verified insert and cleanup.)
- [x] Clear success feedback after submission and graceful failure messaging. (Reference number, focused status heading, role="alert" error banner.)

## 7. Discoverability, responsiveness and polish
- [x] Page title 30–60 characters, meta description 50–160 characters, 3–8 meta keywords, Open Graph and Twitter Card metadata, JSON-LD organization data. (48-char title, 155-char description, 5 keywords, 1200×630 OG image.)
- [x] `/manus-routes.json` route manifest served correctly. (HTTP 200, application/json.)
- [x] Subtle scroll reveals and gentle hover transitions, disabled for users who prefer reduced motion. (Reveal wrapper + CSS media query + JS scroll choice.)
- [x] Fully responsive layout across desktop, tablet and mobile; no horizontal overflow. (Grid breakpoints reviewed; contact email overflow fixed; stacked cards at laptop widths.)
- [x] TypeScript check and production build pass. (`pnpm check`, `pnpm build`.)

## 8. WhatsApp support
- [x] Floating, responsive WhatsApp support button linked to the business WhatsApp account `+27 69 218 6736`, opening a new chat with the pre-filled message “Hi, I need support with Omphix Digital.” (`WhatsAppSupport.tsx`; `https://wa.me/27692186736`.)

## 9. Delivery
- [x] Delivered change saved as a checkpoint on origin/main. (WhatsApp support checkpoint `cf3faabc76457986d20f0f2f2b9e9be97898251a`; prior site delivery checkpoint `d86274afb0c3089a5156c29292aca553a9bb0697`.)
- [x] Preview verified through HTTP checks (page, health, route manifest, inquiry validation path). (GET / 200, /api/health ok, /manus-routes.json 200 JSON, invalid inquiry 400 with friendly message, valid inquiry stored and test row removed.)
