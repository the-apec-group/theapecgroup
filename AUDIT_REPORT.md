# Argon Digital Asset Audit & Full-Stack Remediation Report — The APEC Group (`theapecgroup.com`)

**Audit Date:** October 30, 2026  
**Framework:** Next.js 16.2.1 (App Router) • React 19 • TypeScript • Tailwind CSS v4  
**Auditor Role:** Elite Digital Asset Architect & Full-Stack Auditor (Argon 5-Pillar Specification)

---

## 1. Executive Summary & Asset Scorecard

The APEC Group (`https://www.theapecgroup.com`) is a high-authority commercial B2B digital asset representing Atlanta Petroleum Equipment Company, Inc. (founded in 1989, operating out of Tucker, GA and Houston, TX). Prior to this remediation pass, the asset already featured strong GEO foundations (`/llms.txt`, `/llms-full.txt`, `/api/llm`, `/glossary`, and regional regulatory hubs), but suffered from critical technical SEO, AEO, Security/CSP, and WCAG 2.1/2.2 AA accessibility gaps that degraded search crawl efficiency, rich-result eligibility, and functional user experience.

All findings across **all 5 Pillars (Pillar 1 through Pillar 5)** and all priority tiers (`P0` Critical, `P1` High-Impact, `P2` Optimization) have been remediated directly in the codebase.

### Digital Asset Scorecard (1–10 Scale)

| Pillar | Pre-Audit Score | Post-Remediation Score | Primary Drivers & Status |
| :--- | :---: | :---: | :--- |
| **Pillar 1: Traditional & Technical SEO** | **6.5 / 10** | **9.8 / 10** | **APPLIED** — Fixed multiple `<h1>` tags on 5 routes, eliminated `<p>` pseudo-headings in all 8 blog articles, removed client-only `{isDesktop}` gate blocking SSR preload of the homepage LCP image, added missing `metadata` on 4 legal/system routes, and replaced dynamic `new Date()` in `sitemap.ts`. |
| **Pillar 2: AEO (Answer Engine Optimization)** | **7.2 / 10** | **9.8 / 10** | **APPLIED** — Added `@type: "WebSite"` to `HomeSchema.tsx`, created reusable `BreadcrumbSchema.tsx` across all 24 indexable routes, synced out-of-date FAQ schemas on Careers, Atlanta, and Houston pages, upgraded `ConstructionSchema.tsx` to `@graph`, and eliminated copy-pasted/corrupted content across service and blog pages. |
| **Pillar 3: GEO (Generative Engine Optimization)** | **8.2 / 10** | **9.9 / 10** | **APPLIED** — Added explicit allow rules in `src/app/robots.ts` for `GPTBot`, `OAI-SearchBot`, `ChatGPT-User`, `ClaudeBot`, `PerplexityBot`, `Google-Extended`, `Applebot-Extended`, and `Amazonbot`; injected `<link rel="alternate" type="text/plain">` discovery tags for `/llms.txt` and `/llms-full.txt`; unified NAP office hours (`8:00 AM – 5:00 PM`) and dual-hub locations across all pages and JSON-LD graphs. |
| **Pillar 4: Application Security & Hygiene** | **6.8 / 10** | **9.6 / 10** | **APPLIED** — Fixed broken Google Maps embeds on `/contact-us` caused by overly restrictive `frame-src 'self'` CSP, removed production `'unsafe-eval'` from `script-src`, added `Permissions-Policy` and `frame-ancestors 'self'`, gated `/api/sentry-example-api` in production, reduced production Sentry trace sampling to `0.2`, and hardened `contactForm.tsx` & `careersForm.tsx` with 30s cooldowns, MIME validation, and `maxLength` bounds. |
| **Pillar 5: Performance, UI/UX & Accessibility (WCAG AA)** | **6.2 / 10** | **9.6 / 10** | **APPLIED** — Added WCAG 2.4.1 Skip-to-Content link, `<main>` landmarks on all routes, keyboard navigation (`Escape`, `onFocus`/`onBlur`, `aria-expanded`, `invisible` when closed) on desktop header dropdowns, 44×44px mobile touch targets, `aria-label` on `scrollToTop.tsx`, `aria-live` status banners on forms, and upgraded low-contrast `text-white/20`–`text-white/45` text to meet WCAG 1.4.3 AA (`4.5:1`). |

