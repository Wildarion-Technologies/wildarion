# Wildarion Technologies — Release & Change History

## Branch & Deployment Structure

| Branch | Purpose | Live URL / Status |
|---|---|---|
| `main` | Production v1 website | `https://wildarion-technologies.github.io/wildarion/` |
| `v1` | Snapshot & future maintenance branch for v1 (branched from `main`) | Tracks `main` v1 codebase |
| `v2` *(formerly `editorial-v2`)* | Editorial v2 website (`gsap`, `lenis`, `matter-js`, 3D work corridor) | `https://wildarion-technologies.github.io/wildarion/v2/` |
| `legacy-backup` | Original Aug 2026 static site backup (preserved untouched) | Archive branch |

> **Rule**: Keep `main` (v1) and `v2` on separate branches so both `/` and `/v2/` continue working independently in the single `Wildarion-Technologies/wildarion` repository. Do **not** merge `v2` into `main` unless you intend to replace v1 at `/`.

---

## Release `v2.0.1` — Mobile Portrait, Live-Resize & Preloader Fixes (`v2` branch)
**Date**: 2026-12-10

### Summary of Changes
- **Mobile Hero Portrait Clearance (`HeroSection.tsx`, `editorial.css`)**:
  - Scaled mobile (`<= 860px`) portraits with `Math.min(h * 0.58, w * 1.12)` and smoothly raised `bottomY` during `state.progress` `0.8 → 0.96` so the final portrait's face clears the top of `.hero__meta--left`.
  - Fixed the `destination-out` bottom feather gradient (`fadeTop` → `fadeBottom`) and cleared below `fadeBottom` so the hoodie does not peek beneath the card.
  - Centered `.hero__crew-pill` and compacted `.hero__meta--left` typography on mobile (`<= 860px`).
- **Live Viewport Resize & Orientation Responsiveness (`HeroSection.tsx`, `CustomScrollbar.tsx`, `PhysicsFooter.tsx`, `WorkGallery3D.tsx`, `App.tsx`, `editorial.css`)**:
  - Switched the hero `ScrollTrigger` timeline to `gsap.matchMedia()` (`(max-width: 860px)` vs `(min-width: 861px)` with `invalidateOnRefresh: true`) so crossing `860px` automatically reverts inline GSAP styles and rebuilds the matching timeline.
  - Added `ResizeObserver` tracking across `HeroSection.tsx`, `CustomScrollbar.tsx`, and `PhysicsFooter.tsx`, `document.fonts?.ready` height sync for `.hero__meta--left`, and `orientationchange` `ScrollTrigger.refresh()` in `App.tsx`.
  - Added dynamic `(hover: none) and (pointer: coarse)` `matchMedia` listeners in `CustomScrollbar.tsx` and `PhysicsFooter.tsx` and moved `!isTouchDevice()` guards inside `mousemove` handlers (`HeroSection.tsx`, `WorkGallery3D.tsx`, `App.tsx`).
  - Clamped Matter.js physics bodies and refreshed element bounds inside `PhysicsFooter.tsx` `buildWalls()` on container resize.
  - Added `100dvh` alongside `100vh` for `.hero`, `.hero__stage`, `.work__stage`, and `.pm__panel`, plus narrow-screen adjustments (`<= 520px`, `<= 380px`) in `editorial.css`.
- **Single Smooth Preloader & Hero Entrance (`AppLoader.tsx`, `App.tsx`)**:
  - Changed the preloader intro `useEffect` in `AppLoader.tsx` to run once on mount (`[]`) instead of replaying when `ready` changes, and guarded the exit timer/tweens cleanly.
  - Synced `heroRef.current?.playIntro()` and the `.nav > *` entrance via `onRevealStart` right as `.loader__col` begins lifting so the hero and navbar animate in once instead of revealing twice.

