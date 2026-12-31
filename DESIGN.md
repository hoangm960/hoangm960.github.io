---
name: Minh Hoang Portfolio
description: Two-ink Risograph portfolio on warm paper stock for Hoang Nhat Minh, full-stack developer.
colors:
  paper: "#fff6e8"
  paper-bright: "#fffdf8"
  pink: "#ff3ea5"
  berry: "#a81264"
  blue: "#1e3fff"
  sun: "#ffd12a"
  ink: "#11164d"
  deep: "#0b103a"
typography:
  display:
    fontFamily: "Anton, 'Arial Narrow', sans-serif"
    fontSize: "clamp(5rem, 9.4vw, 8.5rem)"
    fontWeight: 400
    lineHeight: 0.82
    letterSpacing: "-0.015em"
  headline:
    fontFamily: "Anton, 'Arial Narrow', sans-serif"
    fontSize: "clamp(2.6rem, 4.8vw, 4.5rem)"
    fontWeight: 400
    lineHeight: 0.9
    letterSpacing: "-0.005em"
  title:
    fontFamily: "Anton, 'Arial Narrow', sans-serif"
    fontSize: "1.5625rem"
    fontWeight: 400
    lineHeight: 0.96
    letterSpacing: "0.01em"
  body:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 500
    lineHeight: 1.6
    letterSpacing: "0em"
  label:
    fontFamily: "'Courier Prime', 'Courier New', monospace"
    fontSize: "0.625rem"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0.1em"
rounded:
  none: "0px"
  full: "999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  "2xl": "48px"
  "3xl": "64px"
components:
  button-primary:
    backgroundColor: "{colors.blue}"
    textColor: "{colors.paper}"
    rounded: "{rounded.none}"
    padding: "10px 14px"
  button-primary-hover:
    backgroundColor: "{colors.berry}"
    textColor: "{colors.paper}"
    rounded: "{rounded.none}"
    padding: "10px 14px"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "10px 16px"
  button-outline-hover:
    backgroundColor: "{colors.blue}"
    textColor: "{colors.paper}"
    rounded: "{rounded.none}"
    padding: "10px 16px"
  button-filled:
    backgroundColor: "{colors.blue}"
    textColor: "{colors.paper}"
    rounded: "{rounded.none}"
    padding: "10px 16px"
  button-filled-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.none}"
    padding: "10px 16px"
  button-read-notes:
    backgroundColor: "{colors.blue}"
    textColor: "{colors.paper}"
    rounded: "{rounded.none}"
    padding: "10px 16px"
  button-back:
    backgroundColor: "{colors.paper-bright}"
    textColor: "{colors.blue}"
    rounded: "{rounded.none}"
    padding: "8px 14px"
  link-display:
    backgroundColor: "transparent"
    textColor: "{colors.blue}"
    rounded: "{rounded.none}"
    padding: "0px 0px 2px"
  chip-filter:
    backgroundColor: "transparent"
    textColor: "{colors.blue}"
    rounded: "{rounded.none}"
    padding: "4px 8px"
  chip-filter-active:
    backgroundColor: "{colors.blue}"
    textColor: "{colors.paper}"
    rounded: "{rounded.none}"
    padding: "4px 8px"
  index-row:
    backgroundColor: "transparent"
    textColor: "{colors.blue}"
    rounded: "{rounded.none}"
    padding: "7px 8px"
  index-row-active:
    backgroundColor: "{colors.sun}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "7px 8px"
  card-proof:
    backgroundColor: "{colors.sun}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "12px"
  fact-sheet:
    backgroundColor: "{colors.sun}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "16px"
  email-block:
    backgroundColor: "{colors.paper-bright}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "16px"
  cover-plate:
    backgroundColor: "{colors.paper-bright}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0px"
  notes-sheet:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "20px"
  stage-flip:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0px"
---

# Design System: Minh Hoang Portfolio

## Overview

**Creative North Star: "The Two-Ink Press"**

