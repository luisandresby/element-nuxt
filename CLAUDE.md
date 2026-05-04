# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev        # Nuxt dev server (http://localhost:3000)
npm run dev:rm     # Same, but removes .nuxt/ first — use when auto-imports or module config get out of sync
npm run build      # Production build (.output/)
npm run preview    # Serve the built app
npm run generate   # Static site generation
```

There is no test or lint script configured. TypeScript checking happens implicitly via Nuxt's generated `.nuxt/tsconfig.*.json` references — `npm run build` will surface type errors.

## Stack

- **Nuxt 4** with the `app/` source-directory convention (everything lives under `app/`, not in the project root). Root `tsconfig.json` references the generated `.nuxt/tsconfig.*.json` files.
- **Element Plus 2.13** via `@element-plus/nuxt` — components are auto-imported, but **`ElMessage`, `ElMessageBox`, `ElNotification`, `ElLoading` are NOT** (they're called from script, not parsed from templates). Always `import { ElMessage } from 'element-plus'` explicitly.
- **Forced dark mode**: `nuxt.config.ts` sets `htmlAttrs.class: "dark"`, and `useDark()` in layouts manages the toggle. Element Plus dark CSS is loaded via `app/assets/css/index.css` → `element-plus/theme-chalk/dark/css-vars.css`.
- **`@vueuse/nuxt`** auto-imports `useDark`, `useToggle`, etc.
- **`@nuxt/icon`** for non-Element icons (e.g. `<Icon name="logos:nuxt-icon" />` in layouts).

## Layout system

Two layouts in `app/layouts/`:

- `main.vue` — sidebar + header + content. Default for ordinary pages.
- `identifications.vue` — sidebar + main content only (no header). Use for full-bleed workspace pages where every pixel of vertical space matters (split table+map views, video player + timeline, etc.).

Pages opt in via `definePageMeta({ layout: "identifications" })`. Without that, `main` is implied (pages just slot into `<NuxtLayout><NuxtPage /></NuxtLayout>` from `app/app.vue`).

## Full-bleed page pattern

The dense workspace pages (`app/pages/advanced-search/`, `app/pages/identificaciones/`, `app/pages/maps/`) all share a structure worth knowing before adding a new one:

1. Root container: `height: 100%; display: flex; flex-direction: column; overflow: hidden`.
2. Top filter bar: `<el-card>` with `border-radius: 0` and `:body-style="{ padding: 0 }"`.
3. Main split: `<el-row class="content-row">` where the row has `height: 100%; flex-wrap: nowrap`, and each `<el-col>` is a `flex` column owning a full-height `<el-card>`. The card needs `:body-style="{ padding: 0, height: '100%', display: 'flex', flexDirection: 'column' }"` for inner sections (header / scroll body / footer) to size correctly.
4. `min-height: 0` on the main wrapper is **required** — without it, tall children overflow the row and break the split.
5. Bottom timeline bar: another `<el-card>` with `border-radius: 0` and `flex-shrink: 0`.

These pages stack to one column on `max-width: 767px`. Reuse the existing pages as templates.

## Components

- **`app/components/LeafletMap.vue`** — wraps Leaflet with `leaflet-draw`. Loads Leaflet via dynamic `import()` inside `onMounted` so it never runs during SSR. Exposes `zoomIn`/`zoomOut` via `defineExpose` (use a typed `ref<{ zoomIn(): void; zoomOut(): void }>` from the parent). The `await new Promise(r => setTimeout(r, 50))` before `L.map(...)` is intentional — gives the container time to size before Leaflet measures it; removing it produces blank/oversized tiles on first paint. Auto-imported by Nuxt — no need to import.
- **`app/components/BaseDatatable.vue`** — typed wrapper around `el-table` with normalized column config and `sort-change` / `filter-change` / `selection-change` re-emitted. Prefer this over bare `<el-table>` for new tables that need sort/filter/selection plumbing; bare `<el-table>` is fine for static display.
- **`app/types/leaflet-draw.d.ts`** — manual ambient declarations for `leaflet-draw` (the package ships none).

## Styling

- Global stylesheet: `app/assets/css/index.css` → imports Element Plus dark CSS, then `app/assets/css/css-vars.css`.
- `css-vars.css` overrides Element Plus CSS variables at runtime (e.g. `--el-border-radius-round`, `--el-table-border-color` for dark mode). This is the recommended approach over SCSS overrides — see `.claude/skills/element-plus/references/theming.md`.
- Per-page styles use `<style scoped>`. Cross-component overrides need `:deep()` — bare child selectors do nothing under `scoped`. There have been real bugs from forgetting this in mobile media queries.

## `.claude/` skills

`.claude/` is gitignored. The directory contains project-tuned skills (in addition to the shared `vue` and `nuxt` skills tracked in `skills-lock.json`):

- **`element-plus`** — local, refined for this project. Covers Nuxt+SSR gotchas (especially the auto-import distinction above), theming, the date-picker `value-format` gotcha, full table API. Invoke when touching any `el-*` component.

When a skill applies, invoke it via the Skill tool before writing code.

## Gotchas (from real bugs in this repo)

- `el-date-picker` returns `Date` objects to `v-model` by default. Set `value-format="YYYY-MM-DD"` (or whatever the API expects) so the model holds a string. Type the ref as `[string, string] | null` for `daterange`.
- Wrap SSR-unsafe components (`el-date-picker`, anything that touches `window`, `LeafletMap`) in `<ClientOnly>` with a `#fallback` to avoid hydration mismatches and layout shift.
- `<style scoped>` + child component class = needs `:deep()`. Without it the rule silently does nothing.
- `form.resetFields()` no-ops unless every `el-form-item` has a `prop` matching a key in the form's `:model`.
- `el-table` needs `row-key` for tree data, expandable rows, and selection that survives re-renders.
