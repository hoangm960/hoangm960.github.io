# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

The portfolio serves three audiences with balanced weight: recruiters and hiring managers screening Hoang Nhat Minh for full-stack roles, technical peers evaluating project depth and source code, and potential clients or collaborators deciding whether to start a conversation. Visitors need to understand the range of the work quickly, inspect individual projects in depth, and reach Minh directly.

## Product Purpose

A personal portfolio for Hoang Nhat Minh, a full-stack developer and Computer Science graduate from Fulbright University Vietnam based in District 7, Ho Chi Minh City. It exists to prove breadth and depth across full-stack web, AI agent systems, and embedded or systems programming, and to convert interest into direct contact. Success means a visitor can name a real project and its substance after one viewport, then inspect the work without friction.

## Positioning

A developer who ships working systems across the stack and across domains: browser canvas infrastructure, real-time multiplayer apps, LLM agent workflows, edge IoT firmware, and a from-scratch programming language. The proof is public source code, live demos, measured results, and real project artifacts, not a list of buzzwords. Drawft is the lead project.

## Operating Context

- Static Next.js 16 export (`output: "export"`) with React 19, TypeScript, and Tailwind CSS 4. No backend, database, or CMS is wired in this repository.
- All content lives in `src/lib/data.ts`.
- Contact must be direct email with copy-to-clipboard plus GitHub and LinkedIn links. The old contact form faked a successful send and must not survive.
- Eight of the twelve projects include real images or captures, and three have live public demos (Drawft, Unmixer, Trivia Scoring). Trivia Scoring needs a team login; Drawft and Unmixer run without accounts. The remaining four projects use clearly labelled factual diagrams rather than invented screenshots.
- The phone number in the data file is not to be displayed unless explicitly requested.

## Capabilities and Constraints

- Twelve projects with names, descriptions, technology stacks, date ranges, GitHub URLs, and optional live URLs and images.
- Domain filtering (`all`, `web`, `ai`, `systems`) and a selected-project detail view must survive the redesign. Their visual form and layout may change.
- Skills are grouped into Languages, Frontend, Backend, Database, System & Embedded, and Tools & Development.
- Project facts, metrics, dates, awards, links, and technology names are real evidence and must be preserved. Copy tone may be rewritten to be plainer and more human.
- New visual assets must come from real project artifacts, real captures of live demos, existing photos, or clearly factual diagrams. No fabricated screenshots, invented clients, or made-up metrics.
- Performance and accessibility baseline: static export must build; keyboard access, visible focus, sufficient contrast, responsive layouts, and reduced-motion support are expected.

## Brand Commitments

No formal brand system. The public name is Hoang Nhat Minh, the role is Full-stack Developer, and the existing personal line "A Jack-of-all-trades with ADHD eager to learn everything this little head can fit." is the established human voice anchor. Existing avatar and project photography are available.

## Evidence on Hand

- `src/lib/data.ts`: personal info, twelve project records, skill groups, and social links.
- `public/avatar.jpg`, `public/avatar-alt.jpg`: personal photos.
- `public/projects/`: real project photos and screenshots for Astrea, EQ Hand, Fire Detection, S.E.A, Smart Security System, Terminal Emulator, and Trivia Scoring; Drawft ships a real canvas capture (`drawft-canvas.webp`). Email Agent, Snuggle, Onion, and Unmixer have no artifact and use clearly labelled factual SVG diagrams.
- Live demos: `https://hoangm960.github.io/drawft/`, `https://unmixer.onrender.com`, `https://trivia-scoring.web.app`.
- Not present: testimonials, employer logos, client logos, or case studies beyond the project records. Do not invent them.

## Product Principles

1. **Work leads.** A visitor should meet Drawft and its output before reading a biography.
2. **Proof over adjectives.** Show real captures, real numbers, and source links instead of claiming craftsmanship.
3. **Depth on demand.** Keep scanning light and make the full engineering story one deliberate selection away.
4. **Write like a person.** Short, direct sentences; no dashboard verbs, no inflated summaries.
5. **No dead ends.** Every action works or is removed: filtering, selecting, copying email, opening source, opening live demos.
