---
name: element-plus
description: >
  Use Element Plus components to build Vue 3 user interfaces. Element Plus is a Vue 3 component library
  with 80+ components including forms, tables, dialogs, navigation, and feedback elements.
  Use this skill whenever the user mentions Element Plus, el-button, el-table, el-form, el-dialog,
  el-select, el-input, or any other Element Plus component (prefixed with el-). Also use when the user
  wants to build a Vue 3 UI with pre-built components, admin dashboards, data tables, form layouts,
  or mentions migrating from Element UI to Element Plus. Make sure to use this skill for any Vue 3
  component library questions, even if the user doesn't explicitly name Element Plus.
---

# Element Plus Components

A comprehensive guide for using Element Plus (v2.x) components in Vue 3 projects.

## Quick Setup

### Installation

```bash
npm install element-plus
```

### Full Import (simplest)

```ts
// main.ts
import { createApp } from 'vue'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import App from './App.vue'

const app = createApp(App)
app.use(ElementPlus)
app.mount('#app')
```

### On-Demand Import (recommended for production)

Install auto-import plugins:
```bash
npm install -D unplugin-vue-components unplugin-auto-import
```

Configure in `vite.config.ts`:
```ts
import { defineConfig } from 'vite'
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers'

export default defineConfig({
  plugins: [
    AutoImport({
      resolvers: [ElementPlusResolver()],
    }),
    Components({
      resolvers: [ElementPlusResolver()],
    }),
  ],
})
```

### Nuxt Setup

```bash
npm install -D @element-plus/nuxt
```

```ts
// nuxt.config.ts
export default defineNuxtConfig({
  modules: ['@element-plus/nuxt'],
})
```

### TypeScript Support

Add to `tsconfig.json`:
```json
{
  "compilerOptions": {
    "types": ["element-plus/global"]
  }
}
```

## Component Categories

Element Plus has 80+ components organized into 7 categories:

| Category | Count | Key Components |
|----------|-------|----------------|
| **Basic** | 12 | Button, Icon, Layout, Link, Text, Space |
| **Form** | 24 | Input, Select, Form, DatePicker, Upload, Checkbox, Radio |
| **Data** | 23 | Table, Pagination, Card, Tag, Avatar, Tree, Badge |
| **Navigation** | 9 | Menu, Tabs, Breadcrumb, Dropdown, Steps |
| **Feedback** | 10 | Dialog, Message, Alert, Loading, Notification |
| **Configuration** | 1 | Config Provider |
| **Others** | 2 | Divider, Watermark |

For detailed usage of each component category, read the corresponding reference file:

- **Basic components**: `references/basic.md`
- **Form components**: `references/form.md`
- **Data display**: `references/data.md`
- **Navigation**: `references/navigation.md`
- **Feedback**: `references/feedback.md`

## Common Patterns

### Form with Validation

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
      <el-button type="primary" @click="submitForm">Submit</el-button>
      <el-button @click="resetForm">Reset</el-button>
    </el-form-item>
  </el-form>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import type { FormInstance, FormRules } from 'element-plus'

const formRef = ref<FormInstance>()
const form = reactive({
  username: '',
  email: '',
})

const rules = reactive<FormRules>({
  username: [
    { required: true, message: 'Please input username', trigger: 'blur' },
    { min: 3, max: 20, message: 'Length should be 3 to 20', trigger: 'blur' },
  ],
  email: [
    { required: true, message: 'Please input email', trigger: 'blur' },
    { type: 'email', message: 'Please input valid email', trigger: 'blur' },
  ],
})

const submitForm = async () => {
  if (!formRef.value) return
  await formRef.value.validate((valid) => {
    if (valid) console.log('submit!', form)
  })
}

