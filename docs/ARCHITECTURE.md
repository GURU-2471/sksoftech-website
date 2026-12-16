# SK Softech Digital (`sksoftechnewversion`) — Complete Website Architecture & Engineering Blueprint

> **Project:** SK Softech & Digital Marketing — *"Your Digital Growth Partner"*  
> **Branch:** `sksoftechnewversion` (branched off `main` at `4e1154d`)  
> **Production Domain:** `https://www.sksoftechdigital.com`  
> **Location & Contact:** Pune, Maharashtra • `+91 91681 26717` (`tel:+919168126717`) • `sksoftech2026@gmail.com`  
> **Local Dev Port:** `3000` *(Port `3001` is strictly reserved for SwayamUrja)*  
> **Ownership & Licensing:** 100% original code & custom visuals — **Zero** copied HighTechIT code/images, **Zero** CC BY 4.0 footer credits, **Zero** paid-license lock-in.

---

## 1. Vision & Dual-Audience Approach

`sksoftechnewversion` is a **pure clean-slate rebuild** (removing `/case-study/swayam-urja` and all cluttered old-site widgets) modeled on **HighTechIT's clean, proven corporate agency layout** and powered by **SK Softech's 11-service business catalog (from the Service & Price Guide PDF)**.

### How It Wins Both Audiences
1. **Non-Technical Business Owners (Shops, Clinics, Salons, Restaurants, Real Estate, Institutes, Startups):**
   - Plain, clear business English with zero developer jargon or code snippets.
   - Familiar, uncluttered section rhythm: immediately see *who we are*, *what we build*, *6 relatable industry solutions*, *real articles*, *our team*, *client reviews*, and *how to reach us*.
   - **No public price walls** on the site—every service clearly explains *what you get* and *who it's best for*, with the complete Price Guide & custom quote delivered upon inquiry (*1-business-day SLA*).
2. **Technical Reviewers & Enterprise Evaluators:**
   - Zero legacy bloat (no jQuery, Bootstrap 5, Owl Carousel, or WOW.js)—rebuilt natively on **Next.js 16 App Router + React 19 + Tailwind CSS v4 + Framer Motion**.
   - Every UI element actually works: real **Instant Site Search modal** (where HighTechIT had a dead icon), real **Contact & Quote API** backed by **Neon PostgreSQL + Prisma**, real **Dynamic Admin CMS (`/admin`)**, **HMAC-SHA256 signed `HttpOnly` sessions + `bcryptjs` + 5-role RBAC**, **Indian DPDP Act opt-in consent**, persistent rate limiting, and full **SEO/AEO/GEO JSON-LD**.

---

## 2. High-Level System Architecture

```mermaid
flowchart TB
    subgraph Client["Client Layer (Desktop 1440px & Mobile >= 360px)"]
        UI["Next.js 16 + React 19 + Tailwind CSS v4<br/>HighTechIT-Inspired Clean Multi-Page UI"]
        Search["Working Instant Search Modal<br/>(Services, Projects, Blog)"]
    end

    subgraph App["Next.js 16 App Router (Server + Edge)"]
        MW["Security Middleware<br/>HMAC-SHA256 Session Check + Security Headers"]
        SSR["Server Components (RSC)<br/>SSR Baseline Metrics, Canonicals, JSON-LD"]
        PubAPI["Public APIs<br/>/api/contact, /api/newsletter, /api/jobs,<br/>/api/careers/apply, /api/analytics/track, /api/health"]
        AdmAPI["Protected Admin APIs (5-Role RBAC)<br/>/api/admin/*"]
    end

    subgraph Security["Security & Validation Layer"]
        RL["Persistent IP Rate Limiter (429) + Honeypot"]
        Zod["Zod Schema Validation + HTML Sanitization + DPDP Consent"]
        Auth["Signed HttpOnly Cookie + bcryptjs + Prisma User RBAC"]
    end

    subgraph Data["Data & Services Layer"]
        Neon[("Neon Serverless PostgreSQL<br/>Prisma ORM — Single Source of Truth")]
        Fallback["Next.js Server Cache + Typed Static Fallbacks"]
        SMTP["Nodemailer (Gmail SMTP)<br/>Non-blocking Lead Notifications"]
    end

    UI --> MW
    Search --> SSR
    MW --> SSR
    MW --> PubAPI
    MW --> AdmAPI

    PubAPI --> RL --> Zod --> Neon
    PubAPI --> SMTP
    AdmAPI --> Auth --> Zod --> Neon
    SSR --> Fallback --> Neon
```

