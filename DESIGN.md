# lament-studio Design System

## 0. Research Log

- Embedded refs: shortlisted `linear.app.md` and `vercel.md` for technical precision; picked `minimalist-skill.md` (Layer A) + `linear.app.md` (Layer B) because the brief needs editorial restraint and engineering precision, not a brand pastiche.
- Astro docs MCP: connected `https://mcp.docs.astro.build/mcp`; queried base-path and GitHub Pages deployment guidance. Result: project-site `base` is the repo path; custom domain removes `base`; official assets use `BASE_URL`.
- Concrete reference: none supplied. Lazyweb, Mobbin, and Imagen lanes were unavailable in this session, so no screenshots or generated drafts were used.
- Direction check: deliberately avoided the warm-cream serif and near-black/acid-green defaults; adapted Linear's precision to a light-first cool paper palette with cobalt and a single dark console surface.

## 1. Atmosphere & Identity

A delivery control room rendered as a document. The page should feel like an engineering handover record: calm paper, precise rules, timestamps, and one dark console that proves the work is real. The signature is the hero's `delivery.log` panel: actual project phases and dates, not decorative terminal cosplay. Nothing floats; every surface is flat and separated by a 1px rule or a luminance step.

## 2. Color

### Palette

| Role | Token | Light | Dark | Usage |
| --- | --- | --- | --- | --- |
| Page background | `--bg` | `#f2f4f5` | `#0b1116` | Page canvas |
| Panel surface | `--surface` | `#f8fafb` | `#111920` | Header, raised rows |
| Subtle surface | `--surface-2` | `#eaf0f3` | `#17212a` | Inline code, quiet fills |
| Primary text | `--ink` | `#0f151b` | `#e9eff5` | Headlines, body |
| Secondary text | `--ink-2` | `#33414d` | `#b9c6d2` | Body, lists |
| Muted text | `--muted` | `#5f6d79` | `#8a99a7` | Metadata, captions |
| Default border | `--line` | `#d5dde3` | `#25323d` | Rules, dividers |
| Strong border | `--line-strong` | `#b9c5ce` | `#354653` | Hover edges |
| Accent | `--accent` | `#1f4bff` | `#8fa8ff` | Primary CTA, links, focus |
| On accent | `--accent-ink` | `#ffffff` | `#071021` | Text on accent |
| Accent wash | `--accent-soft` | `#e3e9ff` | `#1a2a55` | Selected/quiet emphasis |
| Console background | `--console-bg` | `#0c1319` | `#060b10` | Delivery log, contact band |
| Console text | `--console-ink` | `#e7eef5` | `#e7eef5` | Text on console |
| Console muted | `--console-muted` | `#93a4b3` | `#8fa0ae` | Log metadata |
| Console rule | `--console-line` | `#23303b` | `#1c2833` | Panel rules |
| Console accent | `--console-accent` | `#9db4ff` | `#9db4ff` | Links on the dark console/contact band |
| Success | `--ok` | `#1f7a4d` | `#62c08a` | Done state text |
| Warning | `--warn` | `#9a5b00` | `#e0a45a` | In-progress state text |

Rules:

- Accent is reserved for the primary action, links, and the focus ring. It never decorates a card or a heading.
- The console panel is the only dark surface in the light theme; it carries the page's strongest contrast.
- No gradients, glass, or colored side stripes. State is encoded by text plus one ink at different alphas.

## 3. Typography

### Scale

| Level | Size | Weight | Line height | Tracking | Usage |
| --- | --- | --- | --- | --- | --- |
| Display | `clamp(3.2rem, 7vw, 5.6rem)` | 700 | 0.98 | -0.035em | Hero H1 |
| H2 | `clamp(2rem, 3.6vw, 3.2rem)` | 700 | 1.05 | -0.025em | Section titles |
| H3 | `1.375rem` | 600 | 1.3 | -0.01em | Row titles, step titles |
| Lead | `1.125rem` | 400 | 1.75 | 0 | Hero lead |
| Body | `1rem` | 400 | 1.7 | 0 | Paragraphs |
| Small | `0.875rem` | 400 | 1.6 | 0 | Notes, captions |
| Mono label | `0.75rem` | 500 | 1.4 | 0.08em | Timestamps, status labels |
| Mono body | `0.8125rem` | 400 | 1.7 | 0 | Delivery log, code |

### Font Stacks

- Sans: `"PingFang SC", "Hiragino Sans GB", "Noto Sans SC", "Source Han Sans SC", "Microsoft YaHei", system-ui, sans-serif`
- Mono: `"SFMono-Regular", "JetBrains Mono", "IBM Plex Mono", Menlo, Consolas, monospace`

Rules: no Inter/Roboto; two families only; body never below 14px; Chinese headings use at most -0.035em tracking.

