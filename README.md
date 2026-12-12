# Iorbit Tech Solutions Lab — IOTSL

A working public website, replacing the previous planning-only preview. Built with React 18, Vite, TypeScript, Tailwind, procedural Three.js, GSAP ScrollTrigger, browser-native smooth scrolling, React Query, react-hook-form, Zod and OnSpace Cloud.

## What is implemented
- Public Home, Services, four service detail pages, Academy, course details, Work, case-study details, About, Journal, article details, Careers, Contact, Privacy and Terms routes.
- Original layered orbital identity, Space Grotesk/Inter, the requested brand palette, dark default and persistent light mode.
- Lazy procedural 3D lab core and four orbiting discipline objects; pointer/tap selection, supported-device tilt, and a scroll-driven camera focus journey.
- Original inline SVG poster when the scene is loading, unavailable, reduced-motion, data-saving or on a low-memory device. No missing image imports or external 3D models.
- Adaptive pixel ratio, lightweight materials, 30fps rendering cap, off-screen/hidden-tab rendering pause and complete resource disposal.
- Manual, swipeable, keyboard-operable story carousel; GSAP reveal choreography, smooth desktop scrolling and subtle card/button pointer interactions.
- Editable public courses, team, case studies, articles and openings in OnSpace Cloud. Public content polls or refreshes through React Query; no unsupported Realtime dependency.
- Validated project enquiries, training-interest registrations, general enquiries and career introductions, persisted through the `lab-intake` Edge Function.
- Server-side Zod validation, payload bounds, honeypot, basic timing checks and atomic hashed-network rate limiting. Form records have no anonymous/authenticated read or write policies; only the server service role writes them.
- Route metadata and Organization/Course/Article JSON-LD in the browser; build-generated HTML snapshots, social PNG, favicon, robots and domain-configured sitemap. Exported deployment security headers.
- A real founder record for Abdulhakim Ahmad with the supplied Cloudinary portrait, automatic format/quality, face-aware cropping, responsive sources and a hover orbit ring.
- A coordinated HD technology image library across the hero, manual stories, service chapters/details and Academy. Six curated Pexels/Unsplash photographs, typed asset metadata, 320–1920px responsive sources, lazy loading, high-priority hero delivery, stable aspect ratios, accessible fallbacks, reduced-motion-aware image interactions and a public `/image-credits` page. Stock imagery is illustrative; it is not presented as client work or actual IOTSL facilities/students. See `docs/media-library.md`.

## Platform adaptation
The user approved React + Vite in place of Next.js. Smooth scrolling uses the browser’s native implementation because the workspace dependency installer cannot parse the optional scrolling library’s compatibility metadata; no external scrolling dependency is required. There are no Next.js server components, App Router or next/image in this workspace. Three.js is used directly in a lazy isolated renderer rather than introducing a React Three Fiber reconciler dependency; the scene boundary remains independent of the rest of the application. Cloudinary responsive images replace next/image. OnSpace Cloud is the built-in PostgreSQL-compatible backend and editorial management interface, not an external CMS or conventional Node server.

## Run locally
The platform manages dependency installation; do not edit protected package or TypeScript configuration files in the editor.

```sh
npm install
npx vite
```

Production and verification commands:

```sh
npx tsc --project tsconfig.app.json --noEmit --strict
npx tsc --project tsconfig.node.json --noEmit
npx eslint src
node --test tests/site-contracts.test.mjs
npx vite build
npx vite preview
npx playwright test
node --test tests/media-contracts.test.mjs
npx playwright test tests/media.spec.ts
npx --yes @lhci/cli autorun
```

Browser tests use `@playwright/test` and `@axe-core/playwright`; install those development tools in your exported environment and run `npx playwright install chromium` first. The GitHub workflow installs them before browser checks.

## Verification status — important
The database was executed and inspected: **one founder, four programme previews, two original published articles, RLS enabled on every new lab table, and zero public intake policies**. The rate-limited submission function was created successfully.

**No command runner or browser audit tool is available in this editor. Build, strict type checks, lint, automated tests, endpoint delivery, cross-browser flows and Lighthouse have NOT been executed.** Included tests and CI are implementation artifacts, not passed results. No performance, WCAG or Lighthouse scores are claimed. The provided network/log tools did not provide a running endpoint test before publication.

Acceptance targets remain LCP <2.5s, INP <200ms, CLS <0.1 on mid-range Android/4G, Lighthouse 90+ in all requested categories, WCAG 2.2 AA, and layouts from 360px to large desktop. Follow `docs/verification.md` after deployment.

## Environment variables
Client variables are generated by OnSpace Cloud and must not be modified:
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

Server-only variables are preconfigured by the platform:
- `SUPABASE_URL`
- `SUPABASE_SERVICE_ROLE_KEY`