The portfolio is set as a working two-ink Risograph job: fluoro pink, federal blue, and sunflower overprinted on warm paper stock, with every control printed as ink rather than rendered as UI chrome. It refuses the dark rounded-card dashboard and the tidy thumbnail grid alike. The ground is a fine two-tone dot grid on Warm Stock Paper, layered with halftone screens and press grain; structure comes from hard blue keylines, ruled index rows, and pasted plates with visible misregistration. Anton condensed capitals shout the project name, Archivo carries the reading, and Courier Prime types the folios, tags, and controls like a job ticket.

The page is an experience-first workbench: within one viewport the left rail introduces Minh, the center stage shows Drawft as a real artifact with its proof, and the right column lists all twelve projects as a printed contents table. Selecting a project re-registers the cover plate with a 240ms offset shift, swaps the title with a 220ms ink-swap, and books the active index row in sunflower. The stage header — project title, berry subline, and one shared Read the notes / Back control — stays fixed above the stage: the control flips only the two-sided printed sheet below the header 180° around Y over 520ms to the project Notes job sheet — lead, build bullets, and a sunflower fact-sheet sticker — and returns to Read the notes; changing project while Notes is open flips straight back to the new cover. Skills follows the work area as a full-bleed band of plain ruled groups without ratings, then Contact is a sunflower flood with a clipboard block and a pasted portrait, then the blue footer. The shipped build removed the hero masthead strip and all section kicker rows from the earlier direction draft: headings begin their blocks directly, and role, domain, and count metadata moved into chips and margin folios. The build wins wherever it diverges from the surface brief.

