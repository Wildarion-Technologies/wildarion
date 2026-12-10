<div align="center">

<img src="public/assets/images/logo.png" alt="Wildarion Technologies" width="96" />

# Wildarion Technologies

**Engineering Intelligence. Building What's Next.**

<sub>AI, Computer Vision, Software Engineering, Web &amp; Mobile App Development · Vellore, Tamil Nadu, India</sub>
<br />
<sub>Owned by Qyntex Technologies · MSME Udyam Reg: `UDYAM-TN-30-0118079`</sub>

<br />

[Live Site (v1)](https://wildarion-technologies.github.io/wildarion/) · [Editorial v2 Preview](https://wildarion-technologies.github.io/wildarion/v2/) · [Netlify Redirect](https://wildarion.netlify.app/) · [Releases](https://github.com/Wildarion-Technologies/wildarion/releases) · [GitHub Organization](https://github.com/Wildarion-Technologies) · [Email](mailto:wildarion.team@gmail.com)

</div>

---

## Branches & Deployments

| Branch | Release | Purpose | Live URL |
|---|---|---|---|
| `main` | `v1.0.0` | Production v1 website (Bitwip theme) | https://wildarion-technologies.github.io/wildarion/ |
| `v1` | `v1.0.0` | Snapshot & maintenance branch for v1 | Tracks `main` |
| `v2` | `v2.0.1` | Editorial v2 website (`GSAP` + `Lenis` + `Matter.js`) | https://wildarion-technologies.github.io/wildarion/v2/ |
| `legacy-backup` | `v0.1.0-legacy` | Archived Aug 2026 static site | Archive branch |

See [CHANGELOG.md](CHANGELOG.md) for detailed release notes and commit history.

---

## Editorial v2 Highlights (`v2` branch)

- **Preloader & Scroll-Driven Hero (`AppLoader.tsx`, `HeroSection.tsx`):** 5-column curtain reveal synced with the hero entrance, plus a scroll-scrubbed canvas cycling through illustrated team hoodie portraits with `gsap.matchMedia()` mobile/desktop layout handling.
- **3D Project Corridor & Liquid-Ripple Modal (`WorkGallery3D.tsx`, `ProjectModal.tsx`):** Interactive 3D project gallery filterable by discipline (`All`, `AI & Vision`, `Web & Mobile`, `Brand & 3D`, `Cloud & Apps`, `Portfolios`) with SVG displacement modal details.
- **Capabilities, Crew & Careers (`SkillsSection.tsx`, `TeamAndCareersSection.tsx`):** Dual tech-stack marquee, service cards, 10-member leadership & engineering roster, and open roles with direct WhatsApp applications.
- **Credential Portal & FAQ (`VerifyAndFaqSection.tsx`):** Internship certificate verification by exact ID (`WLA-INT-*`) or `?cert=` QR link, certificate image preview modal, and expandable FAQ accordion.
- **Contact & Interactive Physics Footer (`ContactSection.tsx`, `PhysicsFooter.tsx`):** Validated WhatsApp project brief form, live Vellore IST clock & light/dark theme toggle (`SiteNav.tsx`), custom desktop cursor & scrollbar (`CustomCursor.tsx`, `CustomScrollbar.tsx`), and interactive `Matter.js` pill/letter playground.

---

## Website Preview (v1 Reference)

<p align="center">
  <img src="docs/website-hero.png" alt="Wildarion Technologies — Hero" />
</p>

<table align="center">
  <tr>
    <td width="50%" align="center" valign="top">
      <img src="docs/website-about.png" alt="About Wildarion" />
      <br />
      <sub><strong>About Wildarion</strong></sub>
    </td>
    <td width="50%" align="center" valign="top">
      <img src="docs/website-process.png" alt="Process &amp; Vellore HQ" />
      <br />
      <sub><strong>Process &amp; Vellore HQ</strong></sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center" valign="top">
      <img src="docs/website-contact.png" alt="Contact &amp; Project Inquiry" />
      <br />
      <sub><strong>Contact</strong></sub>
    </td>
    <td width="50%" align="center" valign="top">
      <img src="docs/website-footer.png" alt="Footer &amp; Company Info" />
      <br />
      <sub><strong>Footer &amp; Company Info</strong></sub>
    </td>
  </tr>
</table>

---

## Tech Stack

- **Framework & Build:** React 19 + TypeScript 5.7 + Vite 6
- **Animation & Smooth Scroll:** GSAP 3 (`ScrollTrigger`, `matchMedia`) + Lenis + Framer Motion
- **Physics, Fonts & Icons:** Matter.js + self-hosted `@fontsource/anton`, `@fontsource/space-grotesk`, `@fortawesome/fontawesome-free`, and Lucide React
- **Deployment & CI/CD:** GitHub Actions ([deploy.yml](.github/workflows/deploy.yml) & [ci-v2.yml](.github/workflows/ci-v2.yml)) → GitHub Pages (`/` from `main`, `/v2/` from `v2`)

---

## Project Structure

```text
wildarion/
├── .github/workflows/   # GitHub Pages deploy & v1/v2 branch CI
├── docs/                # Reference website screenshots
├── public/              # Static assets, team/hero portraits, icons, manifest
├── src/
│   ├── components/      # AppLoader, HeroSection, WorkGallery3D, PhysicsFooter, etc.
│   ├── data/            # Projects, team roster, careers, FAQ, and certificates
│   ├── styles/          # Editorial design system & responsive CSS (editorial.css)
│   └── utils/           # Lenis smooth scroll, theme helpers, split-text utility
├── CHANGELOG.md         # Release & commit history
└── vite.config.ts
```

---

## Local Development

```bash
npm install
npm run dev      # start local dev server
npm run build    # type-check (tsc -b) and build production bundle to dist/
npm run preview  # preview production build locally
```
