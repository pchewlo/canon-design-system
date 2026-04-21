# Canon — Design Library

This is the living design system for **Canon**, a minimal B2B SaaS product.

It's a React + Vite + TypeScript app that acts as both the *documentation* for the brand and the *source of truth* for every token, component, pattern, and prototype we ship.

Read this file before changing anything.

---

## Design philosophy

Canon has two voices — keep them separate.

1. **In-product voice: Notion-quiet.** Warm near-black text on paper-white surfaces. Inter everywhere. Tight 4px radii. Hairline borders (`rgba(55,53,47,0.09)`). Generous whitespace, compact controls. Never decorate.
2. **Brand voice: serif-still.** The wordmark is small-caps serif with wide tracking — institutional signage, not a tech logo. The word does the work; there is no symbol. A companion `C` mark covers small contexts where the wordmark would render below 14px.

If you're touching product UI, you're in voice 1. If you're touching the brand lockup, hero, deck, or favicon, you're in voice 2.

---

## Build commands

```bash
npm install   # first time only
npm run dev   # dev server on http://localhost:5250
npm run build # type-check + production build
npm run lint  # eslint
npm run preview
```

The dev server is pinned to **port 5250** (`vite.config.ts`, `strictPort: true`) so the Claude Code preview panel always knows where to look.

---

## App structure

```
Design System/
├─ index.html              ← sets data-theme="light" by default
├─ public/                 ← static assets (favicons, images)
├─ src/
│  ├─ main.tsx             ← ReactDOM entrypoint
│  ├─ App.tsx              ← route state, theme state, renders Sidebar + TopBar + page + DocPanel
│  ├─ index.css            ← the entire token system (3 layers)
│  ├─ data/
│  │  └─ assetRegistry.ts  ← SINGLE SOURCE OF TRUTH for colors/type/icons/components/patterns/prototypes
│  ├─ components/          ← reusable primitives (one file per component)
│  │  ├─ Button.tsx
│  │  ├─ Badge.tsx
│  │  ├─ Avatar.tsx
│  │  ├─ Card.tsx
│  │  ├─ Modal.tsx
│  │  ├─ Select.tsx
│  │  ├─ Textarea.tsx
│  │  ├─ Table.tsx
│  │  ├─ Field.tsx
│  │  ├─ TextInput.tsx
│  │  ├─ CanonWordmark.tsx  ← brand mark (serif small-caps)
│  │  ├─ CMark.tsx          ← companion C mark
│  │  ├─ Sidebar.tsx / TopBar.tsx / DocPanel.tsx / CopyButton.tsx / StatusDot.tsx
│  ├─ pages/               ← one file per top-level nav item
│  ├─ patterns/            ← compositions of components (real, not placeholders)
│  │  ├─ NavBar.tsx
│  │  ├─ SidebarPattern.tsx
│  │  ├─ CardPattern.tsx
│  │  ├─ ModalPattern.tsx
│  │  ├─ DataTablePattern.tsx
│  │  ├─ FormLayoutPattern.tsx
│  │  └─ SearchPattern.tsx
│  └─ prototypes/          ← full-screen flows with browser/desktop chrome
```

**Sidebar** — collapsible navigation. Header shows the `CMark` + `CanonWordmark` + "Design Library".
**Top bar** — always 100% width. Page title, status badge, copy-code button, Documentation button.
**Right-side doc panel** — `DocPanel.tsx`. Never a modal; always slides in from the right.
**Patterns** — each renders centered in the viewport via `PatternPage.tsx`. A switch in that file maps slugs to real pattern components.
**Prototypes** — full-screen override. No sidebar, no top bar.

### The asset registry

`src/data/assetRegistry.ts` exports typed arrays: `colors`, `typography`, `icons`, `components`, `patterns`, `prototypes`. Plus `stats()` and `rollupStatus()`.

**Add an entry → it appears automatically** on its page. No routing changes, no switch statements, except:

- For a new **component** with a custom preview: add a `case` in `ComponentsPage.tsx#ComponentPreview`.
- For a new **pattern**: add a `case` in `PatternPage.tsx#renderPattern`, and create the file in `src/patterns/`.

---

## Status workflow

| Status | Meaning | Color |
|---|---|---|
| `draft` | Idea only | Stone `#9B9A97` |
| `in-progress` | Being built | Yellow `#D9730D` |
| `ready` | Production-ready | Green `#448361` |

To change an item's status: open `assetRegistry.ts`, find it by `id`, change the `status` field.

Status appears in three places, always in sync: sidebar dot (rolled up), top-bar badge, card chip.

---