## 4. Spacing & Layout

### Base Unit

4px. Scale: 4, 8, 12, 16, 24, 32, 48, 64, 80, 96, 128.

- Container: 1180px max, 24px gutters at mobile, 40px at desktop.
- Section padding: 128px desktop, 72px mobile.
- Hero padding: 96px top / 80px bottom desktop, 64px / 56px mobile.
- Grid: 12 columns desktop; single column below 900px.

**Layout:** `Scroll document, 12-col 1180px container; hero 7/5 split; capability/workflow/evidence rows are 1px-rule lists; single column below 900px; static header; no nested scroll owners; delivery log is static content.`

## 5. Components

### Screen brief (index)

- Primary action: email `lament.wy@gmail.com` for a 30-minute diagnosis.
- Information priorities: 1) positioning + delivery proof, 2) capabilities, 3) workflow and human checkpoints, 4) evidence links, 5) contact.
- Left out on purpose: testimonials, client logos, pricing, stat tiles, decorative badges, forms, WeChat (TBD).
- Required content: H1, lead, primary/secondary CTA, three capabilities, four workflow steps, four evidence entries, about paragraph, email, GitHub, footer, 404.

### Header

- Structure: wordmark + anchor nav + email link.
- States: link hover (ink -> accent), focus-visible ring.
- Accessibility: `header` landmark, nav labelled, 44px targets.
- Layout: flex row; collapses to wordmark + email below 760px (nav moves under).

### Button

- Primary: accent background, `--accent-ink` text, 2px radius, 12px 18px, min-height 44px.
- Secondary: transparent, 1px `--line` border, `--ink` text.
- States: hover darkens/lightens the accent; active translateY(1px); focus-visible 2px accent ring with 3px offset.
- No shadows, no pill radius.

### DeliveryLog

- Structure: console panel; header row (`delivery.log`, `static / no client JS`); rows of date, phase, title; closing prompt line with a block cursor.
- Surface: `--console-bg`, 1px `--console-line`, 0 radius.
- States: none (static); cursor blinks unless reduced motion.
- Accessibility: `figure` with `figcaption`; text remains readable without JS.
- Layout: grid rows; horizontally scrollable only if the longest line cannot wrap (it wraps at 390).

### SectionHeader

- H2 + optional right-aligned note; 1px top rule; no kicker labels.
- Accessibility: heading order h2 after h1.

### CapabilityRow / EvidenceRow

- 1px top rule, no card. Desktop: label column + body column + meta/link column. Mobile: stacked.
- Hover: link color only; no lift.

### WorkflowStep

- Four rows, each with a mono step number, title, actor, output, and human checkpoint.
- The number is meaningful because the process is ordered.

### ContactBand

- Full-width console surface with large email link and mailto button.
- 1px top/bottom console rules; no rounded container.

### 404

- Centered message, link home, and redirect script for known blog prefixes.
- Script strips `BASE_URL` before matching; no redirect for unknown paths.

## 6. Motion & Interaction

| Type | Duration | Easing | Usage |
| --- | --- | --- | --- |
| Micro | 140ms | ease-out | Link/button hover, focus |
| Hero entry | 480ms | cubic-bezier(0.16, 1, 0.3, 1) | H1/lead/CTA/console fade-up |
| Cursor | 1.2s steps(1) | linear | Console block cursor |

- Only `opacity` and `transform` animate.
- `prefers-reduced-motion: reduce` removes entry animation and cursor blink.
- No scroll-triggered animation, parallax, or hover lift.

## 7. Surfaces & Depth

- Flat by default. No box-shadow, `backdrop-filter`, glass, neumorphism, or mesh gradients.
- Depth comes from luminance steps (`--bg` -> `--surface` -> `--console-bg`) and 1px rules.
- No rounded cards. Buttons use 2px radius; panels use 0.
- Icons: inline SVG only, 1.5px stroke, no emoji.

## 8. Accessibility

- WCAG 2.2 AA target: text 4.5:1, large text 3:1, control edges 3:1, focus ring 3:1 against both surfaces.
- Visible `:focus-visible` ring, never removed.
- Skip link to `#main`.
- Semantic landmarks: `header`, `nav`, `main`, `footer`; one `h1`, ordered headings.
- Touch targets >=44px; inline links exempt by WCAG.
- No horizontal scroll at 320/390; long tokens wrap.
- `lang="zh-CN"`; email link has an accessible name.
- Motion respects `prefers-reduced-motion`.

## 9. Known Debt

- OG image is generated from the built hero after the first deploy; final artwork can be refined in P6.
- Blog and OmniHotSpot are separately maintained properties; keep their URLs in `site.ts` rather than duplicating them.
- WeChat is intentionally absent until the user confirms a handle.
- Automatic dark theme is implemented; no manual theme toggle (not required).
