# Rishit Ghosh — Portfolio V3

<p align="left">
  <img src="public/icons/favicon.svg" width="44" height="44" alt="Rishit Ghosh RG monogram" />
</p>

Personal engineering portfolio for **Rishit Ghosh** — aspiring software engineer and third-year B.Tech CSE (AI & ML) student at Geethanjali College of Engineering and Technology, Hyderabad (expected graduation: 2028).

> **Live site (current production branch `main`):** [https://rajghosh06-dev.github.io/portfolio/](https://rajghosh06-dev.github.io/portfolio/)
> **Development status:** Portfolio V3 is being developed on the `portfolio-v3-LTS` branch and is **not** automatically deployed to GitHub Pages until merged into `main`.

---

## Design System — Sage & Graphite Editorial

- **Light theme:** Warm ivory canvas (`#F7F5F0`), soft surface (`#FFFEFA`), deep charcoal text (`#141715`), muted botanical sage accent (`#3B5E4A`), restrained copper secondary accent (`#8E5233`).
- **Dark theme:** Deep graphite canvas (`#141715`), surface (`#1D2420`), soft ivory text (`#F7F5F0`), muted sage accent (`#84AB93`), restrained clay secondary accent (`#C98D68`).
- **Typography:** `Newsreader` (editorial display headings), `Inter` (interface and body copy), and `JetBrains Mono` (metadata, labels, and technical identifiers).
- **Theme behavior:** Light/dark toggle with `localStorage` persistence, system-preference fallback, cross-tab sync, pre-hydration initialization, and synchronized `<meta name="theme-color">`.

---

## Primary Navigation & Route Structure

Primary navigation (desktop header, mobile drawer, and footer):

**`About` · `Projects` · `Achievements` · `Contact`** *(plus Light/Dark toggle and Home brand mark)*

| Route | Purpose | Indexing |
|---|---|---|
| `/` | Editorial hero, focus areas, selected work preview, closing CTA | Index |
| `/about/` | Academic background, engineering approach, AI-assisted development transparency, technical foundation, leadership | Index |
| `/projects/` | Project Archive (`01` Currently Building → `08` Supporting Developer Tooling, 21 entries) with category filters | Index |
| `/projects/axora-desktop/` | Project Overview (dual WinUI 3 / Tauri v2 tracks + AI-assisted workflow disclosure) | Index |
| `/projects/aetherdesk-mobile/` | Project Overview (hybrid Kotlin/Compose + WebView Android app; `Paused — Planned continuation`) | Index |
| `/projects/smart-visualization-agent/` | Project Overview (Agents League Hackathon 2026; FastAPI + GPT4All + heuristic fallback + Plotly CDN note) | Index |
| `/projects/aeroload-ai/` | Project Overview (deterministic CSP engine + Streamlit simulation) | Index |
| `/projects/nexus-ai-workspace/` | Project Overview (2 FastAPI + 1 Flask service; archived Chainlit predecessor → fresh build; `v1.0–v1.1` vs. `v3.0.0` tag) | Index |
| `/projects/urban-air-quality-analysis/` | Project Overview (R statistical ML pipeline, verified-subset AQI policy, baseline comparisons) | Index |
| `/achievements/` | Internships, Research Paper Review Competition (`Second Place`), ACM India Winter School 2026, SIH 2024, leadership, certifications, workshops | Index |
| `/contact/` | Direct channels (`Email`, `GitHub`, `LinkedIn`) and static-compatible Google Forms composer with `mailto:` fallback | Index |
| `/research/` | Bookmark compatibility page linking to `/achievements/` and `/projects/#scientific-ml-winter-school` | `noindex,follow` |
| `/skills/` | Bookmark compatibility page linking to `/about/` and `/achievements/` | `noindex,follow` |
| `/404.html` | Custom Sage & Graphite 404 recovery page | `noindex,follow` |

---

## Technology Stack

- **Framework:** Next.js `16` (Pages Router, static export via `output: "export"`, `trailingSlash: true`)
- **UI & Language:** React `19`, TypeScript `5`
- **Styling:** Centralized CSS custom properties (`src/styles/tokens.css`), custom editorial stylesheet (`src/styles/globals.css`), Tailwind CSS `4`
- **Motion & Icons:** Framer Motion (respecting `prefers-reduced-motion`), Lucide React
- **Content Architecture:** Centralized JSON files under `src/data/content/` paired with typed, build-time-validated wrappers in `src/data/`
- **SEO & Sharing:** Reusable `SeoHead.tsx`, static `public/sitemap.xml` (11 canonical URLs), `1200×630` PNG Open Graph image (`public/thumb/thumbnail.png`), `180×180` Apple touch icon, minimal JSON-LD (`Person`, `WebSite`, `ProfilePage`, `SoftwareSourceCode`)

---

## Content Overview

### Homepage & About
- Concise positioning as an aspiring software engineer and B.Tech CSE (AI & ML) student.
- Dedicated **AI-Assisted Development** disclosure inside About (`Engineering approach`) and archive intro note distinguishing AI-assisted development from AI-powered application functionality.
- Student chapter leadership (IEEE SSIT Student Chapter Secretary, OSS Club GCET past membership) separated from employment and repository contributions.

### Project Archive & Detailed Overviews
- **01 — Currently Building:** `AXORA Desktop` (active personal project with AI-assisted / vibe-coding workflow across parallel WinUI 3 and Tauri v2 tracks).
- **02 — Personal Projects:** `AetherDesk Mobile` (hybrid Kotlin/Compose + WebView Android app; `Paused — Planned continuation`).
- **03 — 2026 Projects:** `Smart Visualization Agent` (Agents League Hackathon 2026), Collaborative Scientific Machine Learning Project, Urban Air Quality Index & Pollutant Drift Analysis, AeroLoad-AI, Nexus AI Workspace (fresh implementation following the archived Chainlit `nexus-ai` predecessor).
- **04 — 2025–26 Internship Projects:** Microsoft Elevate & AICTE outputs (`Personal Notes Manager`, `Student AI Workflow`, `Student Performance Dashboard`) grouped under one internship relationship.
- **05 — 2025 Academic & Software Projects:** Campus Connect Hub, Calculator-AWT, OSS Club Events Timeline (fork branch contribution), Employee Management System (4-member team + separate CLL variant note), Pollution Drift Predictor.
- **06 — Foundational Programming & Technical Experiments:** Attention Heatmap Explorer, Programming for Problem Solving, Car Store Management System using Deque, Calculator System (C).
- **07 — 2024 Historical Projects:** Hybrid Rescue-Raptor (SIH 2024 inter-college selection concept).
- **08 — Supporting Developer Tooling:** Programming-Related coursework archive and README automation pipeline.

### Experience & Achievements
- Three distinct internship records (`Cantilever Labs / Proternship 2026`, `Microsoft Elevate & AICTE`, `Edunet Foundation & Shell / AICTE Skills4Future`) cross-linked to Projects.
- Three distinct ACM India Winter School 2026 records (programme completion certificate, team `Second Place` in the Research Paper Review Competition, and the non-awarded Collaborative Scientific ML Project on `/projects/`).
- Certifications (NPTEL, Microsoft Elevate badges, IBM SkillsBuild) kept visually separate from workshops.

### Contact Form
- Client-side validation (`noValidate`, `role="alert"` field errors, `role="status" aria-live="polite"` region).
- Static-compatible Google Forms `POST` transport via a hidden iframe (`contact-google-transport`) configured in `src/data/contact.ts`, with a 5-second timeout and automatic prefilled `mailto:` email-draft fallback.

---

## Static GitHub Pages Deployment

The production workflow (`.github/workflows/deploy-pages.yml`) runs only on pushes to `main` (or manual `workflow_dispatch`):

1. Checks out `main`, installs dependencies with `npm ci`, and runs `npm run build` (`basePath: "/portfolio"`, `assetPrefix: "/portfolio"`).
2. Creates `out/.nojekyll` to disable Jekyll processing.
3. Uploads and deploys `./out` via `actions/upload-pages-artifact@v4` and `actions/deploy-pages@v4`.

---

## Local Development

```bash
npm install
npm run dev
```

For production static export verification:

```bash
npm run lint
npm run build
```

Static output is generated under `out/`. Note that in production mode (`NODE_ENV=production`), `next.config.ts` applies `basePath: "/portfolio"`.

---

## Repository Structure

```text
portfolio/
├── .github/workflows/deploy-pages.yml   # GitHub Pages workflow (triggers on main)
├── private/                             # Statically imported portrait asset
├── public/
│   ├── icons/favicon.svg                # Active RG monogram favicon
│   ├── icons/apple-touch-icon.png       # 180×180 Apple touch icon
│   ├── thumb/thumbnail.png              # 1200×630 Sage & Graphite OG image
│   └── sitemap.xml                      # 11 canonical indexable URLs
├── src/
│   ├── components/                      # Shell, SeoHead, ContactMessagePanel, editorial primitives
│   ├── data/                            # Typed data wrappers + content/*.json sources
│   ├── layouts/MainLayout.tsx           # Shared header, skip link, main, footer
│   ├── pages/                           # Static routes + projects/[slug].tsx + 404.tsx
│   ├── styles/                          # tokens.css and globals.css
│   └── utils/                           # ThemeContext.tsx and siteConfig.ts
├── next.config.ts
└── package.json
```

---

## Branch Organization

| Branch | Purpose |
|---|---|
| `main` | Existing production GitHub Pages deployment branch |
| `portfolio-v3-LTS` | Active Portfolio V3 development branch |
| `portfolio-v2` | Preserved original V2 baseline (renamed natively from `portfolio-v2LTS`) |
| `portfolio-v1` | Preserved legacy V1 version |
| `testing` | Preserved legacy experiments |

---

## Current Limitations

- **No host-root `robots.txt`:** Under RFC 9309 §2.3, search crawlers only fetch `robots.txt` from `https://rajghosh06-dev.github.io/robots.txt`. Because this is a project site served under `/portfolio/` and no `rajghosh06-dev.github.io` user-site repository currently exists, an ineffective `/portfolio/robots.txt` file is intentionally omitted. Submit `https://rajghosh06-dev.github.io/portfolio/sitemap.xml` directly in Google Search Console after deployment.
- **No backend server:** All pages are statically exported; contact delivery relies on Google Forms hidden-iframe submission with a `mailto:` fallback.
- **Private-folder note:** Assets imported from `private/` are still bundled into `out/_next/static/media/` during static export.

---

## Contact

- **Email:** [rishitghosh06@gmail.com](mailto:rishitghosh06@gmail.com)
- **GitHub:** [github.com/rajghosh06-dev](https://github.com/rajghosh06-dev)
- **LinkedIn:** [linkedin.com/in/rajghosh06](https://www.linkedin.com/in/rajghosh06/)
- **Live Portfolio:** [rajghosh06-dev.github.io/portfolio](https://rajghosh06-dev.github.io/portfolio/)