---

## 3. Visual Identity & Design System (100% Original & Free)

| Token | Hex | Purpose |
| :--- | :--- | :--- |
| `--color-surface` | `#FFFFFF` | Primary page canvas — crisp, trustworthy, high-readability |
| `--color-surface-subtle` | `#F8FAFC` | Alternating section backgrounds & soft cards |
| `--color-primary` | `#1842B6` | Royal Blue — navbar, primary buttons, icons, badges, hover curtains |
| `--color-primary-hover` | `#123394` | Deep Royal Blue — button hover & focus rings |
| `--color-accent` | `#26D48C` | Emerald / Mint — stats strip, highlights, secondary pills, corner frames |
| `--color-navy` | `#0A1628` | Deep Navy — top utility bar, hero dark scrim, footer |
| `--color-ink` | `#0F172A` | Primary headings (AAA contrast on white) |
| `--color-muted` | `#475569` | Body copy (AA+ contrast on white) |
| `--color-testimonial-idle` | `#E6F4EE` | Soft mint surface for inactive testimonial carousel cards (pops to `#FFFFFF` when centered) |

- **Typography (`next/font/google` — SIL OFL, 100% Free):** `Saira` (`500/600/700`) for geometric display headings; `Inter` (`400/500/600`) for clean body & UI text.
- **Icons (`lucide-react` — MIT):** Crisp, lightweight tree-shaken SVGs.
- **Signature Pure-CSS Micro-Interactions (Zero jQuery/WOW.js):**
  - **Service Cards:** Smooth top-down Royal Blue curtain hover reveal flipping icon to Mint Green and text to white.
  - **Project Cards:** Top-left Mint (`#26D48C`) & bottom-right Royal Blue (`#1842B6`) corner-accent frames that fade out as a centered project badge reveals on hover.
  - **Blog Cards:** Floating category pill, overlapping circular author avatar, and smooth sliding `Share ->` social pill.
  - **Team Cards:** Top Mint bar + CSS `clip-path` chevron behind a double-bordered circular portrait (`1.05x` hover zoom).
  - **Testimonials Carousel:** Centered active card elevates from soft mint (`#E6F4EE`) to pure white (`#FFFFFF`) with soft shadow.
  - **Navbar Dropdown:** Smooth desktop hover/click reveal + accessible keyboard navigation.

---

## 4. Homepage Section-by-Section Flow (HighTechIT Parity, Zero Bloat)