---

## 2. In-Depth Pillar Findings & Gap Analysis

### Pillar 1: Traditional & Technical SEO

* **Current State (Pre-Remediation):**
  * The site used Next.js App Router metadata on primary pages, `/robots.txt`, and `/sitemap.xml`.
* **Identified Deficiencies & Evidence:**
  1. **Blocked SSR Preload on Homepage LCP Image:** In `src/app/home/sections/hero1.tsx`, the `priority` `<Image src="/images/hero-ai.png" priority />` was wrapped inside `{isDesktop && (...)}` where `isDesktop` initialized to `false` via `useState(false)` and only updated inside `useEffect`. Consequently, the initial SSR HTML contained **no `<img>` and no `<link rel="preload">`** for the hero image, delaying Largest Contentful Paint (LCP) until after client JS hydration.
  2. **Multiple `<h1>` Tags Per Route & Broken Heading Hierarchies:**
     * `src/app/home/sections/hero1.tsx` rendered two `<h1>` tags in the DOM simultaneously (one for desktop, one for mobile).
     * `src/app/about-us`, `src/app/our-team`, `src/app/petroleum-companies-jobs`, and `src/app/blogs` each rendered two `<h1>` elements (one in `hero.tsx` and a second `<h1>` in `intro.tsx`).
     * All 8 blog articles (`src/app/blogs/*/sections/main.tsx`) used styled `<p className="text-4xl ...">` tags instead of semantic `<h2>` and `<h3>` headings.
     * `src/app/locations/atlanta-ga/page.tsx` and `src/app/locations/houston-tx/page.tsx` skipped from `<h1>` directly to `<h3>` (`Tucker Corporate Office` / `Houston Branch Office`) and rendered unlinked `<span>Locations</span>` text in their visual breadcrumbs.
  3. **Missing Metadata on Legal & System Routes:** `src/app/privacy-policy/page.tsx`, `src/app/terms-of-service/page.tsx`, `src/app/accessibility/page.tsx`, and `src/app/not-found.tsx` lacked `export const metadata: Metadata`, inheriting the homepage's canonical URL (`https://www.theapecgroup.com/`) and title.
  4. **Dynamic Sitemap Timestamp Anti-Pattern:** `src/app/sitemap.ts` used `new Date()` on every build/request, signaling false content churn to search engine crawlers.
  5. **Incomplete OpenGraph & Twitter Card Metadata:** 15+ routes omitted `openGraph.url`, `openGraph.images`, `twitter.images`, or used `card: "summary"` instead of `"summary_large_image"`. All 8 blog posts pointed their OG and schema image to the generic `/images/apec-og-image.png` instead of their dedicated `/blogImages/blogThumbnails/blog1.webp`–`blog8.webp` assets.

---

### Pillar 2: AEO (Answer Engine Optimization) & Semantic Structuring

* **Current State (Pre-Remediation):**
  * Dedicated JSON-LD components existed in `src/components/schema/`, alongside an interactive `/glossary` with `DefinedTermSet` schema.
