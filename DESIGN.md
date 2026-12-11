---
name: Forge Software
description: Software sob medida, feito por quem fala com você. A modernist azulejo panel in the brand's purples.
colors:
  forge-violet: "#9903c2"
  forge-deep: "#2f0265"
  forge-pink: "#ff3d9a"
  forge-mist: "#e9e5ee"
  forge-lilac: "#e3d4eb"
  ink-soft: "#5e4d74"
  line: "#d9cfe3"
  night: "#150824"
  white: "#ffffff"
  whatsapp-green: "#25d366"
typography:
  display:
    fontFamily: "Montserrat, system-ui, sans-serif"
    fontSize: "clamp(2.75rem, 1.2rem + 5.2vw, 4.75rem)"
    fontWeight: 800
    lineHeight: 0.98
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Montserrat, system-ui, sans-serif"
    fontSize: "clamp(2.25rem, 1rem + 4vw, 4rem)"
    fontWeight: 800
    lineHeight: 1.02
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Montserrat, system-ui, sans-serif"
    fontSize: "clamp(1.5rem, 1rem + 2vw, 2.5rem)"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.025em"
  lead:
    fontFamily: "Montserrat, system-ui, sans-serif"
    fontSize: "1.1875rem"
    fontWeight: 400
    lineHeight: 1.6
  body:
    fontFamily: "Montserrat, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Montserrat, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 700
    letterSpacing: "0.14em"
rounded:
  box: "12px"
  pill: "999px"
  circle: "50%"
spacing:
  joint: "1px"
  gutter-sm: "1.5rem"
  gutter-md: "3rem"
  gutter-lg: "4.5rem"
  section: "5rem"
  section-lg: "8rem"
  container: "1296px"
components:
  button-primary:
    backgroundColor: "{colors.forge-violet}"
    textColor: "{colors.white}"
    typography: "{typography.body}"
    rounded: "{rounded.pill}"
    padding: "0 2rem"
    height: "60px"
  button-primary-hover:
    backgroundColor: "{colors.forge-deep}"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.forge-deep}"
    rounded: "{rounded.pill}"
    padding: "0 1.25rem"
    height: "44px"
  button-outline-hover:
    backgroundColor: "{colors.forge-deep}"
    textColor: "{colors.white}"
  button-on-gradient:
    backgroundColor: "{colors.white}"
    textColor: "{colors.forge-deep}"
    rounded: "{rounded.pill}"
    padding: "0 2rem"
    height: "60px"
  button-on-gradient-hover:
    backgroundColor: "{colors.forge-lilac}"
  chip:
    backgroundColor: "transparent"
    textColor: "{colors.forge-deep}"
    rounded: "{rounded.pill}"
    padding: "0.5rem 1.125rem"
  badge:
    backgroundColor: "{colors.forge-pink}"
    textColor: "{colors.night}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0.375rem 0.875rem"
  card-plan:
    backgroundColor: "{colors.forge-mist}"
    textColor: "{colors.forge-deep}"
    rounded: "{rounded.box}"
    padding: "2rem"
  card-plan-recommended:
    backgroundColor: "{colors.forge-deep}"
    textColor: "{colors.white}"
    rounded: "{rounded.box}"
    padding: "2rem"
  step-number:
    backgroundColor: "{colors.forge-violet}"
    textColor: "{colors.white}"
    rounded: "{rounded.circle}"
    size: "4.5rem"
---

# Design System: Forge Software

## Overview

**Creative North Star: "The Pampulha Azulejo Panel"**

Forge was born in Pampulha, and the system is built from the two things Niemeyer's modernism left there: a square glazed tile repeated into a panel, and one continuous marquee curve. Every surface is white ground with deep-purple ink; the identity speaks through a single geometric tile module (quarter circle, half moon, quarter ring) set in a strict square grid with hairline joints, and through one violet line that draws itself down the page as the reader moves through the process.

Hierarchy is carried by scale contrast alone: Montserrat 800 at poster size against Montserrat 400 body, with no decorative type, no shadows and no ornament beyond the tile. Density is generous; sections breathe on 5rem to 8rem of vertical padding and divide themselves with a single hairline or a field of névoa. Motion is mechanical and calm: tiles settle into place on load, one tile turns a quarter every few seconds, a tile turns under the pointer. With reduced motion, everything stands still and nothing is lost.

