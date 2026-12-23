---
name: ARIA Safety Intelligence
description: Calm, high-contrast personal safety platform pairing warm cream editorial bands with obsidian surfaces, deep burgundy, blush coral, and muted bronze.
colors:
  burgundy: "#5C1A24"
  burgundy-light: "#7A2B37"
  burgundy-deep: "#3A0E15"
  wine: "#49131C"
  coral: "#ffb2b8"
  coral-soft: "#FFB4B4"
  bronze: "#C8934F"
  canvas: "#0C0A0B"
  background: "#151314"
  card-dark: "#161213"
  surface-container: "#211f20"
  card-border: "#3A2A2D"
  cream: "#F2EDE9"
  ink-dark: "#0C0A0B"
  espresso-body: "#4A3E41"
  stone-body: "#D8D3D0"
  stone-muted: "#B8B0AD"
typography:
  display-hero:
    fontFamily: "Plus Jakarta Sans, system-ui, sans-serif"
    fontSize: "clamp(2.35rem, 6.5vw, 4.25rem)"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.03em"
  headline-lg:
    fontFamily: "Plus Jakarta Sans, system-ui, sans-serif"
    fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  headline-md:
    fontFamily: "Plus Jakarta Sans, system-ui, sans-serif"
    fontSize: "clamp(1.25rem, 3.4vw, 1.5rem)"
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: "0.04em"
  body-lg:
    fontFamily: "DM Sans, system-ui, sans-serif"
    fontSize: "clamp(1rem, 0.35vw + 0.92rem, 1.125rem)"
    fontWeight: 400
    lineHeight: 1.65
  body-md:
    fontFamily: "DM Sans, system-ui, sans-serif"
    fontSize: "clamp(0.9375rem, 0.2vw + 0.89rem, 1rem)"
    fontWeight: 400
    lineHeight: 1.6
  quote:
    fontFamily: "Newsreader, Georgia, serif"
    fontSize: "clamp(1.1875rem, 1.2vw + 0.9rem, 1.5rem)"
    fontWeight: 400
    lineHeight: 1.55
  label-sm:
    fontFamily: "Plus Jakarta Sans, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "0.1em"
rounded:
  sm: "0.125rem"
  DEFAULT: "0.25rem"
  md: "0.375rem"
  lg: "0.5rem"
  xl: "0.75rem"
  full: "9999px"
spacing:
  base: "8px"
  stack-sm: "12px"
  stack-md: "24px"
  stack-lg: "48px"
  gutter: "24px"
  container-margin-mobile: "20px"
  container-margin-desktop: "40px"
components:
  button-primary-dark:
    backgroundColor: "{colors.burgundy}"
    textColor: "{colors.cream}"
    rounded: "{rounded.full}"
    padding: "12px 28px"
  button-primary-dark-hover:
    backgroundColor: "{colors.burgundy-light}"
  button-primary-light:
    backgroundColor: "{colors.burgundy}"
    textColor: "{colors.cream}"
    rounded: "{rounded.full}"
    padding: "12px 28px"
  button-primary-light-hover:
    backgroundColor: "{colors.wine}"
  button-secondary-dark:
    backgroundColor: "transparent"
    textColor: "{colors.cream}"
    rounded: "{rounded.full}"
    padding: "12px 28px"
  button-secondary-light:
    backgroundColor: "transparent"
    textColor: "{colors.burgundy}"
    rounded: "{rounded.full}"
    padding: "12px 28px"
  status-pill:
    backgroundColor: "{colors.wine}"
    textColor: "{colors.coral}"
    rounded: "{rounded.full}"
    padding: "4px 10px"
---

# Design System: ARIA Safety Intelligence

## Overview

**Creative North Star: "Calm Editorial Vigilance"**

ARIA is an AI-powered personal safety platform built for moments when manually unlocking a phone and pressing an SOS button is not possible. The visual system deliberately avoids both alarmist bright-red emergency clichés and generic dark-mode SaaS templates (no neon gradients, no pulsing dot badges, no icon-in-tinted-square card grids).

