<div align="center">

<img src="public/assets/images/logo.png" alt="Wildarion Technologies" width="96" />

# Wildarion Technologies

**Engineering Intelligence. Building What's Next.**

<sub>AI, Computer Vision, Software Engineering, Web &amp; Mobile App Development · Vellore, Tamil Nadu, India</sub>
<br />
<sub>Owned by Qyntex Technologies · MSME Udyam Reg: `UDYAM-TN-30-0118079`</sub>

<br />

[Live Website](https://wildarion-technologies.github.io/wildarion/) · [Netlify Redirect](https://wildarion.netlify.app/) · [Editorial v2 Preview](https://wildarion-technologies.github.io/wildarion/v2/) · [Releases](https://github.com/Wildarion-Technologies/wildarion/releases) · [GitHub Organization](https://github.com/Wildarion-Technologies) · [Email](mailto:wildarion.team@gmail.com)

</div>

---

## Website Preview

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

## Key Features (`v1` Production)

- **Hero & Studio Positioning (`Hero.tsx`, `Navbar.tsx`):** High-contrast Bitwip-themed landing header with live multi-city studio clock (Vellore HQ, Bengaluru, Dubai, London) and direct WhatsApp action.
- **Services & Selected Work (`ServicesSection.tsx`, `WorkSection.tsx`, `ProjectModal.tsx`):** Core AI, computer vision, full-stack, and mobile capabilities alongside filterable project cards (`CEPTRON`, `FONSI OS`, `PlatzZonr`, `FamSafe`, etc.) and interactive preview modal.
- **About, Team & Careers (`AboutSection.tsx`, `TeamSection.tsx`, `CareersSection.tsx`):** Studio metrics, Qyntex Technologies MSME Udyam registration (`UDYAM-TN-30-0118079`), 10-member team roster, and open full-time/internship roles.
- **Certificate Verification & Contact (`CertificateVerification.tsx`, `ProcessAndContact.tsx`):** Exact-ID / QR internship credential verification (`WLA-INT-*`) with certificate preview, 4-step delivery process, Vellore HQ location QR, and WhatsApp project inquiry form.

---

## Branches & Deployments

| Branch | Release | Purpose | Live URL |
|---|---|---|---|
| `main` | `v1.0.0` | Production v1 website (Bitwip theme) | https://wildarion-technologies.github.io/wildarion/ |
| `v1` | `v1.0.0` | Snapshot & maintenance branch for v1 | Tracks `main` |
| `v2` | `v2.0.1` | Editorial v2 website (`GSAP` + `Lenis` + `Matter.js`) | https://wildarion-technologies.github.io/wildarion/v2/ |
| `legacy-backup` | `v0.1.0-legacy` | Archived Aug 2026 static site | Archive branch |

See [CHANGELOG.md](CHANGELOG.md) for release notes and commit history.

---

## Tech Stack

- **Framework & Build:** React 19 + TypeScript 5.7 + Vite 6
- **Motion & Icons:** Framer Motion 12 + Lucide React
- **Styling:** Custom Bitwip design system (`src/styles/bitwip.css`)
- **Deployment & CI/CD:** GitHub Actions ([deploy.yml](.github/workflows/deploy.yml)) → GitHub Pages (`dist/` at `/`, plus `v2` preview at `/v2/`)

---

## Project Structure

```text
wildarion/
├── .github/workflows/   # GitHub Pages deploy & branch CI
├── docs/                # Website screenshots (website-*.png)
├── public/              # Static assets, team/project images, certificates, manifest
├── src/
│   ├── components/      # Hero, ServicesSection, WorkSection, TeamSection, etc.
│   ├── data/            # Projects, team roster, careers, and certificates
│   └── styles/          # Bitwip design system & responsive CSS (bitwip.css)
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