The brand gradient is reserved. It appears once, on the final call to action, as the page's single identity surface.

**Key Characteristics:**
- One tile module (100x100 geometry, three shapes, quarter-turn rotation) repeated at every scale, from a 4x4 hero panel to a 0.75rem list bullet.
- Hairline joints (1px, line color) between tiles; panels read as grout, not cards.
- Montserrat only: 800 for every heading, 400 for text, 700 uppercase tracked for labels.
- Pill buttons, 12px boxes, circles for numbers and social marks. Nothing else rounds.
- Flat: no elevation, depth from fields of névoa, roxo profundo and night.
- The flame is the signed tile: appears once per panel, never rotated.

## Colors

A two-purple palette on white, with névoa and lilás as quiet tile fields and rosa held back for dark grounds.

### Primary
- **Forge Violet** (forge-violet): Every action and every emphasis on white: primary pills, the keyword `em` in headlines, step numbers, the drawn marquee line, focus rings, selection, link underlines, tile figures.
- **Forge Deep** (forge-deep): The ink. Body text color, heading color, the 2px rule that opens a list, outline buttons, the recommended plan field, dark tile grounds, the flame tile ground.

### Secondary
- **Forge Pink** (forge-pink): A single accent per dark surface: the "recommended" badge, quarter-circle bullets inside the deep plan card, the e-mail underline on the gradient. Never as text or mark on white. When pink must be text on a light ground, the brand guide's darker pink (#c2186b) applies; the current build has no such use.

### Neutral
- **Névoa** (forge-mist): Alternate section field (the Process band), plan cards, light tile grounds.
- **Lilás** (forge-lilac): The flame mark inside the signed tile, secondary text on dark grounds, footer text, hover field for the white pill on the gradient.
- **Ink Soft** (ink-soft): Secondary text: leads, descriptions, roles, nav links at rest.
- **Line** (line): Hairline tile joints, section top borders, row dividers, chip borders, the unlit marquee track.
- **Night** (night): The footer ground and the text color on pink badges.
- **White** (white): The page ground and tile ground.
- **WhatsApp Green** (whatsapp-green): Third-party recognition color, only on the floating WhatsApp button. Not a brand color; never use it elsewhere.

### Named Rules
**The One Gradient Rule.** The brand gradient (linear-gradient 135deg, forge-violet to forge-deep) appears only on the final contact surface. Everything else is a flat field.

**The Pink After Dark Rule.** Forge Pink appears only on forge-deep, night or the gradient. On white it does not exist.

**The Tile Palette Rule.** Tiles draw ground and figure from exactly five colors: violet, deep, mist, white, lilac. Pink never enters a tile.

## Typography

**Display Font:** Montserrat (via next/font, with system-ui fallback)
**Body Font:** Montserrat
**Label Font:** Montserrat 700, uppercase, tracked

**Character:** One family, the logo's own, carrying all hierarchy through weight and size. 800 at poster scale against 400 body reads as built and confident without any second voice.

### Hierarchy
- **Display** (800, clamp up to 4.75rem, 0.98, -0.035em): The hero headline only. One keyword may switch to forge-violet.
- **Headline** (800, clamp(2.25rem, 1rem + 4vw, 4rem), 1.02, -0.03em): Section titles, balanced wrap, held to 13-14ch. The closing contact title runs larger (up to 4.75rem), the ownership title up to 5rem.
- **Title** (800, up to 2.5rem, 1.05, -0.025em): Service names and plan-block titles. Smaller steps of the same voice (1.25rem to 1.875rem, -0.01em to -0.02em) name process steps, founders, plans and promises.
- **Lead** (400, 1.1875rem, 1.6): The one sentence under a hero or closing title, max 32-34rem.
- **Body** (400, 1.0625rem, 1.6): Running text in ink-soft for descriptions, max 34-38rem.
- **Label** (700, 0.8125rem, 0.14em, uppercase): List labels and badges. The wordmark "FORGE SOFTWARE" uses the same treatment at 800, 0.875rem.

### Named Rules
**The Scale Alone Rule.** Hierarchy comes from size and weight inside Montserrat. No second family, no italics in headings, no color blocks behind titles. Italic is reserved for the slogan.

## Layout