Instead, every page alternates calm **Warm Cream** editorial bands (`#F2EDE9`) with deep **Obsidian Canvas** (`#0C0A0B`) and **Charcoal** (`#151314`) sections. **Deep Burgundy** (`#5C1A24`) carries primary authority and actions, **Soft Coral** (`#ffb2b8`) highlights active states and urgent notices, **Muted Bronze** (`#C8934F`) handles metadata and section indices, and **Newsreader** italics give human weight to founder voices and quotes.

**Key Characteristics:**
- High-contrast cream-and-obsidian editorial rhythm across every route
- Hairline-divided lists and clean typographic grids over repetitive boxed icon cards
- Honest, restrained safety communication (explicit limitations, zero-baseline charts, clickable `112` / `181` notices)
- Single-family icon set (**Material Symbols Outlined**) paired with bundled `@fontsource` webfonts

## Colors

A restrained dark-and-editorial palette where burgundy signals trust and protection, blush coral signals focus and active states, and bronze marks quiet structural metadata.

### Primary
- **Deep Burgundy** (`#5C1A24`): Primary action buttons, hero accent phrases on cream, timeline completion tracks, brand highlight.
- **Burgundy Light** (`#7A2B37`): Hover state for primary buttons on dark surfaces.
- **Burgundy Deep** (`#3A0E15`): Deep hover accent for links on cream surfaces.
- **Wine** (`#49131C`): Translucent tint (`bg-[#49131C]/35` to `/60`) for status pills, featured callouts, and disclaimer panels.
- **Soft Coral** (`#ffb2b8` / `#FFB4B4`): Active nav indicators, key stat highlights, interactive focus rings, primary accent phrases on dark surfaces.

### Secondary
- **Muted Bronze** (`#C8934F`, CSS var `--bronze`): Step indices (`01`, `02`, `03`), role captions, contact icons, and subtle metadata labels.

### Neutral
- **Obsidian Canvas** (`#0C0A0B`): Navbar, footer, hero ground, high-contrast bands, logo tiles, and contact panel section.
- **Charcoal Background** (`#151314`): Primary dark body surface and alternating mid-tone bands.
- **Dark Card Surface** (`#161213`): Structured panels (contact box, NCRB chart container, use-case cards, simulation frame).
- **Surface Container** (`#211f20`): Secondary tonal container for alternating founder quote bands.
- **Hairline Border** (`#3A2A2D`): Primary 1px divider and subtle border across dark sections.
- **Warm Cream** (`#F2EDE9`): Editorial light hero/closing sections and primary light text on dark backgrounds.
- **Ink Dark** (`#0C0A0B`): Headlines and high-emphasis text on cream surfaces.
- **Espresso Body** (`#4A3E41`): Body paragraphs on cream surfaces (≥4.5:1 contrast).
- **Stone Body** (`#D8D3D0`): Primary readable body text on dark surfaces.
- **Stone Muted** (`#B8B0AD`): Secondary captions, metadata, and copyright copy on dark surfaces.

**The Cream-and-Obsidian Alternation Rule.** Avoid stacking two identical full-bleed dark bands with no border or tone shift; alternate `#F2EDE9` editorial anchors with `#0C0A0B` / `#151314` separated by 1px `#3A2A2D` hairlines.

**The No-Faux-Alarm Rule.** Reserve `#ffb2b8` and `#49131C` notices for genuine safety disclaimers, active states, and escalation outcomes—never alarmist bright red or glowing zero-offset halos.

## Typography

**Heading / UI Font:** **Plus Jakarta Sans** (`500`, `600`, `700`) — crisp geometric clarity for headlines, navigation, controls, and tabular metrics.
**Body Font:** **DM Sans** (`400`, `400i`, `500`) — comfortable, neutral readability at long-form measures (`55–68ch`).
**Quote Font:** **Newsreader** (`400`, `400i`, `500`, `500i`) — editorial serif reserved for founder reflections and core pull-quotes.

All three families are self-hosted via `@fontsource` in `src/index.css`. Icons use **Material Symbols Outlined**.