### Commit Log (`v2` after `v2.0.0`)
- `e24f1e8` · `2026-12-10 20:58:42 +0530` · `kaushalboii` — `fix: start hero intro as loader curtain opens so hero never reveals twice`
- `fe3c45a` · `2026-12-10 20:55:00 +0530` · `kaushalboii` — `fix: prevent preloader intro from replaying when fonts become ready`
- `f12d3b3` · `2026-12-10 20:51:56 +0530` · `kaushalboii` — `fix: make hero, physics footer, and UI responsive on live resize`
- `7bbc916` · `2026-12-10 20:40:49 +0530` · `kaushalboii` — `fix: keep mobile hero portrait face visible above meta card`

---

## Release `v2.0.0` — Editorial v2 (`v2` branch)
**Date**: 2026-12-10

### Summary of Changes
- **New Editorial Architecture & Design System**:
  - Added `gsap`, `lenis`, and `matter-js` (`package.json`, `package-lock.json`).
  - Replaced `bitwip.css` with `src/styles/editorial.css` and added `src/utils/scroll.ts` (Lenis smooth scroll + ScrollTrigger integration + light/dark theme toggle).
  - Built new sections & components: `AppLoader.tsx`, `SiteNav.tsx`, `HeroSection.tsx` (scroll-driven crew canvas), `AboutSection.tsx`, `SkillsSection.tsx`, `TeamAndCareersSection.tsx`, `WorkGallery3D.tsx` (3D project corridor with discipline filters), `VerifyAndFaqSection.tsx`, `ContactSection.tsx`, `PhysicsFooter.tsx` (Matter.js interactive pill footer), `CustomCursor.tsx`, and `CustomScrollbar.tsx`.
- **Brand Color, Icons & Favicon**:
  - Updated `public/favicon.svg`, `public/favicon-32.png`, `public/apple-touch-icon.png`, and `public/site.webmanifest` to match the Wildarion `WA.` logo.
  - Switched site-wide accent color from red (`#ff2d20`) to Wildarion brand orange (`#FC622A`) in `src/styles/editorial.css`, `src/components/CustomCursor.tsx`, `public/favicon.svg`, and `public/404.html`.
- **Team & Illustrated Hero Portraits**:
  - Added custom `1024×576` transparent illustrated hoodie portraits in `public/assets/images/hero-team/` for M Kaushal Maran (`01-kaushal.png`), M Sarvesh Maran (`02-sarvesh.png`), Sivakumar.V. (`03-sivakumar.png`), Vishal Rao M (`04-vishal.png`), Suriya Priyan J. (`05-suriya.png`), Sanjay Ram. CK (`06-sanjay.png`), Sivamoorthy (`09-sivamoorthy.png`), and Shyam Ganesh S (`10-shyam.png`).
  - Kept Kavusik (`07-kavusik.png`) and Sivvasubramaniyan (`08-sivva.png`) hidden from the top hero carousel while keeping all 10 team members visible in the bottom Team section.
  - Added **Shyam Ganesh S** (`Senior Network Engineer`, `public/assets/images/team/member-10.jpg`) to `src/data/wildarion.ts` and updated team counts (`10`).
- **Bug Fixes & CI/CD**:
  - Fixed `CustomCursor.tsx` initial mount bug so the desktop SVG arrow pointer and canvas trail bind properly when `disabled` is false.
  - Fixed `WorkGallery3D.tsx` ScrollTrigger pin isolation, added opaque section backgrounds/stacking in `editorial.css`, and added `ScrollTrigger.refresh()` triggers in `TeamAndCareersSection.tsx`, `VerifyAndFaqSection.tsx`, and `App.tsx` to prevent `#work` from overlapping `#verify`.
  - Configured dual-branch GitHub Pages deployment (`.github/workflows/deploy.yml` & `.github/workflows/ci-v2.yml`) so `main` deploys to `/` and `v2` deploys to `/v2/` from one repository.