| # | Section | What It Shows for SK Softech |
| :--- | :--- | :--- |
| **1** | **Top Utility Bar** *(Desktop)* | Pune, Maharashtra location • `sksoftech2026@gmail.com` • Clean tagline (*"We help businesses grow online with websites, software & digital marketing"*) • 4 social icon buttons |
| **2** | **Sticky Primary Navbar** | `SK Softech` dual-tone wordmark • Links: `Home`, `About`, `Services`, `Projects`, `Pages` dropdown (`Our Blog`, `Our Team`, `Testimonials`), `Contact` • Prominent Call CTA (`+91 91681 26717`) • **Working Instant Search Modal button** |
| **3** | **2-Slide Full-Width Hero Carousel** | Custom 100% original visuals + dark scrim + pill indicators & arrows.<br/>• **Slide 1:** *Websites, E-Commerce & Custom Business Software* — plain-English value prop + `Explore Services` & `Contact Us` pill CTAs.<br/>• **Slide 2:** *Social Media, Reels, SEO/AEO/GEO & Paid Ads* — plain-English growth prop + `Explore Services` & `Contact Us` pill CTAs. |
| **4** | **Verified Stats Strip** *(Mint `#26D48C`)* | 4 SSR-rendered metrics (animated on scroll via `IntersectionObserver`, never `0+` in HTML): **`50+`** Projects Completed • **`35+`** Happy Clients • **`3+`** Years Experience • **`11`** Core Digital Verticals |
| **5** | **About Section** | Overlapping dual clean visuals on left + *"Your Digital Growth Partner in Pune"* plain-English positioning copy on right + `More About Us` CTA → `/about` |
| **6** | **Services Section** *(3×2 Curtain-Hover Grid)* | 6 flagship service cards with top-down Royal Blue curtain hover: **Website Development**, **E-Commerce Stores**, **Software & App Development**, **SEO, AEO & GEO**, **Social Media & Reels**, **Google & Meta Ads** + `View All 11 Services` CTA → `/services` |
| **7** | **Projects / Solutions Grid** *(3×2 Corner-Accent Cards)* | 6 relatable Industry Solution cards matching the PDF's target buyers (editable via `/admin`): **Clinic & Hospital Website**, **Retail E-Commerce Store**, **Real Estate & Builder Portal**, **Restaurant & Cafe Website**, **Billing & CRM Software**, **Local SEO & Social Growth** |
| **8** | **Blog & Insights** *(3-Column Grid)* | 3 Neon-backed business articles (Website Planning, E-Commerce Essentials, SEO/AEO/GEO Explained) with category pill, overlapping author badge, and sliding `Share ->` pill → `/blog/[slug]` |
| **9** | **Team Carousel** | Clean responsive carousel with Mint top chevron + double-bordered circular portraits (managed via `/admin/team`, zero fabricated personas) |
| **10** | **Testimonials Carousel** | Centered-card carousel (soft mint → crisp white active card) showing real verified reviews from `/admin` + direct **Google Business Reviews** link |
| **11** | **Contact Section** | 3 info cards (Pune Address, Call `+91 91681 26717`, Email `sksoftech2026@gmail.com`) + 2-column Mint container: **Left** = Pune Google Maps embed; **Right** = Working Quote/Contact `<form>` with Service selector, affirmative **DPDP consent checkbox**, and 1-business-day SLA |
| **12** | **4-Column Dark Footer + Back-to-Top** | Brand bio + social links • `Quick Links` (`About`, `Services`, `Projects`, `Blog`, `Contact`) • `Legal & Info` (`Privacy Policy`, `Terms & Conditions`, `Service Guide`) • `Contact Us` (Pune, `+91 91681 26717`, `sksoftech2026@gmail.com`) • Clean SK Softech copyright (zero third-party template credits) • Fixed circular Mint Back-to-Top button |

---

## 5. Multi-Page App Router Sitemap & PDF Service Catalog

### Public Pages
- `/` — Full HighTechIT-inspired Homepage (12 clean sections above).
- `/about` — Company story, 4-step transparent workflow, core team, honest commercial terms.
- `/services` — **Complete 11-Category Catalog from your PDF**, organized into **4 clean tabs** (zero public prices — clear deliverables, turnaround, *"Best for"* tags, and 1-click **"Request Quote / Price Guide"** linking to `/contact?service=...`):
  1. **Websites & E-Commerce:** Website Development (Landing → Basic → Business → Premium → Custom), E-Commerce Stores (Starter → Business → Premium → Custom), Website Maintenance & Redesign.
  2. **Software & Apps:** Business Automation, Billing, Inventory, CRM, Android & Custom Web Apps.
  3. **Search & Paid Growth:** SEO, AEO & GEO; Google Ads & Meta Ads Management; Complete Monthly Digital Marketing Packages.
  4. **Social, Branding & Content:** Social Media Management, Graphic Designing, Reels & Video Editing, Content Creation & Influencer Marketing.
