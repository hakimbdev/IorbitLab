# Verification and release checklist

## Evidence from this editor
Executed database verification returned:
- Team records: 1.
- Programme previews: 4.
- Published original articles: 2.
- Every new lab table has RLS enabled: true.
- Public policies on intake/rate-limit tables: 0.

The service-role-only atomic submission function, schema constraints and seeds were created successfully. These database results do not verify deployed Edge Function delivery or browser behaviour.

There is no command runner or browser audit tool in this editor. **No build, test, lint, strict type-check or Lighthouse result has been produced.** Do not describe the website as meeting the numerical targets until those measurements exist.

## Local and CI checks
Run the commands in README. The GitHub workflow checks strict frontend/config types, lint, file contracts, production build, desktop/mobile Playwright behaviour, contact-page axe results and Lighthouse gates after backend environment variables are configured.

The contract tests inspect files, not runtime behaviour. Browser tests cover real conversion links, public routes, validation, theme persistence, mobile overflow, manual carousel operation, reduced-motion fallback and automated contact accessibility. They do not send real enquiries by default.

## Form delivery
On a deployed preview:
1. Wait at least 1.5 seconds after opening a form, then submit valid name/email/message/consent.
2. Verify the success reference and corresponding row in Cloud → Data → lab_intake.
3. Confirm blank/invalid fields do not submit and errors have text and an icon.
4. Disconnect the network and confirm an actionable error, then retry.
5. Verify unknown/closed course slugs are rejected server-side.
6. In a controlled test, verify the sixth request within an hour returns a 429 error.
7. Inspect anonymous direct reads/writes to intake and rate-limit tables: they must be denied by RLS.
8. Confirm messages and raw IP addresses never appear in application logs.
9. Confirm the UI does not claim email delivery or a confirmed enrolment.

## Keyboard and screen-reader checks
- Skip link focuses the content region.
- Every public route has one meaningful H1 and semantic main/navigation landmarks.
- Header, mobile menu, theme control and footer work without a pointer.
- Escape closes the expanded mobile navigation.
- Carousel arrows and indicators have labels; left/right keys work; no automatic advancement.
- Discipline buttons expose selected state, and all service information remains readable without canvas.
- Catalogue filters are buttons, show selected state and preserve the filter in the URL.
- Form fields have visible labels, associated errors, consent and a disabled pending state.
- Success and request errors are announced without exposing other visitors’ details.
- Course curriculum details remain keyboard-operable.
- Test focus order and announcements with NVDA/Firefox and VoiceOver/Safari.

## Contrast and motion
Measure both themes. Text requires at least 4.5:1; large text at least 3:1. Focus indicators, essential boundaries and selected states need non-colour signals. Inspect amber/ink actions, muted labels, cyan accents and preview badges. Test forced-colour mode.

Enable reduced motion before loading. Verify no WebGL canvas, no smooth scrolling/reveal animation and a readable original SVG poster. Enable data saving or simulate low memory and inspect the same fallback. Test WebGL context loss and unavailable hardware.

## Responsive and performance
Test 360, 390, 640, 1024, 1440 and 1920px widths. Inspect navigation, header actions, catalogue, portrait grid, legal text, long titles, curriculum, message errors and horizontal overflow. Repeat with one and twenty real team records.

Measure production builds, not development mode. On a mid-range Android phone over 4G, collect LCP <2.5s, INP <200ms and CLS <0.1. The included Lighthouse configuration uses a desktop baseline; run an additional mobile/4G audit and real-device checks. Require 90+ for performance, accessibility, best practices and SEO before making that claim.

Inspect: font loading, Three/GSAP lazy chunks, 30fps cap, device pixel ratio, off-screen/hidden-tab render pause, resize behaviour, navigation disposal and memory after repeated route changes. No success/impact counters are implemented without verified figures.

## Content and SEO
- Confirm there is no blueprint navigation or planning-only homepage.
- Confirm every unverified programme is a preview and no fee/date/instructor is invented.
- Confirm work/openings empty states accurately reflect approved records.
- Set actual SITE_URL and verify robots, sitemap, absolute canonical and Open Graph image URLs in the built output.
- Directly request generated route HTML and check the correct H1/description before JavaScript.
- Confirm Organization, Course and Article JSON-LD in the interactive pages.
- Rebuild after editorial publication and verify new detail URLs.
- Check real deployment security headers and SPA route precedence.
- Obtain legally reviewed privacy, retention, terms and any future payment/refund policy.
- Configure and test a transactional email provider separately; no delivery is currently enabled.