### Hierarchy
- **Display Hero** (700, `clamp(2.35rem, 6.5vw, 4.25rem)`, line-height `1.08`, tracking `-0.03em`): Landing and page hero `<h1>` headlines, balanced with `text-wrap: balance`.
- **Headline Large** (700, `clamp(1.75rem, 3.5vw, 2.5rem)`, line-height `1.15`, tracking `-0.02em`): Primary section headings (`<h2>`).
- **Headline Medium** (700, `clamp(1.25rem, 3.4vw, 1.5rem)`, line-height `1.3`, tracking `0.04em`): Sub-level accents and navbar wordmark spacing.
- **Body Large** (400, `16px–18px`, line-height `1.65`): Intro paragraphs and key narrative copy (`max-w-[60ch]`–`68ch`).
- **Body Medium** (400, `15px–16px`, line-height `1.6`): Standard content copy and list descriptions.
- **Quote** (400 italic, `19px–24px`, line-height `1.5–1.6`): Newsreader serif pull-quotes and founder statements.
- **Label / Metadata** (600, `11.5px–13px`, tracking `0.1em–0.14em`, uppercase): Table labels, role metadata, status pills, and footer headings.

**The Tabular Data Rule.** Apply `tabular-nums` on every metric (`4,41,534`), chart axis tick, step counter, and lightbox index (`1 / 7`).

## Layout

- **Container width:** Centered `max-w-[1200px]` (`max-w-7xl` in the sticky navbar) with responsive side gutters (`20px` mobile, `24px` tablet, `40px` desktop).
- **Spacing rhythm:** 8px base scale; section vertical padding `py-14 lg:py-20` (`56px` mobile / `80px` desktop); inner section rhythm uses `gap-8`–`gap-12` and hairline `divide-y divide-[#3A2A2D]` lists instead of nested card grids.
- **Breakpoints:**
  - `sm` (`640px`): Horizontal button pairings and 2-up card/stat rows.
  - `md` (`768px`): 2-column founder stories (alternating left/right) and 2×2 use-case grids.
  - `960px` (custom `.contact-grid`): Switches Partner With Us contact panel from 1-column stack to 3 equal columns so long email addresses never wrap mid-word on `768px` tablets.
  - `lg` (`1024px`): Desktop horizontal navbar replaces the hamburger drawer; interactive workflow diagram switches from vertical stack to horizontal SVG.
  - `xl` (`1280px`): Full nav link labels (`Privacy & Safety`, `Trust & Recognition`) expand from compact tablet labels (`Privacy`, `Recognition`).

## Elevation & Depth

Hierarchy relies on **tonal surface shifts** and crisp **1px `#3A2A2D` hairline borders** rather than heavy drop shadows.

- **Canvas (`#0C0A0B`) vs. Mid (`#151314`) vs. Panel (`#161213` / `#211f20`):** Subtle value steps distinguish bands, panels, and alternating rows without visual clutter.
- **Hairline Borders:** `1px solid #3A2A2D` (dark) or `1px solid rgba(92, 26, 36, 0.15–0.25)` (cream) define boundaries cleanly.
- **Shadow Vocabulary:**
  - *Toast / floating status:* `0 14px 34px rgba(0, 0, 0, 0.5)` (only elevated chrome on the site).
  - *Static cards & panels:* Flat (no ambient drop shadows or glowing colored halos).

## Shapes

The radius scale in `tailwind.config.js` is strictly monotonic:
- `sm`: `2px` (`0.125rem`)
- `DEFAULT`: `4px` (`0.25rem`)
- `md`: `6px` (`0.375rem`)
- `lg`: `8px` (`0.5rem`) — logo tiles, small icon buttons, modal media frames
- `xl`: `12px` (`0.75rem`) — panels, disclaimers, portrait frames, contact card, simulation shell
- `full`: `9999px` — **true pills** (all marketing CTAs, topic/scenario controls, status badges, toasts) and **true circles** (founder headshots, timeline dots, list bullets)

**The Full-Border Callout Rule.** Rounded notice/disclaimer panels (`rounded-xl`) use a full uniform `1px` border (`border border-[#FFB2B8]/25`) instead of thick one-sided `border-l-4` bars, preventing curved bracket-shaped corner artifacts.

## Components

