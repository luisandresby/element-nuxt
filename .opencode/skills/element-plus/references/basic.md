# Basic Components

Reference for Element Plus basic/layout components.

## Button

```vue
<el-button>Default</el-button>
<el-button type="primary">Primary</el-button>
<el-button type="success">Success</el-button>
<el-button type="info">Info</el-button>
<el-button type="warning">Warning</el-button>
<el-button type="danger">Danger</el-button>

<!-- Plain -->
<el-button type="primary" plain>Plain</el-button>

<!-- Round -->
<el-button type="primary" round>Round</el-button>

<!-- Circle -->
<el-button type="primary" :icon="Search" circle />

<!-- Disabled -->
<el-button disabled>Disabled</el-button>

<!-- Loading -->
<el-button type="primary" loading>Loading</el-button>

<!-- Sizes -->
<el-button size="large">Large</el-button>
<el-button>Default</el-button>
<el-button size="small">Small</el-button>

<!-- Button Group -->
<el-button-group>
  <el-button type="primary" :icon="ArrowLeft">Previous</el-button>
  <el-button type="primary">Next<el-icon class="el-icon--right"><ArrowRight /></el-icon></el-button>
</el-button-group>

<!-- Text Button -->
<el-button text>Text</el-button>
<el-button text type="primary">Primary Text</el-button>
```

## Layout (Grid System)

24-column grid system with `el-row` and `el-col`:

```vue
<!-- Basic grid -->
<el-row>
  <el-col :span="12">col-12</el-col>
  <el-col :span="12">col-12</el-col>
</el-row>

<!-- With gutter -->
<el-row :gutter="20">
  <el-col :span="6">6</el-col>
  <el-col :span="6">6</el-col>
  <el-col :span="6">6</el-col>
  <el-col :span="6">6</el-col>
</el-row>

<!-- Responsive -->
<el-row>
  <el-col :xs="24" :sm="12" :md="8" :lg="6" :xl="4">Responsive</el-col>
</el-row>

<!-- Offset -->
<el-row>
  <el-col :span="8">8</el-col>
  <el-col :span="8" :offset="8">8 offset 8</el-col>
</el-row>

<!-- Alignment -->
<el-row justify="center" align="middle">
  <el-col :span="4">center</el-col>
</el-row>
```

## Container

Layout containers for page structure:

```vue
<el-container>
  <el-header>Header</el-header>
  <el-container>
    <el-aside width="200px">Sidebar</el-aside>
    <el-container>
      <el-main>Main Content</el-main>
      <el-footer>Footer</el-footer>
    </el-container>
  </el-container>
</el-container>
```

## Space

Consistent spacing between elements:

```vue
<el-space wrap>
  <el-button>Button</el-button>
  <el-button>Button</el-button>
  <el-button>Button</el-button>
</el-space>

<!-- Custom size -->
<el-space size="large">...</el-space>
<el-space :size="20">...</el-space>

<!-- Vertical -->
<el-space direction="vertical">...</el-space>
```

## Link

```vue
<el-link href="https://example.com">Default</el-link>
<el-link type="primary">Primary</el-link>
<el-link type="success">Success</el-link>
<el-link disabled>Disabled</el-link>
<el-link :underline="false">No underline</el-link>
<el-link :icon="Link">With icon</el-link>
```

## Icon

Requires `@element-plus/icons-vue` package:

```vue
<script setup lang="ts">
import { Edit, Share, Delete, Search } from '@element-plus/icons-vue'
</script>

<template>
  <el-icon :size="20" color="#409EFF"><Edit /></el-icon>
  <el-icon><Share /></el-icon>
  <el-button :icon="Search">Search</el-button>
</template>
```

## Text

```vue
<el-text>Default text</el-text>
<el-text type="primary">Primary text</el-text>
<el-text type="success">Success text</el-text>
<el-text type="info">Info text</el-text>
<el-text type="warning">Warning text</el-text>
<el-text type="danger">Danger text</el-text>

<!-- Modifiers -->
<el-text truncated>Long text that will be truncated with ellipsis</el-text>
<el-text tag="p">Paragraph text</el-text>
<el-text size="large">Large text</el-text>
<el-text size="small">Small text</el-text>
<el-text deleted>Deleted text</el-text>
<el-text disabled>Disabled text</el-text>
```

## Scrollbar

```vue
<el-scrollbar height="400px">
  <p v-for="item in 20" :key="item">Item {{ item }}</p>
</el-scrollbar>
```

## Splitter

```vue
<el-splitter>
  <el-splitter-panel :size="30">Left panel</el-splitter-panel>
  <el-splitter-panel>Right panel</el-splitter-panel>
</el-splitter>

<!-- Vertical -->
<el-splitter layout="vertical">
  <el-splitter-panel :size="40">Top</el-splitter-panel>
  <el-splitter-panel>Bottom</el-splitter-panel>
</el-splitter>
```