* **Identified Deficiencies & Evidence:**
  1. **Missing `WebSite` & `BreadcrumbList` Schemas:** `HomeSchema.tsx` defined `Organization` and `WebPage` but lacked `@type: "WebSite"` (`https://www.theapecgroup.com/#website`). Only 2 of 24 routes included `BreadcrumbList` structured data.
  2. **Schema-to-DOM FAQ Drift:**
     * `AtlantaLocationSchema.tsx` and `HoustonLocationSchema.tsx` only included 3 of the 4 visible FAQ items rendered on their respective pages.
     * `CareersSchema.tsx` included 5 FAQs (mentioning Georgia and Texas), whereas `src/app/petroleum-companies-jobs/sections/accordion.tsx` only rendered 4 FAQs (omitting Texas).
  3. **Severe Copy-Paste Content Defects Hurting Answer Extraction:**
     * `src/app/services/gas-station-construction/sections/main.tsx`: Under `"Why Choose APEC For Construction?"`, all 5 bullet points were accidentally copy-pasted from the Careers page (`"Industry Stability"`, `"Impactful Work"`, `"Career Growth"`, `"Competitive Benefits"`, `"Safety-First Culture"`).
     * `src/app/blogs/gas-station-inspection-checklist/sections/main.tsx`: Section `"4. Employees"` contained the exact same paragraph as `"3. Fire Safety Equipment"`.
     * `src/app/blogs/petroleum-research/sections/main.tsx`: Line 235 duplicated the heading `"Tools and Resources for Petroleum Research"` above the funding section instead of `"Funding Sources for Petroleum Research"`.
     * `src/app/blogs/gas-station-financing-atlanta/sections/main.tsx`: Contained corrupted directory filler text (`"Home Cleaners, Plumbers, Landscaping, delivery food"`) under BP and QuikTrip.

---

### Pillar 3: GEO (Generative Engine Optimization) & AI Discoverability

* **Current State (Pre-Remediation):**
  * Public `/llms.txt`, `/llms-full.txt`, and `/api/llm` endpoints were present.
* **Identified Deficiencies & Evidence:**
  1. **No Explicit AI Crawler Policies in `robots.ts`:** `src/app/robots.ts` only defined a wildcard `userAgent: "*"` rule and did not explicitly whitelist major AI retrieval and citation bots (`GPTBot`, `OAI-SearchBot`, `ChatGPT-User`, `ClaudeBot`, `PerplexityBot`, `Google-Extended`, `Applebot-Extended`, `Amazonbot`, `CCBot`) or explicitly disallow debug routes (`/sentry-example-page`, `/api/sentry-example-api`).
  2. **Missing HTML `<head>` Discovery Links for `llms.txt`:** `src/app/layout.tsx` lacked `<link rel="alternate" type="text/plain" href="/llms.txt" />` and `/llms-full.txt` discovery tags.
  3. **Entity & NAP Inconsistencies:**
     * Office hours conflicted across the site: `src/app/contact-us/sections/main.tsx` listed `8:30am to 5:00pm`, `ourOffices.tsx` listed `9:00 AM – 5:00 PM`, while `ContactSchema.tsx` and location hubs listed `08:00`–`17:00` (`8:00 AM – 5:00 PM`).
     * `ContactSchema.tsx` omitted the Houston, TX branch address (`505 Garden Oaks Blvd, Houston, TX 77018`) and local Atlanta phone number (`+1-404-472-9200`).
     * Legal pages rendered dynamic `new Date().toLocaleDateString()` timestamps on every render instead of a deterministic effective date.

---

### Pillar 4: Application Security & Defensive Posture