- `/projects` — Full filterable Industry Solutions & Client Work showcase (CMS-driven).
- `/blog` & `/blog/[slug]` — Neon-backed articles with clean reading typography & share buttons.
- `/team` — Dedicated Team page (matching HighTechIT's `Pages` dropdown).
- `/testimonials` — Dedicated Testimonials & Google Business Reviews page.
- `/contact` — Dedicated Contact & Quote page with service pre-fill (`?service=...`), Pune map, and DPDP opt-in.
- `/brochure` — Clean, typo-free printable Service Guide (fixing the PDF's blank `9.`, unnumbered Software heading, duplicate `Best for:`, and `https://`).
- `/privacy`, `/terms`, `/not-found` — Legal pages with self-referencing canonicals & clean 404 page.

### Clean Removal of Old Website Artifacts (on `sksoftechnewversion`)
- **Removed:** `/case-study/swayam-urja`, `WebsiteSlidesShowcase`, `RealClient3DShowcase`, `WebsiteTour`, `AIChatWidget`, `FloatingWhatsApp`, `TechMarquee`, and old dark-theme pricing/hero components.
- **Preserved & Hardened:** `/admin/*` CMS dashboard and all core backend APIs.

---

## 6. Frontend Engineering Standards

- **Server Components First:** All public pages fetch from Neon Postgres on the server (with typed static fallbacks) so HTML arrives complete for both users and search crawlers.
- **Client Islands Only Where Needed:** Navbar mobile drawer, Search Modal (using native `<dialog>` per Modern Web Guidance), Hero Carousel, Team/Testimonials Carousels, Services Tabs, and Contact Form.
- **Mobile-First Hygiene:** Zero horizontal overflow down to `360px` & `390px`; minimum `44×44px` touch targets on all interactive controls; `max-h-[90vh] overflow-y-auto` on modals; `prefers-reduced-motion` support.
- **Performance Targets:** Lighthouse Performance `>= 90`, Accessibility `>= 95`, Best Practices `>= 95`, SEO `100`, LCP `< 2.5s`, CLS `< 0.05`.

---

## 7. Backend, Database & Data Management (Neon PostgreSQL + Prisma)

### Single Source of Truth (Eliminating JSON Split-Brain)
- **Primary Database:** **Neon Serverless PostgreSQL** via Prisma ORM (`DATABASE_URL` pooled for runtime, `DATABASE_URL_UNPOOLED` for migrations).
- **Remove Ephemeral JSON Writes:** Remove local filesystem `lib/storage.ts` writes from `POST /api/contact` so all inquiries, quotes, blog posts, services, projects, team members, testimonials, and audit logs live reliably in Neon Postgres.
- **Resilient SSR Reads:** Create `lib/data/siteData.ts` with cached Prisma queries + typed static fallback arrays so public pages stay fast and never crash on cold starts.
- **Schema Enhancements (`prisma/schema.prisma`):**
  - Add `consentGiven Boolean @default(false)` and `consentTimestamp DateTime?` to `Inquiry`, `QuoteRequest`, and `Application`.
  - Add `pillar String?`, `bestFor String?`, and `turnaround String?` to `Service`.
  - Add `RateLimitBucket` model for persistent IP rate limiting across serverless instances.

### API Architecture
| Group | Endpoints | Controls |
| :--- | :--- | :--- |
| **Public** | `POST /api/contact`, `POST /api/newsletter`, `POST /api/careers/apply`, `GET /api/jobs`, `GET /api/search`, `POST /api/analytics/track`, `GET /api/health` | Persistent IP Rate Limit (`429 Retry-After`), Zod validation + HTML tag stripping, honeypot spam trap, affirmative DPDP consent check, non-blocking Gmail alert |
| **Admin (Protected)** | `/api/admin/auth`, `/api/admin/content`, `/api/admin/analytics`, `/api/admin/team`, `/api/admin/export`, `/api/admin/audit-logs` | Strict `401` if unauthenticated, `403` if role insufficient, every mutation recorded in immutable `audit_logs` |

---

## 8. Security & Indian DPDP Act Compliance

| Control | Current (`main`) | Upgraded (`sksoftechnewversion`) |
| :--- | :--- | :--- |
| **Admin Auth** | Hardcoded `"sksofttech@2026"` fallback + forgeable static cookie `"authenticated_admin_sksoftech"` | **HMAC-SHA256 signed `HttpOnly`, `Secure`, `SameSite=Lax` session token** verified in `middleware.ts` + **`bcryptjs`** hashes against Prisma `User` table + **5-Role RBAC** (`SUPER_ADMIN`, `MARKETING_SALES_HEAD`, `PROJECT_MANAGER`, `RECRUITER`, `EDITOR`) |
| **Zero Hardcoded Secrets** | Default password in source code | All credentials & secrets strictly in `.env` / hashed in Neon `users` table |
| **DPDP Consent** | None | Affirmative, **unchecked-by-default** consent checkbox (`useState(false)`) on Contact & Careers forms, persisted with timestamp in Postgres |
| **Rate Limiting** | In-memory `Map` | DB-backed persistent sliding window (`5 req / 15 min` on login & public forms) returning `429` |
| **Security Headers** | Basic headers | `Strict-Transport-Security`, `X-Frame-Options: SAMEORIGIN`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` |
| **Audit Logging** | Partial | Immutable `audit_logs` for logins, failed attempts, CMS updates, inquiry status changes & exports |

---

## 9. SEO, AEO & GEO Architecture

- **Technical SEO:** Unique `<title>`, `<meta name="description">`, and self-referencing `canonical` URL on every route; single `<h1>` per page; dynamic `sitemap.ts`; `robots.ts` shielding `/admin` & `/api`; dynamic `opengraph-image.tsx`.
- **AEO & GEO:** Clean `Organization`, `LocalBusiness` (Pune), `Service`, and `FAQPage` JSON-LD schemas synchronized with visible page copy so both Google and AI engines accurately represent SK Softech.

---

## 10. Phased Implementation Roadmap

1. **Phase 0 — Local Setup:** `npm install`, `prisma generate`, verify Neon DB connection.
2. **Phase 1 — Security & DB Hardening:** Upgrade `prisma/schema.prisma`, build `lib/session.ts`, harden `middleware.ts` & `/api/admin/auth`, remove JSON split-brain from `/api/contact`, add `/api/search`, seed `SUPER_ADMIN` from `.env`, update `GEMINI.md` on this branch.
3. **Phase 2 — Design System & Layout Shell:** Configure `Saira` + `Inter`, Light-First Corporate CSS tokens, Top Utility Bar, Sticky Navbar + Working Search Modal, 4-Column Dark Footer, Back-to-Top button; delete `/case-study/swayam-urja` and unused old-site components.
4. **Phase 3 — Homepage (All 12 Clean Sections):** 2-Slide Hero Carousel (custom visuals), SSR Stats Strip, About, 3×2 Curtain-Hover Services, 3×2 Corner-Accent Industry Solutions, 3-Column Blog, Team Carousel, Testimonials Carousel, Contact + Pune Map + DPDP Form.
5. **Phase 4 — Dedicated Inner Pages:** `/about`, `/services` (4 tabs covering all 11 PDF verticals), `/projects`, `/blog` + `/blog/[slug]`, `/team`, `/testimonials`, `/contact`, `/brochure` (typo-free Service Guide), `/privacy`, `/terms`, `/not-found`, plus updated `sitemap.ts` & `JsonLd.tsx`.
6. **Phase 5 — Verification & QA:** `npm run lint`, `npm run build`, security endpoint probes (`401`/`400`/`429`), Chrome DevTools desktop (`1440px`) + mobile (`390px` & `360px`) audit (zero overflow, zero console errors, `44×44px` touch targets), and clean commits on `sksoftechnewversion`.