Mobile-first, two breakpoints: tablet at 768px and desktop at 1024px. A single container (max 1296px, centered) with gutters of 1.5rem, 3rem and 4.5rem at each step. Sections stack full-bleed with 5rem vertical padding on small screens and 8rem on desktop (7rem on the gradient contact surface, 6rem hero bottom).

On desktop, sections split into two asymmetric columns (1fr/500px in the hero, 0.85fr/1.15fr in Process with a sticky intro, 1fr/320px at the close) separated by 4rem to 6rem gaps. The hero runs as three grid areas (title, art, copy): on desktop "title art" / "copy art" with a fluid text column and a fixed 500px panel column, the panel top-aligned with the headline; below desktop the areas stack title, art, copy, so the panel sits between the headline and the lead. Lists run as full-width ruled rows: a 2px forge-deep rule opens the list, 1px line rules close each row. Process uses a 4.5rem numbered margin column through which the marquee line runs. Spacing follows multiples of 4px.

## Elevation & Depth

The system is flat. No surface casts a shadow. Depth comes from tonal fields only: white ground, névoa bands and cards, forge-deep for the recommended plan, night for the footer, the gradient once. Tile panels separate by 1px hairline joints rather than gaps or lift. The step numbers draw their ring with an inset 2px stroke, which is a border, not elevation.

### Named Rules
**The Grout Not Lift Rule.** Separation is a hairline or a field change, never a shadow. A panel is tiles set in grout (1px joints in line color, or white at 25% opacity on the gradient).

## Shapes

Square tiles, round actions. The tile is always a 1:1 square, never rounded, with figure geometry that touches its edges so neighbours join into longer curves. Actions and tags are full pills (999px). Content boxes (plan cards) take 12px corners. Circles are reserved for step numbers and footer social marks. The quarter circle recurs at the smallest scale as the list bullet (0.75rem, single rounded corner at 100%).

## Components

### Buttons
Tactile pills, filled or ruled, never shadowed.
- **Shape:** Full pill (999px), 0.625rem icon gap, 700 weight, active press scales to 0.98.
- **Primary:** forge-violet field, white text, 60px tall, 0 2rem padding, 1.0625rem; often leads with a 22px WhatsApp line icon. Hover shifts the field to forge-deep over 0.25s.
- **Outline (nav):** 2px forge-deep stroke, transparent field, 44px tall. Hover fills forge-deep with white text. Hidden below tablet, where the floating button takes over.
- **On gradient:** white field, forge-deep text, violet icon; hover to lilás.
- **Text link (secondary action):** 700 weight, 2px underline offset 6px in forge-violet (pink on the gradient); hover tints the text.

### Chips
- **Style:** Transparent field, 1px line stroke, pill, 0.5rem 1.125rem padding, 500 weight at 0.9375rem. Used for the "also do" service list.
- **Badge:** pink pill with night label type, only on a dark card.

### Cards / Containers
- **Corner Style:** 12px.
- **Background:** névoa by default; forge-deep for the recommended variant, which switches body text to lilás and bullets to pink.
- **Shadow Strategy:** none (see Elevation & Depth).
- **Border:** none; inner list opens with a 1px line rule at 50% opacity.
- **Internal Padding:** 2rem, 2.75rem on desktop.
- **Plan head:** a column with the badge on its own row above the plan name (name 800, 1.625rem, nowrap). From 768px up, the non-recommended card carries a visibility-hidden badge spacer so both plan names share one baseline side by side.

