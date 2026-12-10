# Roadmap

## Phase 1 — Foundation (Complete)
- Astro 5 + TypeScript + Tailwind CSS setup
- Base layout with SEO, navigation, footer
- Design system: Container, Section, Button, Card, Badge, Icon, Reveal

## Phase 2 — Homepage (Complete)
- Hero with identity and tagline
- Featured Projects section (from Content Collection)
- Experience timeline (achievement-focused)
- Expertise cards (7 domains)
- Research highlights (from Content Collection)
- Latest articles (from Content Collection)
- Contact CTA

## Phase 3 — Projects (Complete)
- Content Collection schema
- Three seeded projects with full MDX detail pages
- Listing page with project cards
- Detail pages with Overview, Architecture, Problem, Implementation, Tech Stack, MITRE ATT&CK

## Phase 4 — Research (Complete)
- Content Collection schema
- Two seeded research writeups
- Listing and detail pages

## Phase 5 — Blog (Complete)
- Content Collection with categories and tags
- Three seeded MDX posts
- Category pages, syntax highlighting, Mermaid diagrams, copy-code button, reading progress

## Phase 6 — Features (Complete)
- About and Contact pages
- 404 page
- RSS feed
- Client-side search with static JSON index
- Sitemap

## Phase 7 — Deployment (In Progress)
- GitHub Actions workflow for Pages deploy
- README with architecture documentation

## Future
- Real content: replace seeds with actual experience, projects, research, blog posts
- Lighthouse score optimization (target 95+)
- Pagination for blog and research
- Dark mode toggle (if light theme is added)
- Newsletter signup

## Merge backlog — approved from the preview mockup

Reviewed at `/preview/mockup.html` (source: `/home/val3nt1n3/Documents/portfolio-review/`).
Only two sections were approved for later merge into the main portfolio. Everything
else in the mockup (hero rewrite, selected work grid, start-here path, writing list,
contact block) is **not** approved and should not be ported without a new decision.

### §4 Experience — ready to merge
- Component: `src/components/ExperienceTimeline.astro` (rewritten to the approved layout:
  date column, role · organization, achievement lines, stack chips).
- Data: `experience` in `src/data/site.ts`, now with an optional `tech: string[]` per role.
- Status: **not rendered anywhere yet.** The live homepage does not include an Experience
  section, so merging is one line in `src/pages/index.astro`:
  ```astro
  import ExperienceTimeline from "../components/ExperienceTimeline.astro";
  ...
  <ExperienceTimeline entries={experience} />
  ```
- Position: after `FeaturedProjects`, before `ExpertiseGrid`.

### §5 Expertise — merge-ready, blocked on evidence
- Component: `src/components/ExpertiseGrid.astro` (already live; extended with an optional
  `evidence` link that renders a `→ label` line only when present).
- Data: `expertise` in `src/data/site.ts` accepts `evidence?: { label, href }`.
- Status: **waiting on artefacts.** Each card should link to the work that proves the
  domain. Until a real project/writeup exists per domain, leave `evidence` unset — the
  cards then render exactly as they do today.
- Example once an artefact exists:
  ```ts
  { title: "Threat Hunting", description: "…", evidence: { label: "4 published hunts", href: "/research/" } }
  ```

