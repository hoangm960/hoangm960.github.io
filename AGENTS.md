# AGENTS.md

## Project shape

- Single-page portfolio: Next.js 16 App Router, React 19, TypeScript, Tailwind CSS 4.
- Static export only (`output: "export"`, unoptimized images). No backend, database, or CMS; keep new features client-side and static-export compatible.
- `README.md` is stale: it still references Sanity, `studio-portfolio`, and backend services that do not exist.

## Content and design sources

- Profile, project metadata, skills, and social links live in `src/lib/data.ts`.
- Per-project display copy and media/diagram specs live in `src/lib/work-{a,b,c}.ts`, merged in `src/lib/work.ts`. Every project `_id` needs a matching `WorkCopy`.
- Read `PRODUCT.md` before changing content and `DESIGN.md` before changing UI. Design tokens are defined in `src/app/globals.css`.

## Commands and deployment

- Use npm; CI uses `npm ci` (ignore `bun.lock`).
- `npm run dev`, `npm run lint`, `npm run lint:fix`, `npm run build`.
- Run `npm run lint:fix` after styling changes to canonicalize Tailwind classes (e.g. `max-w-[1440px]` → `max-w-360`). Keep arbitrary values only when no equivalent token exists.
- No test suite or standalone typecheck script exists. Verify changes with `npm run lint && npm run build`; the static site builds to `out/`.
- Pushing to the `production` branch deploys to GitHub Pages via `.github/workflows/deploy.yml`.

## Workflow

- Create a separate git worktree for each feature or bug fix; do not work directly on the checked-out branch.
- When `graphify-out/` exists, consult the knowledge graph before broad repository searches. It is local and gitignored, so do not assume it exists in fresh clones.

## Invariants to preserve

- `src/components/Portfolio.tsx` owns filter, selection, Notes, keyboard, and focus state. Notes is the back face of the stage flip, not a separate section. Keep the inactive face `inert` + `aria-hidden`, preserve focus handoff and Escape/Arrow behavior, and close Notes when selection changes while it is open.
- Domain filters are inferred from `techStack`/description in `getProjectDomain()` (`src/lib/work.ts`), not stored explicitly. Editing a stack string can reclassify a project.
- Use only real captures, photos, or clearly labelled factual diagrams. Do not invent screenshots, metrics, logos, clients, or testimonials.
- Contact is clipboard-copy plus mailto and social links, not a form. Do not render `personalInfo.phone`.
- Preserve the visual system: lucide-react for UI icons, simple-icons for brand marks, Berry rather than pink for small text, visible focus styles, and reduced-motion support.