- **Navigation (`Navbar.tsx` + `MobileNavDrawer.tsx`):** Sticky `68px`–`72px` translucent `#0C0A0B/95` bar with `backdrop-blur-md`, wordmark + logo, 5 semantic `<ul>/<li>` route links, and 1 pill primary CTA (`Partner With Us`, adapting to `Get in Touch` on `/partner-with-us`). Below `1024px`, a focus-trapped slide-in drawer displays all routes, primary CTA, and a direct `112` / `181` emergency line.
- **Buttons:** Unified `rounded-full` pill geometry across all pages with `min-h-[44px]`–`48px` touch targets:
  - *Primary:* `#5C1A24` fill with `#F2EDE9` text (`hover: #7A2B37` on dark, `#49131C` on cream).
  - *Secondary (dark):* Transparent with `1px solid #3A2A2D` border (`hover: border-[#FFB2B8] text-[#FFB2B8]`).
  - *Secondary (cream):* Transparent with `1px solid #5C1A24` border (`hover: bg-[#5C1A24]/10`).
- **Status & Metadata Pills:** `rounded-full`, `bg-[#49131C]/60`, `border border-[#5C1A24]`, `#FFB2B8` text (e.g., `AI/ML`, `Rule-based (V1)`, `User-controlled`). Non-interactive pills never mimic toggle switches.
- **Achievements List & Lightbox (`AchievementsSection.tsx` + `ImageLightbox.tsx`):** Single verifiable hairline-divided list pairing each milestone logo, caption, title, and description directly beside its **View proof** / **View photo** button. Lightbox displays uncropped media with `prev`/`next`, Escape close, Tab focus trap, caption, and `1 / N` counter.
- **Interactive Workflow Simulation (`AriaWorkflowAnimation.tsx`):** Scenario pill controls (`Normal`, `Uncertain`, `High risk`) with `aria-pressed` jump immediately to a clean full-opacity hold state (decoupled from hover/focus pause so clicking while hovering never stalls mid-fade). Displays the no-response escalation path explicitly. Uses horizontal SVG from `1024px+` and vertical layout below `1024px`.
- **Contact Panel (`PartnerWithUs.tsx`):** 3-column (`≥960px`) panel with `#3A2A2D` internal dividers listing labeled co-founder contacts (**Anushka Singh · Co-Founder & COO · Primary**, **Durgesh Sharma · Co-Founder & CTO**), partnership email, one-click **Copy** buttons backed by accessible live `Toast` feedback, and an explicit `"not an emergency helpline"` disclaimer linking `tel:112` and `tel:181`.
- **Footer (`Footer.tsx`):** Balanced 4-column desktop grid (`Brand` | `Platform` (4) | `Company` (4, incl. `Terms of Service`) | `Contact` with names/roles and `112`/`181` notice) above a bottom bar with copyright, Privacy & Terms links, and Back to top control.

## Do's and Don'ts

### Do:
- **Do** use semantic Tailwind tokens (`bg-canvas`, `bg-card-dark`, `border-card-border`, `text-cream`, `text-coral`, `text-bronze`) or the exact documented hex values from this file's frontmatter.
- **Do** keep `borderRadius.full` strictly at `9999px` so circular avatars and pill CTAs stay geometrically true.
- **Do** pair every achievement claim directly with its matching certificate or team photo (`proofImage` + descriptive `proofAlt`).
- **Do** include clickable `tel:112` and `tel:181` emergency links on disclaimers, footer safety notes, and contact pages.
- **Do** maintain `≥44px` touch targets, visible `#FFB2B8` focus rings, `<main id="main-content">` landmarks, and per-route `document.title` values.
- **Do** start non-interactive content visible at `opacity: 1` (never hide entire sections behind scroll-reveal `opacity: 0`).
- **Do** honor `prefers-reduced-motion` across animations and transitions.

### Don't:
- **Don't** build pages out of repeated dark boxes containing Material Symbols icons inside tinted rounded squares.
- **Don't** leave orphaned 3+2, 2-2-1, or 4+3 grids—choose balanced layouts (2×2, 3-up, 4-up, or hairline-divided lists).
- **Don't** add `hover:-translate-y-4` leaps or `tabIndex={0}` focus stops to non-clickable cards.
- **Don't** apply `md:whitespace-nowrap` to prose sentences or long emails that can overflow narrow viewports.
- **Don't** show faux toggle switches for permissions users can only change in OS settings.
- **Don't** use one-sided thick `border-l-4` borders on rounded containers.
- **Don't** place decorative watermarks behind headline copy without clean separation or feathering.
- **Don't** claim perfection or present ARIA as a replacement for emergency responders.