## Replacing placeholders

Every new item starts with `placeholder: true`. To promote:

1. **Color** — add raw hex to Layer 1 in `index.css`, wire into a Layer 2 semantic token, update `hex`/`token` in registry, flip `placeholder: false`.
2. **Typography** — add/reuse CSS variable, update `family`/`size`/`weight`/`lineHeight` in registry.
3. **Component** — create `src/components/YourComponent.tsx` using **only semantic tokens** (no raw hex). Add a `case` in `ComponentsPage.tsx` for its preview. Flip the registry flag.
4. **Pattern** — create `src/patterns/YourPattern.tsx` composing components from `src/components/`. Add a `case` in `PatternPage.tsx#renderPattern`.

---

## Two-way sync rules (MOST IMPORTANT)

1. **Tokens ↔ Components ↔ Patterns ↔ Prototypes all sync.** Changing a token changes every component. Changing a component changes every pattern that imports it.
2. **If you create a pattern while building a prototype** — build the pattern in `src/patterns/` first, then import it.
3. **If you create a component while building a pattern** — build it in `src/components/` first, register it, then import it.
4. **If you introduce a new color/font/radius/shadow** anywhere — add it to `index.css` and register it. Never inline raw values in a component.
5. **Updating a component updates every downstream user.** That's the point. For a one-off variant, add a prop; don't copy the file.
6. **If you find yourself editing a component from inside a prototype**, stop. Open the source file and edit it. Prototypes update automatically.
7. **One source file per component. Imported everywhere. Never duplicated.**

---

## Token architecture (3 layers)

Every visual value lives in `src/index.css` in three cascading layers:

### Layer 1 — Raw palette
Primitive values. Prefixed `--canon-*` or `--palette-*`. Examples:
```css
--canon-ink:       #37352F;
--canon-navy:      #1A2332;
--canon-cream-brand:#F3EFE6;
```
**Never reference these in components.**

### Layer 2 — Semantic tokens
Role-based. What the *role* gets, not what the *thing* is.
```css
--bg-canvas:      var(--canon-paper);
--text-primary:   var(--canon-ink);
--accent:         var(--canon-navy);       /* primary button color */
--border-default: rgba(55, 53, 47, 0.12);
```
**Components reference ONLY these.**

### Layer 3 — Component tokens
Component-specific, derived from Layer 2.
```css
--btn-height-md: 32px;
--input-height:  32px;
--sidebar-width: 240px;
```

**Light theme is default.** Dark theme via `[data-theme="dark"]` (sun/moon toggle in the sidebar).

---

## Brand quick-reference

### Colors
**In-product (Notion-style):**
- Paper `#FFFFFF` — canvas
- Cream `#FBFBFA` — sunk surface
- Fog `#F7F7F5` — alt surface, hover chip
- Ink `#37352F` — primary text (the Notion warm near-black)
- Graphite `#5F5E5B` — secondary text
- Stone `#9B9A97` — muted text

**Brand (institutional serif):**
- Ink Navy `#1A2332` — default wordmark + primary button
- Oxford Green `#1D3A2F` — distinctive mark variant
- Graphite `#1F1E1C` — editorial / print mark
- Cream `#F3EFE6` — inverse mark, brand surface

**Status:**
- Green `#448361` · Yellow `#D9730D` · Red `#D44C47` · Stone `#9B9A97`

**Link-only:** `#2383E2` (inline hyperlinks; never primary actions).

### Fonts
- **Inter** (`--font-sans`, `--font-display`) — all product UI, headings and body
- **Iowan Old Style → Palatino → Georgia** (`--font-brand`) — brand wordmark only
- **JetBrains Mono** (`--font-mono`) — code, token values

### The wordmark
Use `<CanonWordmark size="xl|lg|md|sm" color="navy|green|graphite|inverse" />`. Never recreate the wordmark in ad-hoc markup. Never set it in a sans-serif. Never reduce tracking below 0.20em. Below 14px, switch to `<CMark />`.

Rules:
- **Do** use predefined sizes (XL, LG, MD, SM). Tracking widens as size shrinks — don't interpolate.
- **Do** maintain clear space equal to one cap-height on all sides.
- **Do** render on cream `#F3EFE6` or pure white.
- **Don't** use bold or italic weights.
- **Don't** place on red, oxblood, or any branded colored background.
- **Don't** add taglines or icons next to the wordmark in the official lockup.

### Tone
Precise. Institutional. Never breathless. Lowercase UI labels, sentence-case headings. No exclamation marks in product copy. UK spelling for brand/marketing, US spelling in product (for consistency with integrations).
