# Element Plus + Nuxt 3

This file covers the gotchas that only show up when running Element Plus under Nuxt's SSR/hybrid rendering. If you're on plain Vite, most of this doesn't apply — go to `setup.md` instead.

## The big one: programmatic services need explicit imports

`@element-plus/nuxt` auto-imports **components** (anything you write as a tag in a template). It does **not** auto-import the JS services because those are called from script, not parsed from templates:

```ts
// Required even with @element-plus/nuxt installed:
import { ElMessage, ElMessageBox, ElNotification, ElLoading } from 'element-plus'

ElMessage.success('Saved')
```

If you forget the import you'll get a runtime `ElMessage is not defined`. This is by far the most common Element Plus + Nuxt confusion.

(Optional: you can add an auto-import config for these in `nuxt.config.ts` under `imports.imports`, but most teams just keep the explicit import — it's clearer where the side effect comes from.)

## SSR-unsafe components → wrap in `<ClientOnly>`

A handful of components touch `window` / `document` during render and will either crash SSR or produce hydration mismatches:

```vue
<template>
  <ClientOnly>
    <el-date-picker v-model="date" type="daterange" />
    <template #fallback>
      <div class="placeholder" />
    </template>
  </ClientOnly>
</template>
```

Common offenders: `el-date-picker` (some configurations), `el-color-picker`, anything that reads `window.matchMedia` or measures DOM during setup. If you see hydration warnings or "Cannot read properties of undefined (reading 'document')" during SSR, `<ClientOnly>` is usually the fix.

The `#fallback` slot avoids layout shift while the client mounts.

## Dark mode

### 1. Load the dark theme CSS

In `nuxt.config.ts`:

```ts
export default defineNuxtConfig({
  modules: ['@element-plus/nuxt', '@nuxtjs/color-mode'],
  css: ['element-plus/theme-chalk/dark/css-vars.css'],
  colorMode: {
    classSuffix: '',  // produces 'dark' instead of 'dark-mode'
  },
})
```

### 2. Toggle the `dark` class on `<html>`

`@nuxtjs/color-mode` already does this when `classSuffix: ''`. Element Plus's dark CSS variables are scoped under `html.dark { ... }`, so flipping the class flips the theme on every component instantly.

### 3. Toggle from a component

```vue
<script setup lang="ts">
const colorMode = useColorMode()
</script>

<template>
  <el-switch
    :model-value="colorMode.value === 'dark'"
    @update:model-value="(v) => colorMode.preference = v ? 'dark' : 'light'"
  />
</template>
```

## Locale (i18n)

For Spanish dates, pagination text, validation messages, etc., wrap your app in `el-config-provider` with the locale. The cleanest place is `app.vue`:

```vue
<script setup lang="ts">
import es from 'element-plus/dist/locale/es.mjs'
</script>

<template>
  <el-config-provider :locale="es">
    <NuxtPage />
  </el-config-provider>
</template>
```

Available locales live under `element-plus/dist/locale/*.mjs`. Use `.mjs`, not `.js`, to keep tree-shaking friendly.

For dynamic locale switching, bind `:locale` to a ref/computed and swap modules with a dynamic import.

## Hydration mismatches with `v-loading`

`v-loading` mutates the DOM after mount to inject the spinner overlay. If the server renders `loading=true` but the client starts at `false`, you'll see a hydration warning. Two fixes, in order of preference:

1. Default `loading` to `false` and only flip it inside `onMounted` / after a fetch resolves on the client.
2. Wrap the loaded region in `<ClientOnly>` if the loading state must be active immediately.

For data fetching, prefer `useAsyncData` / `useFetch` with `pending` — Nuxt handles the SSR/CSR transition cleanly, and you bind `v-loading="pending"` directly.

## Body-mounted components and Teleport

`ElDialog`, `ElDrawer`, `ElMessage`, `ElNotification`, `ElPopover`, `ElTooltip` all teleport to `document.body`. Side effects:

- They escape any scoped styles on the parent. Use global CSS, `:deep()`, or the component's own `popper-class` / `custom-class` props.
- They stack above everything via z-index. If two libraries fight for the top, set `zIndex` via `el-config-provider`.
- In tests, query the document, not the component wrapper.

## Module config worth knowing

```ts
// nuxt.config.ts
elementPlus: {
  importStyle: 'css',         // 'css' (default) | 'scss' for theme overrides
  themes: ['dark'],           // pre-injects dark CSS without listing it in `css`
  namespace: 'el',            // change CSS prefix (rarely useful)
  defaultLocale: 'es',        // saves a manual ConfigProvider wrap
}
```

Use `importStyle: 'scss'` only if you need to override SCSS variables at build time — see `theming.md`.
