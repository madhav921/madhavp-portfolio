# MADHAV.P — Engineering Portfolio

Personal engineering portfolio of **Penukonda Madhav** — Software Engineer (SDE-2) at Jaguar Land Rover, IIT Kanpur graduate.

> *Building intelligent systems. Engineering what comes next.*

Built with **Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · Motion · Lucide**. Every page is statically generated.

---

## Pages

| Route | Contents |
| --- | --- |
| `/` | Hero, professional snapshot, capabilities, featured projects, experience preview, education & medals, interests, contact CTA |
| `/about` | Biography in five chapters, interactive career timeline, engineering philosophy, interests |
| `/experience` | Career timeline and detailed role cards (JLR grouped into AI/ML, Platform, Networking) |
| `/projects` | Filterable, image-led project gallery |
| `/projects/[slug]` | Case studies: problem, context, solution, architecture diagram, stack, implementation, decisions, challenges, results, gallery, resources |
| `/skills` | Grouped skills with brand icons; "used professionally" vs "working knowledge" (no percentage bars) |
| `/achievements` | Inter IIT medals, edition timeline, Team Humanoid leadership |
| `/research` | Physics of Fluids publication with DOI, arXiv and PDF links |
| `/contact` | Email / LinkedIn / GitHub / resume (only configured channels render) |

Extras: **⌘/Ctrl + K command palette**, scroll progress bar, page transitions, CSS scroll-driven reveals (no JS, honour `prefers-reduced-motion`), sitemap, robots.txt, Open Graph / Twitter images, Person + ScholarlyArticle + project JSON-LD, custom 404.

## Project structure

```
src/
  app/                    routes, layout, sitemap, robots, OG images, icon
  components/
    achievements/ animations/ contact/ experience/ hero/ layout/ navigation/ projects/ ui/
  data/                   ← all content lives here
    profile.ts experience.ts projects.ts skills.ts achievements.ts publications.ts
  lib/                    fonts, site helpers, utils
  types/                  TypeScript models for all content
public/
  images/projects/<slug>/cover.svg   original illustrations
  images/{profile,companies,education,achievements,publications}/
  resume/                 ← put Madhav_Penukonda_Resume.pdf here
scripts/generate-covers.py           regenerates the project illustrations
```

## Editing content

All copy is in `src/data/*`. UI components never hard-code facts.

- **Links** — `src/data/profile.ts → socials`. `linkedin` and `email` are unset until verified; buttons appear everywhere once filled in.
- **Resume** — drop the PDF at `public/resume/Madhav_Penukonda_Resume.pdf`. The download buttons (nav, hero, CTA, contact, command palette) appear automatically at build time.
- **Availability badge** — `profile.openToOpportunities` (default `false`; never shown unless set).
- **Company / institution logos** — add the official file to `public/images/companies/` and set `companyLogo` in `experience.ts`. Until then a clean wordmark is rendered (no approximated logos).
- **Projects** — add an object to `projects.ts`. Fields you don't have yet can be `{ placeholder: "…" }`: they are shown as yellow PLACEHOLDER notes in `npm run dev` and hidden in production. External link buttons render only for URLs that are set.
- **Screenshots** — add files to `public/images/projects/<slug>/` and list them in `gallery` (`illustrative: false` for real screenshots).

## Local development

```bash
npm install
npm run dev        # http://localhost:3000
npm run check      # typecheck + lint + production build
npm run start      # serve the production build
```

Requires Node.js ≥ 20.9.

## Push to GitHub

```bash
git remote add origin https://github.com/madhav921/madhavp-portfolio.git   # if not set
git push -u origin main
```

## Deploy on Vercel

1. Go to [vercel.com/new](https://vercel.com/new) and import `madhav921/madhavp-portfolio`.
2. Framework preset: **Next.js** (auto-detected). Build command `next build`, output handled automatically. No other settings needed.
3. Add the environment variable `NEXT_PUBLIC_SITE_URL` = your final URL (e.g. `https://madhavp.dev`). It drives canonical URLs, the sitemap and Open Graph tags.
4. Deploy. Every push to `main` redeploys; pull requests get preview URLs.

### Custom domain

1. Vercel → Project → **Settings → Domains** → add e.g. `madhavp.dev` and `www.madhavp.dev`.
2. At your registrar, create the DNS records Vercel shows — typically an `A` record for the apex pointing to Vercel's IP and a `CNAME` for `www` to `cname.vercel-dns.com` (copy the exact values from the Vercel dashboard).
3. Choose the primary domain (Vercel redirects the other). HTTPS certificates are issued automatically.
4. Update `NEXT_PUBLIC_SITE_URL` to the custom domain and redeploy.

## Environment variables

| Name | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Recommended | Absolute site URL for metadata, sitemap and JSON-LD. Defaults to `https://madhavp-portfolio.vercel.app`. |

No secrets or API keys are used. There is no contact form (no backend); contact happens through the listed channels.

## Quality

- TypeScript strict, ESLint (Next core-web-vitals) clean, production build passes.
- axe-core: 0 violations on all 14 routes.
- Lighthouse (mobile, local production build): Performance 97–98, Accessibility 100, Best Practices 100, SEO 100. LCP ≈ 0.9 s, CLS 0.
- Self-hosted variable fonts (Inter, JetBrains Mono); no third-party scripts.

## Content sources

Content comes from Madhav's latest resume (as provided in the portfolio brief). The publication was verified against arXiv:2601.03890 and DOI 10.1063/5.0321353; StmtForge details against its PyPI listing. Project images are original illustrations, labelled as such, not product screenshots.