Optional production build variable:
- `SITE_URL`: the actual HTTPS public origin, without a trailing slash. Set it in the hosting build environment to generate absolute canonical links, Open Graph image URLs and `sitemap.xml`. No public domain has been invented. Without this variable, the browser still sets canonical URLs using its current origin, and robots/favicon/social assets are generated, but a domain-specific sitemap is intentionally omitted.

Never place a service-role key, database password or email provider key in a `VITE_*` variable. GitHub checks need the two public backend variables in repository secrets and `SITE_URL` in repository variables.

## Content editing without code changes
In the project, open **Cloud → Data**. Edit `lab_team`, `lab_courses`, `lab_projects`, `lab_posts` or `lab_openings`. Use the `published` field to control visibility. See `docs/content-editing.md` for required fields, programme status, image handling and editorial rules.

Review incoming requests in **Cloud → Data → lab_intake**. Names, emails and messages are private; no public page lists them. Use the Cloud Dashboard for editing/deleting/exporting records. Network identifiers are hashed in `lab_submission_limits` and are not raw IP addresses.

The browser uses short-lived caches and polling for courses/team. Reload to pick up other editorial changes. **Rebuild the site after publishing content** to refresh generated HTML snapshots, social metadata and the sitemap. Newly published detail pages work through the SPA routing fallback before a rebuild, but their prerendered SEO content requires a rebuild.

## Form delivery
The server function is at `supabase/functions/lab-intake/index.ts`, with reusable CORS headers in `_shared/cors.ts`. OnSpace deploys it with project changes. It does not require visitor authentication.

The server accepts at most five requests per hashed network identity per hour. This can affect people sharing a network. It stores only necessary intake details. A successful response contains a reference ID and the frontend shows an honest saved confirmation. A training request is an **interest registration**, not a confirmed enrolment or payment.

**Transactional email is not configured. No email notification, delivery or auto-reply is claimed.** Operators must check Cloud Data for new requests until an approved email provider, verified sender and recipient address are supplied and configured securely. No fabricated contact email is shown.

## Deployment
Use OnSpace Publish for the built-in host. For an exported Vercel deployment, `vercel.json` provides the Vite build, clean URLs, SPA fallback and headers. The Vite asset plugin produces root/public assets without changing protected `public/*` files. It also emits Netlify-style `_headers` and `_redirects`.

The build emits `dist/index.html` and route `.html` snapshots with readable public text before JavaScript mounts. Existing files should take precedence over the SPA fallback. Test a direct request to `/about`, `/academy/software-development` and `/blog/from-problem-to-project` on your chosen host; configure route-file precedence if needed. React mounts the full interactive experience after the initial snapshot. Content fetched at build time is public only and bounded by a 10-second timeout.

Host headers are only effective on hosts that support the supplied configuration. Check headers on the actual deployment; OnSpace controls its own hosting configuration. Tighten the CSP for your chosen host and approved resource providers; retain the appropriate OnSpace frame-ancestor allowlist for Live Preview. Current resource sources are Google Fonts, Cloudinary, the Pexels and Unsplash image CDNs, and the OnSpace backend. The exported CSP permits those two image CDNs in `img-src` only; no third-party API credentials are needed. Verify external image delivery and headers on the published host.

## Structure
```text
src/
  components/
    features/      hero, carousel, content cards, orbital fallback
    forms/         labelled intake form and field wrappers
    layout/        header, footer, motion and scroll management
    scenes/        procedural objects and lazy renderer boundary
  constants/       original service copy and interim legal text
  hooks/           typed content, renderer, theme and depth motion
  lib/             one backend client, typed API and validation
  pages/           standalone public page/detail routes
  styles/          accessibility overrides
  types/           public content and intake contracts
supabase/functions/ serverless intake and CORS
scripts/            build-time HTML, sitemap and graphic assets
 tests/             contract and browser tests
 docs/              editing and verification guidance
```

## Missing content and configuration
Clearly disclosed on the relevant pages or absent rather than invented:
- Confirmed course durations, schedules, fees, prerequisites, instructors and detailed lesson plans. Current programmes are explicitly proposed previews.
- Approved case studies, client names, results and project images. Work has an honest empty state.
- Additional team members, founder biography, skills and social links. Only the supplied founder is published; no biography is fabricated.
- Testimonials, awards, client logos and impact statistics. None are invented or presented.
- Confirmed career vacancies. Careers has an honest empty state and optional introductions.
- Direct contact email, verified email sender/recipient, transactional-email provider and delivery verification.
- Legal business identity, privacy contact, jurisdiction, retention periods and professionally reviewed terms/refund policies. Privacy and Terms are labelled interim.
- Actual public domain and final host/header verification.
- Executed build/tests, accessibility audits and measured mobile performance.

Payments, a student portal and localisation remain extension points; this site does not pretend those future features are enabled.