### Commit Log (`v2` after diverging from `main`)
- `23f8b4d` · `2026-12-10 18:39:03 +0530` · `kaushalboii` — `ci: separate branch CI from main Pages deploy workflow`
- `cb0452f` · `2026-12-10 18:32:50 +0530` · `kaushalboii` — `fix: restore editorial-v2 data structure with Shyam Ganesh S as Senior Network Engineer`
- `bae7c36` · `2026-12-10 18:30:09 +0530` · `kaushalboii` — `feat: add Shyam Ganesh S hero portrait and promote to Senior Network Engineer`
- `c494f80` · `2026-12-10 18:20:53 +0530` · `kaushalboii` — `feat: add Shyam Ganesh S as Network Engineer to team roster`
- `0ae3874` · `2026-12-10 18:14:44 +0530` · `kaushalboii` — `fix: prevent WorkGallery3D pin from overlapping VerifyAndFaqSection`
- `2ed05b9` · `2026-12-10 18:06:45 +0530` · `kaushalboii` — `style: replace red accent with Wildarion brand orange (#FC622A)`
- `576cea5` · `2026-12-10 18:01:30 +0530` · `kaushalboii` — `fix: bind custom cursor listeners after mount so desktop pointer arrow appears`
- `8371f8e` · `2026-12-10 17:55:47 +0530` · `kaushalboii` — `chore: hide Kavusik and Sivvasubramaniyan from hero carousel until portraits are ready`
- `2b0cd91` · `2026-12-10 17:53:50 +0530` · `kaushalboii` — `feat: update Sarvesh hero portrait with custom illustrated hoodie art`
- `b9c4ba4` · `2026-12-10 17:52:43 +0530` · `kaushalboii` — `feat: update Sivamoorthy hero portrait with custom illustrated hoodie art`
- `fe2c187` · `2026-12-10 17:51:15 +0530` · `kaushalboii` — `feat: update Sanjay hero portrait with custom illustrated hoodie art`
- `917ae0a` · `2026-12-10 17:48:56 +0530` · `kaushalboii` — `feat: update Suriya hero portrait with custom illustrated hoodie art`
- `dbf8366` · `2026-12-10 17:45:30 +0530` · `kaushalboii` — `feat: update Vishal hero portrait with custom illustrated hoodie art`
- `68511cb` · `2026-12-10 17:42:41 +0530` · `kaushalboii` — `feat: update Sivakumar hero portrait with custom illustrated hoodie art`
- `8c95563` · `2026-12-10 17:24:13 +0530` · `kaushalboii` — `ci: build editorial-v2 and deploy preview at /v2/ from single repo`
- `3cf0046` · `2026-12-10 16:26:43 +0530` · `kaushalboii` — `feat: update Kaushal hero portrait with custom illustrated hoodie art`
- `949494c` · `2026-12-10 16:17:26 +0530` · `kaushalboii` — `fix: match Wildarion WA logo favicon and restrict deploy workflow to main`
- `fcd2870` · `2026-12-10 16:08:43 +0530` · `kaushalboii` — `feat: add illustrated team hoodie portraits, scroll crew rotation, and cursor fixes`
- `d9785e5` · `2026-12-10 15:52:07 +0530` · `kaushalboii` — `feat: create editorial Wildarion website on editorial-v2 branch`

---

## Release `v1.0.0` — Bitwip Production (`main` & `v1` branches)
**Dates**: 2026-12-02 → 2026-12-10

### Summary of Changes
- React + TypeScript + Vite + Framer Motion Bitwip-themed studio website (`Hero.tsx`, `AboutSection.tsx`, `ServicesSection.tsx`, `WorkSection.tsx`, `TeamSection.tsx`, `CertificateVerification.tsx`, `CareersSection.tsx`, `ProcessAndContact.tsx`, `bitwip.css`).
- Added MSME Udyam (`UDYAM-TN-30-0118079`) / QYNTEX TECHNOLOGIES B2B credentials, internship certificate QR verification (`WLA-INT-*`), 27 projects & portfolios, 10-member team roster (including Shyam Ganesh S as `Senior Network Engineer`), SEO canonical/sitemap/404 failover, and dual-branch GitHub Pages workflows.