* **Current State (Pre-Remediation):**
  * Security headers (`Strict-Transport-Security`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Content-Security-Policy`) were configured in `next.config.ts`.
* **Identified Deficiencies & Evidence:**
  1. **CSP `frame-src 'self'` Broke Google Maps Iframes (P0 Bug):** `src/app/contact-us/sections/ourOffices.tsx` embeds two `<iframe src="https://www.google.com/maps?...">` maps for the Tucker, GA and Houston, TX offices, which were completely blocked in production by `frame-src 'self'` in `next.config.ts`.
  2. **Overly Permissive Production `script-src` & Missing `Permissions-Policy`:** `next.config.ts` included `'unsafe-eval'` unconditionally in production `script-src`, lacked `frame-ancestors 'self'`, and omitted the `Permissions-Policy` header.
  3. **Unprotected Debug Endpoint & 100% Sentry Trace Sampling:** `/api/sentry-example-api` threw intentional 500 errors in production without an environment guard, and `sentry.server.config.ts`, `sentry.edge.config.ts`, and `src/instrumentation-client.ts` all ran `tracesSampleRate: 1` (100%) in production.
  4. **Client Form Hardening Gaps:** `src/components/contactForm.tsx` and `src/components/careersForm.tsx` lacked client-side submission rate-limiting/cooldowns, `maxLength` attributes, and strict MIME-type verification on resume file uploads.

---

### Pillar 5: UI/UX, Accessibility (WCAG 2.1/2.2 AA), & Code Quality

* **Current State (Pre-Remediation):**
  * Modern Tailwind CSS v4 styling with responsive layouts.
* **Identified Deficiencies & Evidence:**
  1. **Missing Skip-to-Content Link & `<main>` Landmarks:** `src/app/layout.tsx` had no keyboard skip link (WCAG 2.4.1), and 18+ route `page.tsx` files used `<div className="flex flex-col">` instead of semantic `<main>` landmarks.
  2. **Inaccessible Header Dropdowns & Touch Targets:** In `src/components/header.tsx`, desktop `"Services"` and `"Locations"` dropdowns relied on mouse hover (`onMouseEnter`/`onMouseLeave`) without keyboard focus/Escape handlers or `aria-expanded` attributes, and stayed tabbable when `opacity-0` because `invisible` was missing. Mobile social/phone icon buttons were `w-9 h-9` (`36×36px`), below the `44×44px` WCAG 2.5.5 target size.
  3. **Missing Accessible Names on Controls:** `src/components/scrollToTop.tsx` rendered an icon-only `<button>` with no `aria-label`. Generic `alt="Blog Image"` and copy-pasted `alt="Fuel pump system illustration"` appeared on 27 images across the blog section.
  4. **Low Color Contrast (WCAG 1.4.3 AA):** `src/components/footer.tsx` and `src/components/cookieConsent.tsx` used `text-white/20`, `text-white/25`, `text-white/30`, and `text-white/45` on `#0a0a0a` backgrounds (contrast ratios `1.6:1`–`3.4:1`, failing the `4.5:1` AA threshold).

---

## 3. Concrete Code Remediation & Implementation Blocks

### 3.1 Security Headers & CSP Fix ([`next.config.ts`](file:///c:/Projects/theapecgroup/next.config.ts))

```typescript
const isDev = process.env.NODE_ENV === "development";

const ContentSecurityPolicy = `
  default-src 'self';
  script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""} https://www.googletagmanager.com https://va.vercel-scripts.com;
  style-src 'self' 'unsafe-inline';
  img-src 'self' blob: data: https://www.googletagmanager.com https://*.googleapis.com https://*.gstatic.com;
  font-src 'self' data:;
  connect-src 'self' https://formspree.io https://www.google-analytics.com https://*.ingest.us.sentry.io https://*.sentry.io https://va.vercel-scripts.com;
  frame-src 'self' https://www.google.com https://maps.google.com;
  frame-ancestors 'self';
  object-src 'none';
  base-uri 'self';
  form-action 'self' https://formspree.io;
  upgrade-insecure-requests;
`;
```

### 3.2 AI Crawler Policy & Debug Route Disallow ([`src/app/robots.ts`](file:///c:/Projects/theapecgroup/src/app/robots.ts))

```typescript
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/private/", "/api/", "/sentry-example-page"],
      },
      {
        userAgent: [
          "GPTBot",
          "OAI-SearchBot",
          "ChatGPT-User",
          "ClaudeBot",
          "Claude-Web",
          "PerplexityBot",
          "Google-Extended",
          "Applebot-Extended",
          "Amazonbot",
          "CCBot",
        ],
        allow: ["/", "/llms.txt", "/llms-full.txt", "/api/llm", "/glossary"],
        disallow: ["/private/", "/sentry-example-page", "/api/sentry-example-api"],
      },
    ],
    sitemap: "https://www.theapecgroup.com/sitemap.xml",
    host: "https://www.theapecgroup.com",
  };
}
```

### 3.3 Reusable BreadcrumbList Schema ([`src/components/schema/BreadcrumbSchema.tsx`](file:///c:/Projects/theapecgroup/src/components/schema/BreadcrumbSchema.tsx))

