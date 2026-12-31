# Portfolio

Personal portfolio for **Hoang Nhat Minh**, a full-stack developer. The site puts the work first: a project stage with real captures and proof, a filterable project index, flip-to-Notes project details, a skills list, and direct contact links.

Built as a static Next.js export. There is no backend, database, or CMS.

## Features

- Work-first project stage with a cover plate and proof cards
- Flip stage to project Notes (lead, build bullets, fact sheet)
- Domain filters (`All`, `Web`, `AI / DSP`, `Systems`) inferred from project data
- Keyboard navigation: arrow keys cycle projects, `Escape` closes Notes or resets filters
- Skills, contact via copy-to-clipboard email / `mailto` / social links
- Dark and light themes
- Reduced-motion support and responsive layout

## Stack

- Next.js 16 (App Router, static export)
- React 19, TypeScript
- Tailwind CSS 4
- Framer Motion
- lucide-react icons and `@iconify/react` for skill icons

## Getting Started

Requires Node.js 20+ and npm.

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Other scripts:

```bash
npm run lint
npm run build
```

The static site builds to `out/`. CI uses `npm ci`; ignore `bun.lock`.

## Editing Content

- Profile, projects, skills, and social links: `src/lib/data.ts`
- Per-project display copy, proof cards, Notes, and media/diagram specs: `src/lib/work-a.ts`, `src/lib/work-b.ts`, `src/lib/work-c.ts`, merged in `src/lib/work.ts`
- Every project `_id` in `data.ts` needs a matching `WorkCopy` entry
- Domain filters are inferred from `techStack` and `description` in `getProjectDomain()` (`src/lib/work.ts`), not stored explicitly, so editing a stack string can reclassify a project
- Use only real captures, photos, or clearly labelled factual diagrams. Do not invent screenshots, metrics, logos, clients, or testimonials

## Project Structure

```text
src/app/          Next.js layout, page, and global styles/tokens
src/components/   Portfolio shell, stage, Notes, index, skills, contact, theme toggle
src/lib/          Content data, WorkCopy files, and domain/format helpers
public/           Avatar images and project captures (served statically)
```

## Deployment

Pushing to the `production` branch deploys the static site to GitHub Pages via `.github/workflows/deploy.yml`.

## Reference Docs

- `PRODUCT.md` — product goals, content rules, constraints
- `DESIGN.md` — visual system, layout, motion, and component specs
- `AGENTS.md` — contributor workflow and invariants