### Commit Log (`main` / `v1`)
- `78f0868` · `2026-12-10 18:39:09 +0530` · `kaushalboii` — `ci: separate branch CI from main Pages deploy workflow`
- `86c57f0` · `2026-12-10 18:30:47 +0530` · `kaushalboii` — `chore: update Shyam Ganesh S role to Senior Network Engineer`
- `020f822` · `2026-12-10 18:22:51 +0530` · `kaushalboii` — `feat: add Shyam Ganesh S as Network Engineer to team roster`
- `16f3b89` · `2026-12-10 17:24:31 +0530` · `kaushalboii` — `ci: deploy main at / and editorial-v2 preview at /v2/`
- `b454ba7` · `2026-12-09 14:54:05 +0530` · `kaushalboii` — `seo: link Wildarion-Technologies GitHub org and update canonical/sitemap`
- `a84be77` · `2026-12-09 11:32:36 +0530` · `kaushalboii` — `feat: add 404 failover redirects between Netlify and GitHub Pages`
- `de534f4` · `2026-12-09 11:04:54 +0530` · `kaushalboii` — `chore: add proprietary All Rights Reserved license`
- `aad30b3` · `2026-12-09 10:46:18 +0530` · `kaushalboii` — `docs: update README with new logo and website screenshots`
- `04eaba9` · `2026-12-09 10:44:06 +0530` · `kaushalboii` — `chore: update Wildarion brand logo`
- `5a73c87` · `2026-12-09 10:40:58 +0530` · `kaushalboii` — `docs: add live website screenshots to README`
- `8428315` · `2026-12-09 10:28:42 +0530` · `kaushalboii` — `docs: keep company brand images only in README`
- `ed9524c` · `2026-12-09 10:15:36 +0530` · `kaushalboii` — `docs: add README with product showcase images`
- `63fa63f` · `2026-12-07 12:19:02 +0530` · `sarveshmsm15` — `chore: update certificate images`
- `ea53c71` · `2026-12-07 11:28:22 +0530` · `sarveshmsm15` — `feat: add Pandiyas Heritage, Dhanya Medical & Admin, Portfolio Websites stat block, and Sivakumar V email`
- `0d9e5d3` · `2026-12-07 11:14:22 +0530` · `sarveshmsm15` — `feat: add 7 WLA-INT certificate records with privacy & View Certificate, move portfolios to Services, add Vishal Rao M, and boost SEO`
- `4261f22` · `2026-12-03 12:22:54 +0530` · `sarveshmsm15` — `feat: add internship certificate QR verification, FamSafe/Voluntess/Sanjayram projects, and IT team roles`
- `8274ec7` · `2026-12-03 12:02:40 +0530` · `sarveshmsm15` — `feat: add QYNTEX TECHNOLOGIES B2B Udyam details and Careers & Internships section`
- `99a0340` · `2026-12-02 22:37:46 +0530` · `sarveshmsm15` — `feat: add Government of India MSME registered badge to footer and about section`
- `9741c89` · `2026-12-02 22:28:27 +0530` · `sarveshmsm15` — `chore: keep only the 7 requested Kaushal projects and remove the rest`
- `9872829` · `2026-12-02 22:19:15 +0530` · `sarveshmsm15` — `feat: add 14 Kaushal & Wildarion interactive web, 3D, and game projects`
- `736a70a` · `2026-12-02 21:43:07 +0530` · `sarveshmsm15` — `feat: Wildarion Technologies hardened Bitwip-themed web platform`

---

## Release `v0.1.0-legacy` — Legacy Static Site (`legacy-backup` branch)
**Dates**: 2026-08-16 → 2026-08-24
- Preserved untouched on `legacy-backup` (`1661a6d`, authored by `M SARVESH MARAN`).