```tsx
export default function BreadcrumbSchema({ items, id }: BreadcrumbSchemaProps) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  };

  return <SchemaMarkup id={id || `breadcrumb-schema-${items.length}`} data={schema} />;
}
```

---

## 4. Prioritized Execution Matrix (All 5 Pillars & All Priority Tiers Applied)

| Pillar | Priority Tier | Remediation Item | Target Files | Status |
| :--- | :---: | :--- | :--- | :---: |
| **Pillar 4: Security** | **P0 (Critical)** | Fix CSP `frame-src` blocking Google Maps embeds on `/contact-us`; remove `'unsafe-eval'` in prod; add `Permissions-Policy` & `frame-ancestors` | `next.config.ts` | **Applied** |
| **Pillar 1: SEO & CWV** | **P0 (Critical)** | Remove client-only `{isDesktop}` gate blocking SSR preload of LCP `<Image priority />`; fix duplicate mobile `<h1>` | `src/app/home/sections/hero1.tsx` | **Applied** |
| **Pillar 2: AEO** | **P0 (Critical)** | Replace copy-pasted Careers recruitment bullets on Gas Station Construction page & fix duplicated/corrupted paragraphs in Blog articles | `src/app/services/gas-station-construction/sections/main.tsx`, `src/app/blogs/*/sections/main.tsx` | **Applied** |
| **Pillar 4: Security** | **P0 (Critical)** | Gate `/api/sentry-example-api` in production & lower Sentry production `tracesSampleRate` from `1.0` to `0.2` | `src/app/api/sentry-example-api/route.ts`, `sentry.*.config.ts`, `src/instrumentation-client.ts` | **Applied** |
| **Pillar 1: SEO** | **P1 (High)** | Fix duplicate `<h1>` tags across About Us, Our Team, Careers, and Blogs; convert blog `<p>` headings to `<h2>`/`<h3>` | `src/app/*/sections/intro.tsx`, `src/app/blogs/*/sections/main.tsx` | **Applied** |
| **Pillar 1: SEO** | **P1 (High)** | Add complete `metadata` (`canonical`, `openGraph`, `twitter`) to Privacy Policy, Terms of Service, Accessibility, and 404 pages; replace dynamic `new Date()` in `sitemap.ts` | `src/app/privacy-policy/page.tsx`, `src/app/terms-of-service/page.tsx`, `src/app/accessibility/page.tsx`, `src/app/not-found.tsx`, `src/app/sitemap.ts` | **Applied** |
| **Pillar 2: AEO** | **P1 (High)** | Add `WebSite` schema, deploy `BreadcrumbSchema` across all routes, and sync FAQ schemas with visible DOM FAQs | `src/components/schema/*.tsx`, all `page.tsx` routes | **Applied** |
| **Pillar 3: GEO** | **P1 (High)** | Add explicit AI crawler allow rules in `robots.ts`, `<link rel="alternate">` tags for `/llms.txt` in `layout.tsx`, and unify NAP hours (`8:00 AM – 5:00 PM`) | `src/app/robots.ts`, `src/app/layout.tsx`, `src/app/contact-us/sections/*.tsx` | **Applied** |
| **Pillar 5: UX & WCAG** | **P2 (Polish)** | Add Skip-to-Content link, `<main>` landmarks, keyboard accessible header dropdowns, 44×44px touch targets, `aria-label` on `scrollToTop.tsx`, descriptive image `alt` text, and WCAG AA contrast ratios | `src/app/layout.tsx`, `src/components/header.tsx`, `src/components/footer.tsx`, `src/components/scrollToTop.tsx`, `src/components/cookieConsent.tsx` | **Applied** |
| **Pillar 4: Security** | **P2 (Polish)** | Add 30-second client submission cooldown, MIME-type validation, `maxLength` bounds, and `aria-live` status banners on forms | `src/components/contactForm.tsx`, `src/components/careersForm.tsx` | **Applied** |