const resetForm = () => {
  formRef.value?.resetFields()
}
</script>
```

### Data Table with Pagination

```vue
<template>
  <el-table :data="tableData" style="width: 100%" v-loading="loading">
    <el-table-column prop="date" label="Date" width="180" />
    <el-table-column prop="name" label="Name" width="180" />
    <el-table-column prop="address" label="Address" />
    <el-table-column label="Actions" width="200">
      <template #default="{ row }">
        <el-button size="small" @click="handleEdit(row)">Edit</el-button>
        <el-button size="small" type="danger" @click="handleDelete(row)">Delete</el-button>
      </template>
    </el-table-column>
  </el-table>
  <el-pagination
    v-model:current-page="currentPage"
    v-model:page-size="pageSize"
    :page-sizes="[10, 20, 50]"
    :total="total"
    layout="total, sizes, prev, pager, next"
    @size-change="handleSizeChange"
    @current-change="handleCurrentChange"
  />
</template>

<script setup lang="ts">
import { ref } from 'vue'

const loading = ref(false)
const tableData = ref([])
const currentPage = ref(1)
const pageSize = ref(10)
const total = ref(100)

const handleEdit = (row: any) => console.log('edit', row)
const handleDelete = (row: any) => console.log('delete', row)
const handleSizeChange = (val: number) => console.log('size', val)
const handleCurrentChange = (val: number) => console.log('page', val)
</script>
```

### Dialog with Form

```vue
<template>
  <el-button @click="dialogVisible = true">Open Dialog</el-button>
  <el-dialog v-model="dialogVisible" title="Edit Item" width="500px">
    <el-form :model="form" label-width="80px">
      <el-form-item label="Name">
        <el-input v-model="form.name" />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="dialogVisible = false">Cancel</el-button>
      <el-button type="primary" @click="handleConfirm">Confirm</el-button>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'

const dialogVisible = ref(false)
const form = reactive({ name: '' })
const handleConfirm = () => {
  console.log('confirmed', form)
  dialogVisible.value = false
}
</script>
```

### Message Notifications

```ts
import { ElMessage, ElMessageBox, ElNotification } from 'element-plus'

// Simple message
ElMessage.success('Operation successful')
ElMessage.error('Operation failed')
ElMessage.warning('Warning message')
ElMessage.info('Info message')

// Confirmation dialog
ElMessageBox.confirm('Are you sure?', 'Warning', {
  confirmButtonText: 'Yes',
  cancelButtonText: 'No',
  type: 'warning',
}).then(() => {
  ElMessage.success('Deleted')
}).catch(() => {})

// Notification
ElNotification({
  title: 'Notification',
  message: 'This is a notification message',
  type: 'success',
  duration: 3000,
})
```

## Global Configuration

Set default size and z-index for all components:

```ts
// Full import
app.use(ElementPlus, { size: 'small', zIndex: 3000 })

// Or use Config Provider component
<template>
  <el-config-provider :size="'small'" :z-index="3000">
    <App />
  </el-config-provider>
</template>
```

## Sizing

All form components support `size` prop:
- `large` - 40px height
- `default` - 32px height
- `small` - 24px height

## Icon Usage

Element Plus icons are a separate package:

```bash
npm install @element-plus/icons-vue
```

```vue
<script setup lang="ts">
import { Edit, Delete, Search } from '@element-plus/icons-vue'
</script>

<template>
  <el-button :icon="Edit">Edit</el-button>
  <el-button :icon="Search" circle />
  <el-icon :size="20" color="#409EFF"><Delete /></el-icon>
</template>
```

## Responsive Layout with el-row and el-col

Always use Element Plus grid system (`el-row` / `el-col`) for responsive layouts instead of custom CSS media queries or flexbox. The 24-column grid handles breakpoints automatically.

### Breakpoint Props

Use responsive props on `el-col` to define column spans per breakpoint:

```vue
<!-- Full width on mobile, half on tablet, third on desktop -->
<el-col :xs="24" :sm="12" :md="8">Content</el-col>

<!-- Common pattern: sidebar + main content -->
<el-row :gutter="16">
  <el-col :xs="24" :md="8">Sidebar</el-col>
  <el-col :xs="24" :md="16">Main</el-col>