### Navigation
Slim row, 56px minimum. Left: violet flame mask (26px) and the uppercase tracked wordmark. Right on desktop: 700 links in ink-soft, 2.25rem apart, hover to forge-deep with a 2px violet underline arriving at 6px offset; then the outline pill. Below desktop the links hide; below tablet the nav pill hides too. A floating WhatsApp button (58px whatsapp-green circle, 2px white border instead of a shadow, fixed bottom right) carries contact on every width, but only after the hero CTA (#hero-cta) has left the viewport: until then it rests at opacity 0, translateY(16px) scale(0.9), out of the tab order and pointer events; it fades in over 0.3s opacity and 0.4s ease-out transform, so the two WhatsApp actions never show at once.

### Tile and Tile Panel (signature)
The azulejo module. An SVG square, 100x100 viewBox: a ground rect plus one figure path, either `quarter` (quarter circle from a corner), `half` (half moon on an edge) or `ring` (quarter ring). Orientation is set in quarter turns and animates on `transform: rotate` over 0.9s ease-out. Turns only accumulate, so every move is clockwise.
- **Panel:** a 4x4 grid, 1px line gaps and outer border as joints, a fixed 500px column in the desktop hero. Below 1024px the panel is cropped to a 4x2 band (aspect-ratio 2:1, overflow hidden, max 560px) showing its top two rows, flame included, so the signature stays in the first viewport. On load each cell settles from -90deg and 0.7 scale with opacity, 1.1s ease-out, staggered 55ms in reading order after 150ms. While visible and the tab is active, one random tile turns every 2.6s; hovering a cell turns it.
- **Signed tile:** the Forge flame masked in lilás at 52% on a forge-deep square. Appears once per panel, is skipped by idle and hover turns, and never rotates.
- **Other scales:** 56-88px tiles mark service rows and turn 90deg when the row is hovered; each founder portrait carries one corner tile in its own shape and palette pair (mist ground with a violet quarter; deep ground with a mist half moon); a 2x2 panel on the gradient uses translucent white joints.

### Process Marquee (signature)
A numbered margin column (4.5rem circles) threaded by one undulating SVG path, a canopy that swings left and right between the step numbers and crosses the column center at each one (viewBox 72x1000, stretched to the list height with preserveAspectRatio none). Two copies of the path share pathLength 1: a track in line color and a forge-violet fill, both a 3px round-capped non-scaling stroke. The fill draws itself by animating stroke-dashoffset from 1 to 0 on the list's `--steps` view timeline (entry 40% to exit 20%); each number lights from white with a line ring to a violet field as it enters. Falls back to fully lit numbers where scroll timelines are unsupported, and is static under reduced motion.

### Page Marquee (signature, desktop)
From 1024px up, one absolutely positioned SVG overlay (`PageMarquee`, pointer-events none) turns the Process line into the page spine. Measured from data-marquee anchors, it leaves the bottom center of the hero panel and swings out to the right gutter, halfway between the content edge and the viewport edge. It sways down the gutter in half waves of about 380px, ±26px either side. It then crosses the Process top padding into the first number, picks up again where the Process line ends, and drops straight down the number column. It turns only inside the section's bottom padding, so it never crosses copy. Back in the gutter, it runs down to the final CTA and lands on top of its tile panel. The stroke matches the Process line: 3px, round caps, line-colored track, forge-violet fill. Inside the CTA a clipped copy draws in lilás so the line still reads on the brand gradient. It draws with scroll: a length-by-depth table maps the reading line, at 70% of the viewport, to the stroke-dashoffset. It is fully drawn under reduced motion and hidden below 1024px, where only the Process line remains.

### Motion grammar
One easing everywhere for meaningful motion: ease-out `cubic-bezier(0.16, 1, 0.3, 1)`. Color and underline transitions run 0.2-0.25s on plain ease. The floating WhatsApp button fades and rises in once the hero CTA scrolls away. Founder photos rest in grayscale and recover color on hover (0.5s). `prefers-reduced-motion: reduce` disables the settle, the idle turns, tile transitions, the marquee draw and smooth scrolling.

## Do's and Don'ts

### Do:
- **Do** build every decorative surface from the three-shape tile module on a square grid with 1px line joints.
- **Do** turn tiles only in clockwise quarter turns, with the 0.9s ease-out curve.
- **Do** place the flame tile once per panel, upright, on forge-deep with the lilás mark.
- **Do** carry hierarchy with Montserrat 800 at scale against 400 body; let one keyword per headline go forge-violet.
- **Do** use pills for every action and tag, 12px for boxes, circles for numbers.
- **Do** separate sections with a 1px line rule or a névoa field.
- **Do** keep every motion meaningful without it: reduced motion shows the finished, static state.

### Don't:
- **Don't** use the brand gradient anywhere but the closing contact surface.
- **Don't** put Forge Pink on white, or inside a tile.
- **Don't** add shadows to cards, buttons or panels.
- **Don't** rotate, distort or shadow the flame mark.
- **Don't** round tiles or space them apart with gaps larger than the 1px joint.
- **Don't** introduce a second typeface or set display, headline or title roles in a weight below 800.
