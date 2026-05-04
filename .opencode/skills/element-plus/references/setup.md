# Element Plus — Setup

How to install and wire up Element Plus across the common build setups. **If the project already has `@element-plus/nuxt` in `nuxt.config.ts` or auto-import configured in `vite.config.ts`, skip this file — setup is done.**

## Plain Vite + Vue 3

### Full import (simplest, larger bundle)

```ts
// main.ts
import { createApp } from 'vue'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import App from './App.vue'

createApp(App).use(ElementPlus).mount('#app')
```

### On-demand auto-import (recommended for production)

```bash
npm install element-plus
npm install -D unplugin-vue-components unplugin-auto-import
```

```ts
// vite.config.ts
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers'

export default defineConfig({
  plugins: [
    AutoImport({ resolvers: [ElementPlusResolver()] }),
    Components({ resolvers: [ElementPlusResolver()] }),
  ],
})
```

With this setup, components (`<el-button>`, etc.) and their CSS are auto-imported per-usage. **However, the programmatic services — `ElMessage`, `ElMessageBox`, `ElNotification`, `ElLoading` — still need explicit imports**, because the resolver only sees template tags. See `nuxt.md` for the same caveat in Nuxt.

## Nuxt 3

```bash
npm install -D @element-plus/nuxt
```

```ts
// nuxt.config.ts
export default defineNuxtConfig({
  modules: ['@element-plus/nuxt'],
  elementPlus: {
    // Optional config:
    // importStyle: 'css',          // 'css' | 'scss'
    // themes: ['dark'],            // include dark theme CSS
    // namespace: 'el',
  },
})
```

The module handles component auto-import, CSS, and icons. See `nuxt.md` for SSR-specific gotchas (programmatic services, hydration, dark mode, locale).

## TypeScript

Add Element Plus globals so TS recognizes auto-imported components:

```json
// tsconfig.json
{
  "compilerOptions": {
    "types": ["element-plus/global"]
  }
}
```

Nuxt projects don't need this — `@element-plus/nuxt` registers types automatically.

## Icons

Icons live in a separate package and are not auto-imported by default:

```bash
npm install @element-plus/icons-vue
```

```vue
<script setup lang="ts">
import { Edit, Search } from '@element-plus/icons-vue'
</script>

<template>
  <el-button :icon="Edit">Edit</el-button>
  <el-icon :size="20" color="#409EFF"><Search /></el-icon>
</template>
```

To auto-import icons (Vite or Nuxt), add the icons resolver:

```ts
import IconsResolver from 'unplugin-icons/resolver'  // or use ElementPlusResolver({ importStyle: 'sass' })

Components({
  resolvers: [
    ElementPlusResolver(),
    IconsResolver({ prefix: 'i', enabledCollections: ['ep'] }),  // <i-ep-edit />
  ],
})
```