</el-row>
```

| Prop | Breakpoint | Max width |
|------|-----------|-----------|
| `:xs` | Extra small | < 768px |
| `:sm` | Small | ≥ 768px |
| `:md` | Medium | ≥ 992px |
| `:lg` | Large | ≥ 1200px |
| `:xl` | Extra large | ≥ 1920px |

### Responsive Page Pattern

```vue
<template>
  <div class="page-container">
    <!-- Toolbar -->
    <el-card shadow="never" class="filter-card">
      <el-row align="middle" :gutter="8">
        <el-col :xs="24" :sm="24" :md="10">
          <div class="filter-left">
            <el-select v-model="type" size="small" style="width: 120px">
              <el-option label="Option 1" value="1" />
            </el-select>
            <el-input v-model="query" placeholder="Search" size="small" />
          </div>
        </el-col>
        <el-col :xs="24" :sm="24" :md="10">
          <div class="filter-center">
            <el-date-picker v-model="range" type="daterange" size="small" />
          </div>
        </el-col>
        <el-col :xs="24" :sm="24" :md="4">
          <div class="filter-right">
            <el-button type="primary" size="small" :icon="Search">Buscar</el-button>
          </div>
        </el-col>
      </el-row>
    </el-card>

    <!-- Main content -->
    <div class="main-content">
      <el-row class="content-row" :gutter="0">
        <el-col :xs="24" :md="10" class="left-col">
          <el-card shadow="never" class="left-card">
            <!-- Table or list -->
          </el-card>
        </el-col>
        <el-col :xs="24" :md="14" class="right-col">
          <el-card shadow="never" class="right-card">
            <!-- Map or detail -->
          </el-card>
        </el-col>
      </el-row>
    </div>
  </div>
</template>

<style scoped>
.page-container {
  height: 100%;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.main-content {
  flex: 1;
  overflow: hidden;
  min-height: 0;
}

.content-row {
  height: 100%;
}

.left-col, .right-col {
  height: 100%;
  display: flex;
  flex-direction: column;
}

.left-card, .right-card {
  height: 100%;
  border-radius: 0;
  border: none;
}

/* Mobile: stack columns vertically */
@media (max-width: 767px) {
  .content-row {
    height: auto;
    flex-direction: column;
  }

  .left-col, .right-col {
    height: auto;
    min-height: 300px;
  }

  .left-card, .right-card {
    height: auto;
  }
}
</style>
```

### Key Rules

1. **Always wrap cols in a row** – `el-col` must be a direct child of `el-row`
2. **Use `:gutter`** on `el-row` for spacing between columns (adds horizontal padding to cols)
3. **Set `align="middle"`** on `el-row` to vertically center items
4. **Spans must add up to 24** per row (e.g., `:md="10"` + `:md="14"` = 24)
5. **On mobile, cols stack** – each `:xs="24"` takes full width
6. **For side-by-side on desktop, stack on mobile**: use `:xs="24" :md="12"` pattern
7. **Avoid custom media queries** for layout – let the grid handle breakpoints
8. **Use `flex-wrap: wrap`** on filter rows so items flow to next line on small screens

## Best Practices

1. **Use on-demand import** in production to reduce bundle size
2. **Always use `script setup`** syntax with Element Plus
3. **Use TypeScript types** from `element-plus` for form refs, rules, etc.
4. **Prefer `v-model`** for component state binding
5. **Use `ElMessage`** for quick feedback instead of custom toasts
6. **Use `ElMessageBox`** for confirmations instead of custom modals
7. **Set `label-width`** on forms for consistent alignment
8. **Use `el-space`** for consistent spacing between inline elements
9. **Use `el-card`** for content containers with shadow/border
10. **Use virtualized components** (`el-select-v2`, `el-table-v2`, `el-tree-v2`) for large datasets (1000+ items)
11. **Use `el-row`/`el-col` for all responsive layouts** instead of custom CSS grid or flexbox

## Common Gotchas

- Dialog visibility uses `v-model`, NOT `:visible.sync` (Vue 2 pattern)
- Form validation requires `ref` on `el-form` and `prop` on `el-form-item`
- Table columns use `prop` for data binding, not `v-model`
- Pagination uses `v-model:current-page` and `v-model:page-size` (Vue 3 syntax)
- Icons need separate package `@element-plus/icons-vue`
- CSS is auto-imported with on-demand setup, but must be manually imported with full import
