# AGENTS.md

Compact guidance for OpenCode sessions in this repository.

## Commands

```bash
npm run dev           # Nuxt dev server (http://localhost:3000)
npm run dev:rm        # rm -rf .nuxt && nuxt dev — use when auto-imports or module config drift
npm run build         # Production build + implicit TypeScript check (no separate tsc script)
npm run preview       # Serve built app
npm run generate      # Static site generation
```

No test, lint, or format scripts are configured. Type errors surface only during `npm run build`.

## Architecture

- **Nuxt 4** with the `app/` source-directory convention. Root `tsconfig.json` references generated `.nuxt/tsconfig.*.json` files — do not edit those.
- **Element Plus 2.13** via `@element-plus/nuxt`. Components are auto-imported, but imperative APIs (`ElMessage`, `ElMessageBox`, `ElNotification`, `ElLoading`) are **not** — always import them explicitly from `element-plus`.
- **Forced dark mode**: `nuxt.config.ts` sets `htmlAttrs.class: "dark"`. `useDark()` in layouts toggles it. Dark CSS vars are loaded globally via `app/assets/css/index.css`.
- **`@vueuse/nuxt`** auto-imports `useDark`, `useToggle`, etc.
- **`@nuxt/icon`** for non-Element icons (e.g. `<Icon name="logos:nuxt-icon" />`).

## Layouts

Two layouts in `app/layouts/`:

- `main.vue` — sidebar + header + content. Default for ordinary pages.
- `identifications.vue` — sidebar + main content only (no header). For full-bleed workspace pages.

Pages opt in via `definePageMeta({ layout: "identifications" })`. Without that, `main` is implied.

## Full-bleed page pattern

Dense workspace pages (`advanced-search/`, `identificaciones/`, `maps/`) share a rigid flex structure:

1. Root: `height: 100%; display: flex; flex-direction: column; overflow: hidden`.
2. Top filter bar: `<el-card>` with `border-radius: 0` and `:body-style="{ padding: 0 }"`.
3. Main split: `<el-row class="content-row">` where the row has `height: 100%; flex-wrap: nowrap`, and each `<el-col>` is a `flex` column owning a full-height `<el-card>`. The card needs `:body-style="{ padding: 0, height: '100%', display: 'flex', flexDirection: 'column' }"`.
4. **`min-height: 0`** on the main wrapper is required — without it, tall children overflow the row and break the split.
5. Bottom timeline bar: another `<el-card>` with `border-radius: 0` and `flex-shrink: 0`.

These pages collapse to one column on `max-width: 767px`. Reuse existing pages as templates.

## Components

- **`app/components/LeafletMap.vue`** — wraps Leaflet with `leaflet-draw`. Loads Leaflet via dynamic `import()` inside `onMounted` so it never runs during SSR. Exposes `zoomIn`/`zoomOut` via `defineExpose`. The `await new Promise(r => setTimeout(r, 50))` before `L.map(...)` is load-bearing — removing it causes blank/oversized tiles on first paint.
- **`app/components/BaseDatatable.vue`** — typed wrapper around `el-table` with normalized column config and re-emitted `sort-change` / `filter-change` / `selection-change`. Prefer over bare `<el-table>` when you need sort/filter/selection plumbing.
- **`app/types/leaflet-draw.d.ts`** — manual ambient declarations for `leaflet-draw` (the package ships none).

## Styling

- Global stylesheet: `app/assets/css/index.css` → imports Element Plus dark CSS, then `app/assets/css/css-vars.css`.
- `css-vars.css` overrides Element Plus CSS variables at runtime (e.g. `--el-border-radius-round`, `--el-table-border-color` for dark mode). This is the recommended approach over SCSS overrides.
- Per-page styles use `<style scoped>`. Cross-component overrides need `:deep()` — bare child selectors do nothing under `scoped`. There have been real bugs from forgetting this in mobile media queries.

## Verified gotchas

- `el-date-picker` returns `Date` objects to `v-model` by default. Set `value-format="YYYY-MM-DD"` (or whatever the API expects) so the model holds a string. Type the ref as `[string, string] | null` for `daterange`.
- Wrap SSR-unsafe components (`el-date-picker`, anything touching `window`, `LeafletMap`) in `<ClientOnly>` with a `#fallback` to avoid hydration mismatches and layout shift.
- `<style scoped>` + child component class = needs `:deep()`. Without it the rule silently does nothing.
- `form.resetFields()` no-ops unless every `el-form-item` has a `prop` matching a key in the form's `:model`.
- `el-table` needs `row-key` for tree data, expandable rows, and selection that survives re-renders.

## Project-specific skills

`.claude/` and `.agents/` are gitignored and contain project-tuned skills:

- **`element-plus`** — local skill refined for this project. Covers Nuxt+SSR gotchas, theming, date-picker `value-format`, full table API.
- **`vue`** and **`nuxt`** — shared skills tracked in `skills-lock.json`.

When a skill applies, invoke it via the Skill tool before writing code.
