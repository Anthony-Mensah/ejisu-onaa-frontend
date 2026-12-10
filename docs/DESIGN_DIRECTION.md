# Design Direction — Ejisu Onaa Development Initiative

## Visual identity

The site should communicate **traditional heritage meeting modern development and investment opportunity**.

It should feel:

- Premium and professional
- Modern and visually distinctive
- Rooted in Ghanaian and Ashanti heritage
- Welcoming to international investors
- Editorial and photography-led
- Trustworthy and institutional—without looking like a generic government template

Core brand expression: forest green as a strong visual anchor, heritage gold as a restrained highlight, warm ivory as the primary canvas, charcoal for readable text, and soft sage for quiet secondary surfaces.

**Identity:** Ejisu Onaa Development Initiative  
**Tagline:** Heritage. Opportunity. Progress.

---

## Brand colour palette

| Token | Name | HEX | Role |
| --- | --- | --- | --- |
| `--brand-forest-green` | Forest green | `#173D32` | Primary brand / strong anchors |
| `--brand-heritage-gold` | Heritage gold | `#D1AD69` | Restrained highlights, accents, focus rings |
| `--brand-warm-ivory` | Warm ivory | `#F7F5EF` | Page background / light surfaces |
| `--brand-charcoal` | Charcoal | `#252C29` | Body text and high-contrast content |
| `--brand-soft-sage` | Soft sage | `#E8EEE8` | Secondary surfaces, muted blocks |

**Source of truth:** CSS custom properties in `src/index.css`. Semantic shadcn tokens (`--primary`, `--background`, etc.) and Tailwind `@theme` colour utilities map to these brand variables—do not redefine the HEX values in multiple places.

---

## Typography

| Role | Family | Usage |
| --- | --- | --- |
| Headings | **Plus Jakarta Sans** | Strong page titles, section headings, hero statements (semibold–extrabold) |
| Body / UI | **Inter** | Body copy, navigation, forms, interface elements |

Principles:

- Clear typographic hierarchy (display → heading → subhead → body → caption)
- Confident heading weights without cramped tracking
- Generous whitespace
- Carefully controlled line lengths for long reading sections
- Avoid stacking too many competing text blocks in a single viewport

---

## Design principles

1. **Photography leads.** Imagery should carry atmosphere and place; text supports it.
2. **Large, compelling heroes.** Full-bleed or edge-dominant hero treatments on major pages.
3. **Editorial + opportunity.** Combine magazine-like storytelling with carefully designed opportunity sections.
4. **Colour with restraint.** Forest green for anchors; heritage gold sparingly for emphasis—not decoration noise.
5. **Cards are not the default.** Use cards only when they aid interaction or scanning; avoid card grids as the whole visual language.
6. **Responsive by design.** Layouts must work on desktop, tablet, and mobile without collapsing into cramped stacks of identical boxes.
7. **Clear navigation.** Accessible, predictable wayfinding across all planned pages.

---

## Photography direction

- Prioritise authentic sense of place: landscape, community life, craftsmanship, architecture, and development context relevant to Ashanti / Ghanaian settings
- Prefer high-quality, editorial photography over stock clichés
- Heroes should feel immersive; avoid small inset media cards as the main visual idea
- Do not overlay detached promo badges, floating stickers, or cluttered chips on hero media
- When verified local imagery is unavailable, use clearly labelled illustrative placeholders

---

## Animation direction

Use **Motion for React** (`motion`) for intentional presence—not constant motion.

Prefer:

- Soft entrance fades / slight vertical reveals on key sections
- Measured hover states on primary CTAs and interactive links
- Occasional scroll-linked opacity or parallax on hero media (subtle)

Avoid:

- Overly playful or bounce-heavy motion
- Animating every section the same way
- Distracting loops, glow pulses, or gratuitous micro-interactions

Respect `prefers-reduced-motion` when adding motion.

---

## Component styling principles

- **shadcn/ui** supplies functional building blocks (buttons, inputs, dialogs, etc.); visual identity comes from our tokens and layout—not from default SaaS chrome
- Keep radius modest (`--radius` is intentionally restrained)
- Prefer typography, spacing, and photography over borders and shadows for hierarchy
- Primary actions: forest green; secondary/ghost treatments for quieter actions; gold for selective emphasis
- Forms should feel institutional and calm—clear labels, generous hit targets, readable errors

---

## Responsive design expectations

- Mobile-first utility usage with thoughtful desktop editorial layouts
- Navigation must remain usable on small screens (e.g. clear collapse / menu pattern when chrome is built)
- Heroes and imagery should scale without cropping critical subject matter awkwardly
- Touch targets and form fields must remain comfortable on mobile
- Avoid horizontal overflow and dense multi-column stacks that break below tablet widths

Breakpoints should follow Tailwind defaults unless a page-specific need arises.

---

## Things to avoid

- Generic SaaS dashboard aesthetics
- Generic real-estate listing website layouts
- Excessive gradients
- Excessive rounded cards and multi-layer shadows
- Unnecessary decorative ornaments or icon rows that do not inform
- Overly playful animations
- Repetitive sections that all look alike
- Purple/indigo “AI default” themes, dark-mode-first looks, or unrelated trendy templates
- Invented stats, partner strips, or fake trust badges

---

## Implementation note

Design tokens live in `src/index.css`. When adding shadcn components, customise them to this direction rather than accepting stock visual defaults wholesale.