**Key Characteristics:**
- Warm paper ground (#fff6e8) with a two-tone dot grid, halftone screens, and press grain.
- Three spot inks — federal blue, fluoro pink, sunflower — overprinted with flat offset text-shadows and register layers.
- Anton condensed capitals for display, Archivo for prose, Courier Prime for labels, folios, and controls.
- A 206px / fluid / 288px three-column frame at xl (1280px+) with sticky rail and index; one column below.
- 0px-radius paper rectangles, 1.5–3px blue keylines, and 0-blur register shadows on printed blocks.
- Fixed stage header above a work-first flip stage: project title, berry subline, and shared Read the notes / Back control stay put while the cover plate with offset pink and blue layers on the front, Notes job sheet with fact sheet on the back, and a ruled filterable index with sunflower selection follow.

## Colors

A warm-stock palette of three spot inks plus a contrast companion: federal blue for structure and reading, fluoro pink for display and marks, sunflower for proof and selection, berry for small text legibility.

### Primary
- **Federal Blue Ink (#1e3fff)**: Structural and reading ink. Carries display headings, body links, section rules, card borders, index row type, primary button fills, and the footer flood. It is the default keyline color on every surface.

### Secondary
- **Fluoro Pink Ink (#ff3ea5)**: Pure display ink. Used for large headings ("The Work", the "Minh" half of the mark), the cover plate's pink register layer, proof card fill, display text-shadow shifts, decorative slabs, and the paper dot grid tint. Never used for small text on paper or sun.
- **Berry Overprint (#a81264)**: The legible small-text companion to pink. Used for folio numbering, project sublines, lane labels inside sun and pink cards, hover text on links, the award tag, and small mono counts where pink would fail contrast.

### Tertiary
- **Sunflower Ink (#ffd12a)**: Booking and proof ink. Fills the selected index row, the What-it-does card, the fact-sheet sticker, the rail Say-hello sticker, hover washes (sun at 60–70% opacity), and the full-bleed Contact section ground. Text on sun is always Midnight Ink or Federal Blue.

### Neutral
- **Warm Stock Paper (#fff6e8)**: Page ground for the shell, index, Notes, and Skills, with the 5px/7px ink-and-pink dot grid from the body underlay.
- **Bright Stock (#fffdf8)**: Top sheet of the cover plate, stack and email cards, diagram grounds, and the period tag fill.
- **Midnight Ink (#11164d)**: Prose text, text on sun and pink, and the default 3px focus outline; also the first tone of the paper dot grid.
- **Press Deep (#0b103a)**: Dark image well behind screenshots flagged as dark captures on the cover plate; the deepest neutral and never a page background.

### Named Rules
**The Overprint Contrast Rule.** Fluoro pink is display ink only: large headings, marks, fills, and register layers. Small text on paper, sun, or pink uses Berry Overprint (#a81264) or Midnight Ink (#11164d); never set small pink text on paper or sun.

**The Ground Rule.** Sections sit on Warm Stock Paper, a Sunflower flood (Contact), or the one Federal Blue flood (footer); there is no dark-mode chrome, grey panel, or neutral dashboard surface anywhere.

## Typography

**Display Font:** Anton (with Arial Narrow, sans-serif)
**Body Font:** Archivo (with system-ui, sans-serif)
**Label/Mono Font:** Courier Prime (with Courier New, monospace)

**Character:** A print-shop pairing: Anton's tall condensed capitals act as the wood-type headline and navigation voice, Archivo keeps prose plain and readable, and Courier Prime supplies the ticket-stub labels, counts, and chips. All display and navigation type is uppercase and tightly leaded; labels are uppercase mono with open tracking.

### Hierarchy
- **Display** (Anton 400, clamp(5rem, 9.4vw, 8.5rem) for short project names, stepping to clamp(3.9rem, 6.6vw, 6.2rem) at 8–11 characters and clamp(3rem, 5.2vw, 4.9rem) beyond; line-height 0.82, tracking -0.015em): Fixed project title in the stage header above the flip stage, with a flat pink text-shadow (`0.05em 0.04em 0 #ff3ea5`) and 220ms ink-swap. Contact headline uses clamp(3.4rem, 6vw, 6rem) at line-height 0.85.
- **Headline** (Anton 400, clamp(2.6rem, 4.8vw, 4.5rem), line-height 0.9, tracking -0.005em): Notes project name and the Skills heading, blue; Skills adds a `3px 3px 0 #ff3ea5` text-shadow. "The Work" index heading is Anton 46px pink; the rail mark is Anton 44px (27px mobile) with "Minh" in pink over "Hoang" in blue at line-height 0.86.
- **Title / Sub-display** (Anton 400, 17–27px, line-height 0.95–1.18): Card headings (23–27px), index rows (17px), navigation (19–23px), footer name (32px). The fixed stage-header subline uses clamp(1.9rem, 3.4vw, 3rem) berry with a `3px 2px 0 #1e3fff` text-shadow and stays visible on both faces. The closing tagline is clamp(1.05rem, 1.75vw, 1.35rem) blue over a 3px pink rule.
- **Body** (Archivo 400–700, 17–18px at weight 500, line-height 1.6, max 65ch for lead prose; 15–15.5px at line-height 1.55–1.65 for Notes detail and bio; 12.5px/1.35 for card copy; 11.5px/1.45 semibold for stack lines; 15px/1.6 semibold for skills): Running text and data values in Midnight Ink, including email address at clamp(1.15rem, 2.1vw, 1.65rem) bold.
- **Label** (Courier Prime 700, 9.5–11px, line-height 1, tracking 0.03–0.12em, uppercase): Card labels, folios, filter chips, meta tags, index numbers (10px berry), button text, footer social row, and the 9.5px role/location strip in the mobile header. Meta tags run at 10.5px with 0.05em tracking.

### Named Rules
**The Three-Voice Rule.** Anton carries display, headings, navigation, and index rows; Archivo carries all prose and data values; Courier Prime carries labels, folios, chips, numbers, and buttons. Do not swap roles or introduce a fourth family.

**The Direct Heading Rule.** Every h1/h2 starts its block directly; there are no kickers, eyebrows, overlines, or masthead strips above headings. Domain and count metadata live in filter chips and margin folios instead.

**The Ink-Register Rule.** Only display type may carry a flat offset text-shadow in a second spot ink (pink on blue headings, blue on berry sublines); body, labels, and controls never take text-shadow, and heading swaps use the 220ms ink-swap.

## Layout

The shell is centered at a 1600px maximum width. At xl (1280px and up) it is a three-column grid of `206px minmax(0,1fr) 288px` with a full-height sticky left rail (border-right 3px blue, padding 22px 28px) and a full-height sticky right index (border-left 3px blue, padding 26px 22px 18px, own vertical scroll). The center stage is at least one viewport tall and is a flex column: a fixed header (project title, berry subline, and shared Read the notes / Back control) takes its natural height above the flip scene, with 24px mobile / 28px sm / 32px xl clearance below the control row before the scene begins. The scene, flip card, and active face fill the remaining height. The cover face splits internally at xl into `minmax(0,1fr) 216px` with a 24px gutter: cover plate on the left, proof cards stacked on the right. Below the header, the flip card is two-faced: the WorkStage cover is the front and the Notes job sheet is the back. The active face sits in normal flow so the stage height always matches the visible face; the inactive face is absolutely positioned at the top, `inert`, `aria-hidden`, `pointer-events: none`, and clipped by the stage's `overflow: clip`. The closing tagline is a persistent footer inside `#work` but outside the stage shell and `.stage-card`: at xl it is absolutely pinned to the bottom of the stage column and both faces reserve 112px bottom padding for it; below xl it sits in normal flow below the active face. At xl the fixed header plus active face fill the viewport height; below xl the header and each face take their natural height. Below xl everything is one column: a mobile header (brand, nav, and a 9.5px Courier role/location strip, border-bottom 3px blue), then the stage, then the index below the stage (border-top 3px blue), then full-width Skills, Contact, and footer.

Skills is a full-bleed band with a 3px blue top rule and an inner 1600px frame that reuses the same 206px / 1fr / 288px column geometry at xl. The 206px margin holds an aria-hidden rotated section name ("Skills") in 34px Anton berry, right-aligned; the 288px margin holds a 10px Courier bold blue folio stack ("6 groups", "36 tools"). The Notes back face instead fills the center stage column below the fixed header with the same horizontal padding as the stage (20px mobile, 32px sm, 30px xl) and bottom padding (32px mobile / 112px xl). Its top row carries a left-aligned "Plate 01 / 12" folio, meta tags follow 20px below, and its detail grid splits `minmax(0,1fr) 250px` with a 32px gap at lg. Contact relaxes to a 1440px container (padding 20px / 32px / 64px, vertical 56px / 80px) with an lg two-column split of 1.1fr / 0.9fr and 56px gap. The footer shares the 1440px width and flips to a row at md.

Section rhythm is 48px vertical padding on mobile and 64px at xl (Contact 56px / 80px); gutters are 20px on mobile and 32px at sm. Cards pad 12px (proof, stack) or 16px (fact sheet, email block). Index rows run 7px vertical padding at 1.5px blue rules. Spacing steps observed: 4, 8, 16, 24, 32, 48, 64px. Breakpoints are sm 640px, md 768px, lg 1024px, xl 1280px.

### Motion & Interaction
- **Entry:** one orchestrated paper-rise, 240ms at `cubic-bezier(0.16, 1, 0.3, 1)` (ease-expo), translating 14px up to rest, staged on title (30ms), cover plate (70ms), proof column (110ms), and tagline (150ms). Content is visible by default and animation is `both` fill.
- **Selection:** the title and subline re-enter with ink-swap (220ms, 8px up); the cover plate re-triggers its register layers (240ms): pink from (-20px, -13px) to (-8px, -6px), blue from (20px, 13px) to (8px, 8px).
- **Stage flip:** The shared Read the notes / Back control sits in the fixed stage header and toggles `.is-flipped` on `.stage-card`, rotating the sheet below the header 180° around Y over 520ms ease-expo inside a 1800px-perspective scene. Its label, icon, and `aria-expanded` swap in place while its right edge and 188px minimum desktop width stay put. Front and back faces use `transform-style: preserve-3d` and `backface-visibility: hidden`; the back face is pre-rotated 180°. The fixed header (title, subline, control) and closing tagline sit outside `.stage-card` and stay fixed while the card flips. The Back state, Escape while Notes is open, and any project change while Notes is open close the sheet; a project change flips straight to the new project's cover while the index stays live. Focus stays on the shared header control on open and close; cycling with ArrowUp/ArrowDown from a focused index row keeps focus on the row.
- **Hover / browse:** color transitions 150ms; display arrow nudges 2px up-right over 200ms. ArrowUp/ArrowDown cycle the filtered index from anywhere. Escape closes Notes if open; otherwise it resets filter and selection to All + Drawft. Filter changes keep Notes open only when the selected project stays the same. Below xl, opening, closing, and row selection smooth-scroll `#work` to the top (auto under reduced motion); at xl the page does not scroll on toggle.
- **Reduced motion:** under `prefers-reduced-motion: reduce`, all animation and transition durations collapse to 0.01ms, paper-rise, register layers, and ink-swap are disabled, the stage card's transition is removed so the flip is an instant face swap with no rotation, and smooth scrolling becomes auto.

### Named Rules
**The Three-Frame Rule.** At xl (1280px+) the page is 206px rail / fluid stage / 288px index; the stage's front and back faces share the center column, Skills reuses the 206px and 288px margins as aria-hidden folios, and below xl everything is one column with the index after the stage.

**The Folio Rule.** Counts, plate numbers, group totals, and section names sit in low-emphasis Courier or Anton folios (Notes plate numbers top-left, Skills margins at xl) and never carry unique information; the same facts appear in the content or chips.

## Elevation & Depth

This is a flat-print system, not a card-shadow system. Depth comes from overprinted ink layers: offset pink and blue plates behind the cover sheet, solid 0-blur register shadows stepping down-right from printed cards and stickers, and halftone or grain textures screened over fills. The only soft shadows in the build lift photographic plates — the cover plate and the contact portrait — off the paper by a few pixels. The footer and Contact sit under halftone and grain overlays rather than shadows. Surface textures: body dot grid on paper; `.halftone-pink`, `.halftone-blue`, `.halftone-ink` at 8px pitch, `.halftone-paper` at 9px pitch, and a 160px tiled press-grain noise used at 0.4–0.5 overlay opacity; photo plates carry grain at 0.46 plus blue halftone at 0.14.

### Shadow Vocabulary
- **Register Pink Small** (`box-shadow: 4px 4px 0 #ff3ea5`): Sun What-it-does card, rail Say-hello sticker, paper-bright stack card, and the shared fixed-header Read the notes / Back control.
- **Register Blue Small** (`box-shadow: 4px 4px 0 #1e3fff`): Pink Proof card.
- **Register Pink Medium** (`box-shadow: 5px 5px 0 #ff3ea5`): Sun fact-sheet sticker on the Notes face.
- **Register Pink Large** (`box-shadow: 6px 6px 0 #ff3ea5`): Paper-bright email clipboard block in Contact.
- **Plate Lift** (`box-shadow: 0 10px 24px rgba(17, 22, 77, 0.16)`): Top sheet of the cover plate; the contact portrait uses the same role at `0 12px 26px rgba(17, 22, 77, 0.18)`.
- **Type Register** (`text-shadow: 0.05em 0.04em 0 #ff3ea5` on the stage title; `3px 2px 0 #1e3fff` on sublines; `3px 3px 0 #ff3ea5` on the Skills heading; `5px 4px 0 #ff3ea5` on "Say hello."): Display-type overprint only.
- **Register Layers**: Cover plate pink layer at translate(-8px, -6px) with a 3px blue border, blue layer at translate(8px, 8px); contact portrait mirrors the same offsets on static divs.

### Named Rules
**The Flat Stock Rule.** Cards, stickers, and buttons are flat rectangles with 0-blur hard offset shadows (4–6px, solid pink or blue); soft ambient shadows belong only to photographic plates (cover plate, portrait).

**The One-Shadow Rule.** Each raised block carries exactly one hard offset shadow, down-right, in a second spot ink; never stack multiple offsets and never blur them.

## Shapes

Stock is cut square: every panel, card, chip, button, tag, plate, and image well is a 0px-radius rectangle. Circles appear only as the oversized decorative sunflower overprint disc (340px in the stage at xl, 310px in Skills), the three 12px ink-legend dots in the rail, and the scrollbar thumb pill. Keyline weights carry hierarchy: 3px blue for shell boundaries, section rules, cover-plate frame, and the email block; 2.5px blue for proof cards, fact sheet, rail sticker, and the shared header action control; 2px blue for primary action cards, chips, and the small tag set; 1.8px blue for meta tags; 1.6px blue for filter chips; 1.5px blue for index row rules and Notes definition dividers (blue at 30%). Pink rules mark selection and separators: 1.5px underline on the active index row, 3px underline under the active nav item and tagline, 2px footer top divider above the folio legend.

Pasted-paper geometry is slightly off-axis: the cover plate rotates -1.2° with a 566/308 aspect image area capped at 600px; the contact portrait rotates +1.3° at a 4/5 aspect capped at 330px; the rail sticker rotates -1.4°; decorative slabs rotate -9° behind the stage and -6° in Skills, and the contact halftone patch rotates +8°. The body clips horizontal overflow so rotated pieces never create a scrollbar, and cover/portrait images are clipped inside their 3px blue-bordered sheets with a 34px (plate) or 30px (portrait) caption bar. All icons are lucide-react line icons, 12–20px, strokeWidth 2.25–2.75. Missing project artifacts use flat vector diagrams in the same inks (pink, blue, sun, paper, ink) rather than invented screenshots.

### Named Rules
**The Square Stock Rule.** Surfaces are 0px-radius rectangles; circles are only the oversized sun overprint disc, 12px ink legend dots, and the scrollbar thumb. Pasted plates rotate ±1.2–1.4°.

## Components

There are no form inputs in the shipped system; contact is clipboard-copy plus mailto and social links, so no input styling exists. Every interactive element uses the global focus treatment: 3px Midnight Ink outline at 3px offset, switching to Warm Stock Paper inside `.on-ink` (footer).

### Buttons
- **Shape:** Square (0px radius), 2px Federal Blue border, no shadow at rest.
- **Primary (copy email):** Blue fill with paper text, Courier Prime 700 11px uppercase at 0.06em tracking, padding 10px 14px, inline lucide Copy icon (16px) swapping to Check when copied. Hover shifts both fill and border to Berry and keeps paper text. Copied status persists 2.8s and announces via a polite status line.
- **Filled social (GitHub):** Blue fill, 2px blue border, paper text in Anton 20px uppercase, padding 10px 16px, lucide Github 19px plus ArrowUpRight 17px; hover fills and borders Midnight Ink.
- **Outline (LinkedIn):** Transparent fill, 2px blue border, Midnight Ink text in Anton 20px uppercase, padding 10px 16px, lucide Linkedin 19px plus ArrowUpRight 17px; hover fills blue with paper text.
- **Stage action (fixed header):** One shared toggle button. Blue fill, paper text, 2.5px blue border, Anton 20px uppercase at 0.02em tracking, padding 10px 16px, min-height 44px, and `4px 4px 0 #ff3ea5`. Reads "Read the notes" with a lucide ArrowRight 20px while the cover shows, and "Back" with ArrowLeft 20px while Notes is open; label, icon, and `aria-expanded` swap in place, with `aria-controls="notes"`. Full width under sm; 188px minimum width beside the subline from sm so the control does not shift when its label changes. Hover fills Midnight Ink and nudges the arrow 4px toward its direction (right for Read the notes, left for Back).

### Chips
- **Filter chips:** Rectangular, 1.6px blue border, Courier Prime 700 10px uppercase at 0.02em tracking, padding 4px 8px. Idle state is transparent with blue text and a hover wash of sun at 70%; selected state flips to blue fill with paper text and sets `aria-pressed`. Order is ALL 12 (count derived), WEB, AI / DSP, SYSTEMS.
- **Meta tags (Notes):** Rectangular 1.8px blue bordered tags at 10.5px Courier bold uppercase with 0.05em tracking and 10px/6px padding; period is paper-bright fill with blue text, domain is blue fill with paper text, award is pink fill with ink text.

### Links
- **Display arrow link:** Anton 21px uppercase blue with a 3px blue bottom rule and 2px bottom padding, paired with a 19px lucide ArrowUpRight in Berry at strokeWidth 2.75. Hover shifts text and rule to Berry and nudges the arrow 2px up-right over 200ms. Appears as "Open live app", "View source", "Open mail app".
- **Text link:** Courier Prime 700 10.5px uppercase blue with a 2px underline; hover turns Berry. Used for "Source" and footer/social text links.
- **Quiet card links:** Inside the sun fact sheet, Anton 19px Midnight Ink with a 2.5px blue underline at 4px offset, lucide ArrowUpRight 17px; hover turns Berry including the underline.

### Cards / Containers
- **Corner Style:** Square (0px radius).
- **Proof cards:** 2.5px blue border, 12px padding, 4px 4px 0 register shadow. Three fills repeat: sun with ink text and pink shadow (What it does), pink with ink text and blue shadow plus pink halftone/grain overlays (Proof), paper-bright with ink text and pink shadow (Stack). Labels are Courier 9.5px bold uppercase at 0.12em; Stack's label is Berry. Proof headlines are Anton 23px; What-it-does headings are Anton 25px blue.
- **Notes job sheet (stage back face):** Warm Stock Paper filling the center stage column below the fixed stage header, with the same horizontal padding as WorkStage (20px / 32px / 30px) and the same height as the cover face at xl. It starts directly with a left-aligned 10px Courier blue "Plate 01 / 12" folio, then period/domain/award meta tags 20px below, a 65ch lead paragraph, and an lg grid of "How it was built" definition rows plus the fact-sheet sticker. There is no bottom Back row, repeated project title, repeated subline, or kicker strip; the fixed header control handles Back.
- **Fact sheet sticker (Notes):** Sun fill, 2.5px blue border, 16px padding, `5px 5px 0 #ff3ea5`, unrotated; Anton 27px blue heading, Courier 9.5px field labels, Archivo 600 13.5px values, and a 2px blue top rule separating the action links.
- **Email clipboard block (Contact):** Paper-bright fill, 3px blue border, 16px padding, `6px 6px 0 #ff3ea5`; Berry 10px Courier EMAIL label, bold Archivo email address, Copy email primary button, display "Open mail app" link, and a reserved polite status line (ink for copied, berry for error).
- **Stack card:** Paper-bright, 2.5px blue border, 12px padding, pink 4px register shadow, semibold Archivo 11.5px stack joined by middle dots.

### Navigation
- **Desktop rail (xl+):** Sticky full-height 206px column. Brand mark stacked in Anton 44px ("Minh" pink, "Hoang" blue), 10.5px Courier bold uppercase role/location/portfolio-year block, then a vertical Anton 23px blue nav (Work, Skills, Contact). Active "Work" carries a 3px pink bottom rule and a 19px berry ArrowUpRight; hover text turns Berry. A three-dot ink legend (pink, blue, sun) and a 10px Courier tagline sit above a -1.4° sun Say-hello sticker anchored to the bottom.
- **Mobile header (below xl):** 3px blue bottom rule; top row has the 27px stacked mark and Anton 19–21px nav (Work underlined in pink); a 2px blue-ruled strip below lists role and location in 9.5px Courier bold blue.
- **Project index (right aside):** "The Work" in Anton 46px pink, filter chips, then ruled rows: each row is a full-bleed button (-8px side margin) with a 22px Courier 10px berry number, Anton 17px uppercase name, 1.5px blue divider. Selected row fills sun with ink text and a 1.5px pink bottom rule, sets `aria-current="true"`; idle rows hover at sun 60%. A bottom legend shows the selected short name and "NN / 12" plus ArrowUp/ArrowDown "Browse" glyphs, followed by a "Scroll for skills" link with a down arrow.

### Cover Plate (Signature)
The lead artifact is a three-layer printed plate in a max-600px figure rotated -1.2°. An aria-hidden pink layer (3px blue border) sits at (-8px, -6px) and a blue layer sits at (8px, 8px); the top sheet is paper-bright with a 3px blue border and paper lift shadow. Its 34px caption bar carries the blue plate caption on the left and a Berry category tag on the right in 9–10.5px Courier bold uppercase, separated by a 2px blue rule. The 566/308 media well renders the real project capture with press grain at 0.46 and blue halftone at 0.14, a contain-fitted capture on paper-bright, or a factual ink diagram. On selection the keyed plate remounts and re-runs the pink/blue register animations over 240ms. The contact portrait reuses the same layered-plate grammar at +1.3° with a 4/5 photo well and 30px caption bar reading "Minh · District 7" / "HCMC".

### Stage Flip Sheet (Signature)
The fixed stage header (project title, berry subline, and shared Read the notes / Back button) sits above a two-sided card in a `perspective: 1800px` scene, outside `.stage-card`, with 24px / 28px / 32px clearance below the control row, so only the content below the header rotates. `.stage-card` holds `transform-style: preserve-3d` and rotates from `rotateY(0deg)` to `rotateY(180deg)` over 520ms with `--ease-expo`; the front face is WorkStage and the back face is ProjectNotes pre-rotated 180°. Both faces use `backface-visibility: hidden`. Only the active face sits in flow; the inactive face is absolute, `pointer-events: none`, `inert`, and `aria-hidden`, and the `#work` section clips overflow so the hidden sheet never overlaps the index or Skills. The closing tagline is a static footer outside the rotating card, pinned to the bottom of the stage column at xl and placed below the active face under xl, so it remains readable on both faces; the faces reserve bottom padding for it. The shared header control stays focused through open and close while its label swaps (Arrow cycling from a focused index row keeps focus on the row). Under `prefers-reduced-motion: reduce` the transition is removed and the face swaps instantly without rotation.

## Do's and Don'ts

### Do:
- **Do** keep every section on warm paper, a sunflower flood (Contact), or the one blue footer flood; use 3px blue keylines and 0px-radius rectangles as the structural base.
- **Do** begin section headings directly in Anton blue capitals with no kicker, eyebrow, or masthead strip above them.
- **Do** use Berry Overprint (#a81264) for small text on paper, sun, and pink, and reserve Fluoro Pink for large display type, marks, fills, and register layers.
- **Do** book selection with Sunflower fill and a 1.5px pink underline, and keep ruled index rows at 1.5px blue with Courier numbers in Berry.
- **Do** give each raised printed block exactly one 0-blur 4–6px offset shadow in pink or blue, and keep soft shadows only on photographic plates.
- **Do** use lucide-react line icons at 12–19px, strokeWidth 2.25–2.75, and inline vector diagrams for projects without real captures.
- **Do** honor `prefers-reduced-motion` by disabling paper-rise, register shifts, ink-swap, and the 520ms stage flip (instant face swap), and keep a 3px ink focus outline at 3px offset (paper-colored inside `.on-ink`).
- **Do** keep micro-animations within 180–260ms on ease-expo, use 520ms ease-expo for the stage flip, and leave content visible at rest.
- **Do** keep the project title, subline, and shared Read the notes / Back control outside `.stage-card` so the stage header stays fixed through the Notes flip, keep Notes on the back face of the stage card; any project change while Notes is open flips straight back to the new cover, and inactive faces stay `inert` + `aria-hidden`.

### Don't:
- **Don't** add eyebrows, kickers, overlines, numbered intro strips, or a hero masthead strip above headings; domain and count data belong in chips and margin folios.
- **Don't** use rounded cards, pills, soft drop shadows on cards or buttons, glassmorphism, or grey dashboard chrome.
- **Don't** set Fluoro Pink as small text on paper or sun; use Berry Overprint for contrast.
- **Don't** use unicode or emoji glyph icons, mixed icon sets, or non-lucide icon fonts.
- **Don't** fabricate screenshots, logos, clients, metrics, or testimonials; use real captures, real photos, or clearly labelled factual diagrams.
- **Don't** make content or state depend on aria-hidden margin folios, or repeat role/location data in a hero strip.
- **Don't** add blur to register shadows, stack multiple hard shadows on one block, or let decoration cause horizontal scroll.
- **Don't** reinstate a standalone Notes section below the work area, a horizontal slide track, or a notes view that persists across project selection.
