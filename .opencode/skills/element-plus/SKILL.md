---
name: element-plus
description: >
  Build Vue 3 UIs with Element Plus (v2.x) — the component library whose tags are prefixed `el-`
  (el-button, el-table, el-form, el-dialog, el-select, el-date-picker, etc.). Use whenever the
  user names Element Plus, names an `el-*` component, asks how to wire one up in Vue 3 / Nuxt 3,
  asks about Element Plus theming / dark mode / locale / SSR gotchas, or is migrating from
  Element UI (Vue 2) to Element Plus. Also use for admin dashboards, data tables, form layouts,
  or filter toolbars when Element Plus is already installed in the project.
  Do NOT use for other Vue 3 component libraries (Vuetify, PrimeVue, Naive UI, Quasar, Ant Design Vue,
  Headless UI, shadcn-vue) — those have their own conventions. If the user's project doesn't use
  Element Plus and they haven't asked for it specifically, don't push them toward it.
---

# Element Plus

Element Plus is a Vue 3 component library with ~80 components covering forms, tables, dialogs, navigation, and feedback. This skill covers the patterns that come up day-to-day; deep API details live in the references below — open one when you need it.

## When this skill is most useful

- Building a page that combines a few Element Plus components (filter toolbar + table + dialog form, etc.).
- Resolving Element-specific gotchas: SSR hydration, theme/dark mode, locale, validation, table layout quirks.
- Wiring Element Plus into a fresh Vite or Nuxt project (see `references/setup.md`).

If the project already has `@element-plus/nuxt` in `nuxt.config.ts` or the auto-import resolver in `vite.config.ts`, setup is done — go straight to patterns.

## Reference files (open as needed)

| File | When to open |
|------|--------------|
| `references/setup.md` | Installing Element Plus, configuring auto-import, TypeScript globals, icons. |
| `references/nuxt.md` | Nuxt 3 specifics: SSR pitfalls, ClientOnly, dark mode, locale, hydration. **Open this for any Nuxt project — most questions live here.** |
| `references/theming.md` | CSS variables, SCSS overrides, dark mode CSS, Config Provider. |
| `references/layout.md` | Responsive grid (`el-row` / `el-col`), full-height split views. |
| `references/basic.md` | Button, Icon, Layout, Link, Text, Space. |
| `references/form.md` | Input, Select, DatePicker (incl. `value-format` gotcha), validation (sync, async, cross-field), form instance methods. |
| `references/data.md` | Table (basic + advanced: sort, filter, expand, tree, fixed, slots), Pagination, Card, Tag, Tree, Skeleton, Image. |
| `references/feedback.md` | Dialog, Drawer, Message, MessageBox, Notification, Loading, Popconfirm, Tooltip. |
| `references/navigation.md` | Menu, Tabs, Breadcrumb, Dropdown, Steps. |

## Core patterns

### Form with validation

```vue
<template>
  <el-form :model="form" :rules="rules" ref="formRef" label-width="120px">
    <el-form-item label="Username" prop="username">
      <el-input v-model="form.username" />
    </el-form-item>
    <el-form-item label="Email" prop="email">
      <el-input v-model="form.email" />
    </el-form-item>
    <el-form-item>
      <el-button type="primary" @click="submit">Submit</el-button>
      <el-button @click="formRef?.resetFields()">Reset</el-button>
    </el-form-item>
  </el-form>
</template>

<script setup lang="ts">
import type { FormInstance, FormRules } from 'element-plus'

const formRef = ref<FormInstance>()
const form = reactive({ username: '', email: '' })

const rules = reactive<FormRules>({
  username: [
    { required: true, message: 'Required', trigger: 'blur' },
    { min: 3, max: 20, message: '3-20 characters', trigger: 'blur' },
  ],
  email: [
    { required: true, message: 'Required', trigger: 'blur' },
    { type: 'email', message: 'Invalid email', trigger: 'blur' },
  ],
})

const submit = async () => {
  if (await formRef.value?.validate().catch(() => false)) {
    // form is valid
  }
}
</script>
```

Validation only works when (a) `el-form` has `ref` and `:model`, (b) every `el-form-item` has `prop` matching a key in the model. Without those, `resetFields()` silently no-ops and rules don't fire. For async / cross-field / dynamic patterns, see `references/form.md`.

### Data table + pagination

