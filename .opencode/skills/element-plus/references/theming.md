# Element Plus — Theming

Element Plus 2.x is themed primarily through **CSS variables**. The whole library reads from a small set of root-level vars (`--el-color-primary`, `--el-border-radius-base`, etc.), so most customization happens at runtime in CSS — no SCSS rebuild needed.

Use SCSS overrides only when you need to change values that drive *generated* tokens at build time (color ramps, palette shades like `--el-color-primary-light-3`).

## Runtime theming with CSS variables (recommended for most cases)

Override variables on `:root` (or a scoped container) and Element Plus picks them up everywhere:

```css
:root {
  --el-color-primary: #ff6b35;
  --el-color-success: #16a34a;
  --el-color-warning: #f59e0b;
  --el-color-danger:  #dc2626;
  --el-border-radius-base: 8px;
  --el-font-family: 'Inter', system-ui, sans-serif;
}
```

This works without rebuilding because Element Plus's compiled CSS references these variables directly. The downside: only the exact variables shown in the docs are overridable — derived shades (`--el-color-primary-light-3`, `-light-5`, `-dark-2`, etc.) are computed at build time, so re-coloring them needs SCSS (next section).

### Scoped theming

Apply a different theme to a subtree by setting variables on a wrapper:

```vue
<template>
  <div class="brand-orange">
    <el-button type="primary">Orange brand</el-button>
  </div>
</template>

<style>
.brand-orange {
  --el-color-primary: #ff6b35;
  --el-color-primary-light-3: #ff8d62;
  --el-color-primary-dark-2: #cc4f1f;
}
</style>
```

## Build-time theming with SCSS

When you need the full color ramp (every `light-N` / `dark-N` shade) recomputed from your brand color, override Element Plus's SCSS variables and re-import its theme.

### 1. Tell Element Plus you'll provide SCSS

Vite (`unplugin-vue-components`):

```ts
Components({
  resolvers: [ElementPlusResolver({ importStyle: 'sass' })],
})
```

Nuxt:

```ts
elementPlus: { importStyle: 'scss' }
```

### 2. Create your overrides file

```scss
// assets/styles/element/index.scss
@forward 'element-plus/theme-chalk/src/common/var.scss' with (
  $colors: (
    'primary':  ('base': #ff6b35),
    'success':  ('base': #16a34a),
    'warning':  ('base': #f59e0b),
    'danger':   ('base': #dc2626),
  ),
  $border-radius: (
    'base': 8px,
  ),
);

// Re-import the index *after* the overrides
@use 'element-plus/theme-chalk/src/index.scss' as *;
```

### 3. Wire it up

Vite — global SCSS prelude:

```ts
// vite.config.ts
css: {
  preprocessorOptions: {
    scss: {
      additionalData: `@use "@/assets/styles/element/index.scss" as *;`,
    },
  },
}
```

Nuxt — add to `css` array:

```ts
// nuxt.config.ts
css: ['~/assets/styles/element/index.scss']
```

The key bit is `@use ... with (...)` — that's the SCSS module syntax for overriding variables before the consuming file uses them. The older `@import` approach with prepended overrides also works but is deprecated.

## Dark mode

Element Plus ships a separate dark-theme stylesheet that scopes overrides under `html.dark`. Combine it with whatever class-toggle mechanism the project uses (Nuxt → `@nuxtjs/color-mode`, see `nuxt.md`).

```ts
// nuxt.config.ts
css: ['element-plus/theme-chalk/dark/css-vars.css']
```

For custom dark variables, target the same selector:

```css
html.dark {
  --el-bg-color: #0b0b0b;
  --el-bg-color-page: #050505;
}
```

## Config Provider — runtime defaults

`el-config-provider` sets defaults that aren't expressible as CSS vars: component size, z-index base, locale, namespace. Wrap once at the root.

```vue
<template>
  <el-config-provider :size="'small'" :z-index="3000" :locale="es">
    <NuxtPage />
  </el-config-provider>
</template>

<script setup lang="ts">
import es from 'element-plus/dist/locale/es.mjs'
</script>
```

Equivalent for full-import setups:

```ts
app.use(ElementPlus, { size: 'small', zIndex: 3000, locale: es })
```

## Component sizing

All form-style components accept `size`:

| Size | Height |
|------|--------|
| `large` | 40px |
| `default` | 32px |
| `small` | 24px |

Set the default for the whole app via `el-config-provider`, override per-instance with the `size` prop when needed.

## Variable cheat sheet

Most-overridden roots:

| Variable | Purpose |
|----------|---------|
| `--el-color-primary` | Primary brand color |
| `--el-color-success` / `-warning` / `-danger` / `-info` | Status colors |
| `--el-border-radius-base` | Default border radius |
| `--el-font-family` | App font |
| `--el-bg-color` / `--el-bg-color-page` | Background layers |
| `--el-text-color-primary` / `-regular` / `-secondary` | Text hierarchy |
| `--el-border-color` / `--el-border-color-light` | Borders/dividers |
| `--el-box-shadow` / `--el-box-shadow-light` | Elevation |

Full list: `node_modules/element-plus/theme-chalk/src/common/var.scss`.