```vue
<template>
  <el-table :data="rows" v-loading="loading" stripe>
    <el-table-column prop="date" label="Date" width="180" sortable />
    <el-table-column prop="name" label="Name" width="180" />
    <el-table-column prop="address" label="Address" />
    <el-table-column label="Actions" width="200" fixed="right">
      <template #default="{ row }">
        <el-button size="small" @click="edit(row)">Edit</el-button>
        <el-button size="small" type="danger" @click="del(row)">Delete</el-button>
      </template>
    </el-table-column>
  </el-table>

  <el-pagination
    v-model:current-page="page"
    v-model:page-size="size"
    :page-sizes="[10, 20, 50]"
    :total="total"
    layout="total, sizes, prev, pager, next"
  />
</template>
```

For server-side sort/filter, expandable rows, tree data, fixed columns, or virtualization (`el-table-v2`), see `references/data.md`.

### Dialog with form

```vue
<template>
  <el-button @click="open = true">Edit</el-button>
  <el-dialog v-model="open" title="Edit item" width="500px">
    <el-form :model="form" label-width="80px">
      <el-form-item label="Name"><el-input v-model="form.name" /></el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="open = false">Cancel</el-button>
      <el-button type="primary" @click="confirm">Confirm</el-button>
    </template>
  </el-dialog>
</template>
```

Dialog visibility uses `v-model`, **not** the Vue 2 `:visible.sync` pattern.

### Programmatic feedback

```ts
import { ElMessage, ElMessageBox, ElNotification } from 'element-plus'

ElMessage.success('Saved')
ElMessage.error('Failed to save')

await ElMessageBox.confirm('Delete this item?', 'Warning', {
  confirmButtonText: 'Delete',
  cancelButtonText: 'Cancel',
  type: 'warning',
})
// rejects on cancel — wrap in try/catch if you need to handle it

ElNotification({ title: 'Done', message: 'Job finished', type: 'success' })
```

These are JS imports, not template tags — auto-import resolvers (Vite plugin, `@element-plus/nuxt`) do **not** pick them up. You must `import { ElMessage } from 'element-plus'` explicitly. This is the #1 Element Plus + Nuxt confusion (see `references/nuxt.md`).

## Top gotchas

- **Programmatic services (`ElMessage`, `ElMessageBox`, `ElNotification`, `ElLoading`) need explicit imports** even with auto-import set up — they're called from script, not parsed from templates.
- **`el-date-picker` returns a `Date` object by default.** Set `value-format="YYYY-MM-DD"` (or whatever your API expects) so `v-model` holds a string. See `references/form.md`.
- **`v-model` on dialogs/drawers**, not `:visible.sync` (Vue 2 pattern).
- **`row-key` is required** on `el-table` for tree data, expandable rows, and selection that survives re-renders.
- **Hydration mismatches under SSR** — date pickers and `v-loading` initialized to `true` are common offenders. Wrap in `<ClientOnly>` or only flip loading on the client. See `references/nuxt.md`.
- **Body-mounted components** (Dialog, Drawer, Message, Notification, Popover, Tooltip) escape scoped styles — use `popper-class` / `custom-class` props or global CSS.
- **`form.resetFields()` silently does nothing** unless every `el-form-item` has a `prop` matching the model.
- **CSS variables drive most theming** (`--el-color-primary` etc.). Reach for SCSS overrides only when you need recomputed color ramps. See `references/theming.md`.

## Element Plus-specific best practices

1. **Use `ElMessage` / `ElMessageBox`** for transient feedback and confirmations — don't roll custom toasts/modals.
2. **Use Element Plus's grid (`el-row` / `el-col`) for app layout**, not hand-rolled media queries — the breakpoints are consistent with the rest of the design system. See `references/layout.md`.
3. **Type form refs as `FormInstance`** and rules as `FormRules` (both exported from `element-plus`) — you'll get autocomplete on `validate`, `resetFields`, etc.
4. **Set `prop` on every `el-form-item`** — without it you lose validation and `resetFields`.
5. **Switch to `el-select-v2` / `el-table-v2` / `el-tree-v2`** when datasets cross ~1000 items; the standard versions render every item to the DOM.
6. **Wrap the app in `el-config-provider`** to set defaults (locale, size, z-index) once instead of per-component.
7. **Prefer the directive (`v-loading`) for element-bound spinners**, the service (`ElLoading.service`) for full-page overlays.
