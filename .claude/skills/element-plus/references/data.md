# Data Display Components

Reference for Element Plus data display components.

## Table

```vue
<template>
  <el-table :data="tableData" style="width: 100%" stripe border>
    <el-table-column type="selection" width="55" />
    <el-table-column prop="date" label="Date" sortable width="180" />
    <el-table-column prop="name" label="Name" width="180" />
    <el-table-column prop="address" label="Address" />
    <el-table-column prop="status" label="Status" width="120">
      <template #default="{ row }">
        <el-tag :type="row.status === 'active' ? 'success' : 'danger'">
          {{ row.status }}
        </el-tag>
      </template>
    </el-table-column>
    <el-table-column label="Actions" width="200" fixed="right">
      <template #default="{ row }">
        <el-button size="small" @click="edit(row)">Edit</el-button>
        <el-button size="small" type="danger" @click="del(row)">Delete</el-button>
      </template>
    </el-table-column>
  </el-table>
</template>

<script setup lang="ts">
const tableData = ref([
  { date: '2024-01-01', name: 'John', address: '123 Main St', status: 'active' },
])

// Row selection
const handleSelectionChange = (selection: any[]) => console.log(selection)

// Sorting
const sortChange = ({ column, prop, order }: any) => console.log(column, prop, order)
</script>
```

### Table with Summary

```vue
<el-table :data="tableData" show-summary>
  <el-table-column prop="id" label="ID" />
  <el-table-column prop="name" label="Name" />
  <el-table-column prop="amount" label="Amount" />
</el-table>
```

### Virtualized Table (large datasets)

Use `el-table-v2` once your dataset crosses ~1000 rows. The standard `el-table` renders every row to the DOM and slows down well before that.

```vue
<el-auto-resizer>
  <template #default="{ height, width }">
    <el-table-v2
      :columns="columns"
      :data="data"
      :width="width"
      :height="height"
      :row-height="50"
    />
  </template>
</el-auto-resizer>
```

`el-table-v2` has a different API than `el-table` (columns are an array, slots are renderers). Don't try to port slot templates 1:1 — read the official v2 docs.

### Sorting (server-side vs client-side)

Local sort — set `sortable` on the column:

```vue
<el-table-column prop="date" label="Date" sortable />
<el-table-column prop="amount" label="Amount" sortable :sort-method="(a, b) => a.amount - b.amount" />
```

Server-side sort — set `sortable="custom"` and listen for `sort-change`:

```vue
<el-table :data="rows" @sort-change="onSortChange">
  <el-table-column prop="date" label="Date" sortable="custom" />
</el-table>

<script setup lang="ts">
const onSortChange = ({ prop, order }: { prop: string; order: 'ascending' | 'descending' | null }) => {
  // Re-fetch with new sort. order is null when the user clears sorting.
  fetchRows({ sortBy: prop, sortDir: order === 'descending' ? 'desc' : 'asc' })
}
</script>
```

### Filtering (column header dropdown)

```vue
<el-table-column
  prop="status"
  label="Status"
  :filters="[
    { text: 'Active', value: 'active' },
    { text: 'Disabled', value: 'disabled' },
  ]"
  :filter-method="(value, row) => row.status === value"
/>
```

For server-side filtering use `column-key` + `filter-change` event and re-fetch.

### Custom cell rendering with slots

```vue
<el-table-column prop="status" label="Status">
  <template #default="{ row }">
    <el-tag :type="row.status === 'active' ? 'success' : 'info'">
      {{ row.status }}
    </el-tag>
  </template>
</el-table-column>

<!-- Custom header -->
<el-table-column>
  <template #header>
    <el-input v-model="search" size="small" placeholder="Filter" />
  </template>
  <template #default="{ row }">{{ row.name }}</template>
</el-table-column>
```

### Expandable rows

```vue
<el-table :data="rows">
  <el-table-column type="expand">
    <template #default="{ row }">
      <div class="expand-detail">
        <p>{{ row.description }}</p>
      </div>
    </template>
  </el-table-column>
  <el-table-column prop="name" label="Name" />
</el-table>
```

### Tree data (hierarchical rows)

```vue
<el-table
  :data="treeRows"
  row-key="id"
  :tree-props="{ children: 'children', hasChildren: 'hasChildren' }"
  default-expand-all
>
  <el-table-column prop="name" label="Name" />
  <el-table-column prop="size" label="Size" />
</el-table>
```

`row-key` is **required** for tree data, expandable rows, and selection persistence across pagination — without it, Element Plus can't tell rows apart between renders.

### Fixed columns

```vue
<el-table :data="rows" style="width: 100%">
  <el-table-column type="selection" width="55" fixed="left" />
  <el-table-column prop="name" label="Name" width="180" fixed="left" />
  <!-- many columns in between … -->
  <el-table-column label="Actions" width="200" fixed="right">
    <template #default="{ row }">
      <el-button size="small" @click="edit(row)">Edit</el-button>
    </template>
  </el-table-column>
</el-table>
```

The table needs a defined width (or to overflow its container) for `fixed` to make sense — otherwise there's nothing to scroll horizontally over.

### Table instance methods

Get the ref and call methods directly:

```vue
<el-table ref="tableRef" :data="rows" row-key="id" />

<script setup lang="ts">
import type { TableInstance } from 'element-plus'
const tableRef = ref<TableInstance>()

// Common operations:
tableRef.value?.toggleRowSelection(row, true)   // programmatic select
tableRef.value?.clearSelection()
tableRef.value?.toggleAllSelection()
tableRef.value?.toggleRowExpansion(row)
tableRef.value?.setCurrentRow(row)              // single-row highlight mode
tableRef.value?.clearSort()
tableRef.value?.clearFilter()
tableRef.value?.doLayout()                      // force reflow after parent resize
</script>
```

`doLayout()` is the fix for the classic "table columns misaligned after the parent appears" bug (e.g. table inside a `v-if` block, dialog, or tab that wasn't visible at mount).

## Pagination

```vue
<el-pagination
  v-model:current-page="currentPage"
  v-model:page-size="pageSize"
  :page-sizes="[10, 20, 50, 100]"
  :total="total"
  layout="total, sizes, prev, pager, next, jumper"
  @size-change="handleSizeChange"
  @current-change="handleCurrentChange"
/>

<!-- Simple -->
<el-pagination small layout="prev, pager, next" :total="100" />
```

## Card

```vue
<el-card shadow="hover">
  <template #header>
    <div class="card-header">
      <span>Card Title</span>
      <el-button>Operation</el-button>
    </div>
  </template>
  <p>Card content goes here</p>
</el-card>

<!-- Simple -->
<el-card>
  <p>Simple card content</p>
</el-card>
```

## Tag

```vue
<el-tag>Default</el-tag>
<el-tag type="success">Success</el-tag>
<el-tag type="info">Info</el-tag>
<el-tag type="warning">Warning</el-tag>
<el-tag type="danger">Danger</el-tag>

<!-- Sizes -->
<el-tag size="large">Large</el-tag>
<el-tag>Default</el-tag>
<el-tag size="small">Small</el-tag>

<!-- Closable -->
<el-tag closable @close="handleClose">Closable</el-tag>

<!-- Editable -->
<el-tag closable @close="handleClose">Editable</el-tag>

<!-- Dot -->
<el-tag effect="dark" type="success">Dot</el-tag>

<!-- Custom color -->
<el-tag color="#509eff">Custom Color</el-tag>
```

## Badge

```vue
<el-badge :value="12" class="item">
  <el-button>Comments</el-button>
</el-badge>

<el-badge :value="200" :max="99" class="item">
  <el-button>Messages</el-button>
</el-badge>

<el-badge is-dot class="item">
  <el-button>Dot only</el-button>
</el-badge>

<el-badge value="new" class="item">
  <el-button>Text badge</el-button>
</el-badge>
```

## Avatar

```vue
<el-avatar src="https://example.com/avatar.jpg" />
<el-avatar>User</el-avatar>
<el-avatar :size="64">Large</el-avatar>
<el-avatar shape="square">Square</el-avatar>
<el-avatar><el-icon><UserFilled /></el-icon></el-avatar>

<!-- Group -->
<el-avatar-group :max="3">
  <el-avatar src="..." />
  <el-avatar src="..." />
  <el-avatar src="..." />
  <el-avatar src="..." />
</el-avatar-group>
```

## Image

```vue
<el-image src="https://example.com/image.jpg" fit="cover" />
<el-image src="..." fit="contain" />
<el-image src="..." fit="fill" />
<el-image src="..." fit="none" />
<el-image src="..." fit="scale-down" />

<!-- Lazy load -->
<el-image src="..." lazy />

<!-- Preview -->
<el-image
  src="..."
  :preview-src-list="['img1.jpg', 'img2.jpg', 'img3.jpg']"
  initial-index="1"
/>

<!-- Placeholder/Error -->
<el-image src="...">
  <template #placeholder><el-icon><Loading /></el-icon></template>
  <template #error><el-icon><Picture /></el-icon></template>
</el-image>
```

## Progress

```vue
<el-progress :percentage="50" />
<el-progress :percentage="100" status="success" />
<el-progress :percentage="100" status="warning" />
<el-progress :percentage="50" status="exception" />

<!-- Circle -->
<el-progress type="circle" :percentage="75" />

<!-- Dashboard -->
<el-progress type="dashboard" :percentage="80" />

<!-- With text inside -->
<el-progress :percentage="50" :stroke-width="20" :text-inside="true" />

<!-- Striped -->
<el-progress :percentage="50" :striped="true" :striped-flow="true" />
```

## Skeleton

```vue
<el-skeleton :rows="5" animated />

<!-- Custom -->
<el-skeleton>
  <template #template>
    <el-skeleton-item variant="image" style="width: 100%; height: 200px" />
    <el-skeleton-item variant="p" style="width: 50%" />
    <el-skeleton-item variant="text" style="width: 70%" />
    <el-skeleton-item variant="button" style="width: 100px; height: 32px" />
  </template>
</el-skeleton>

<!-- Loading state -->
<el-skeleton :loading="loading" :throttle="500">
  <template #template>
    <el-skeleton-item variant="image" />
    <el-skeleton-item variant="text" />
  </template>
  <template #default>
    <ActualContent />
  </template>
</el-skeleton>
```

## Tree

```vue
<el-tree :data="treeData" :props="defaultProps" @node-click="handleNodeClick" />

<!-- With checkboxes -->
<el-tree :data="treeData" show-checkbox node-key="id" :props="defaultProps" />

<!-- Lazy load -->
<el-tree :props="props" lazy :load="loadNode" />

<!-- Custom node content -->
<el-tree :data="treeData">
  <template #default="{ node, data }">
    <span>{{ node.label }}</span>
    <span class="node-count">({{ data.children?.length || 0 }})</span>
  </template>
</el-tree>

<!-- Draggable -->
<el-tree :data="treeData" draggable :allow-drag="allowDrag" :allow-drop="allowDrop" />
```

## Descriptions

```vue
<el-descriptions title="User Info" :column="2" border>
  <el-descriptions-item label="Username">John Doe</el-descriptions-item>
  <el-descriptions-item label="Phone">123-456-7890</el-descriptions-item>
  <el-descriptions-item label="Email">john@example.com</el-descriptions-item>
  <el-descriptions-item label="Address">123 Main St</el-descriptions-item>
</el-descriptions>
```

## Timeline

```vue
<el-timeline>
  <el-timeline-item timestamp="2024-01-01" placement="top">
    <el-card>Event 1</el-card>
  </el-timeline-item>
  <el-timeline-item timestamp="2024-02-01" color="#0bbd87">
    Event 2
  </el-timeline-item>
  <el-timeline-item timestamp="2024-03-01" type="primary">
    Event 3
  </el-timeline-item>
</el-timeline>
```

## Empty

```vue
<el-empty description="No data" />
<el-empty :image-size="200">
  <el-button type="primary">Create New</el-button>
</el-empty>
```

## Calendar

```vue
<el-calendar v-model="currentDate" />
<el-calendar>
  <template #date-cell="{ data }">
    <p>{{ data.day.split('-').slice(1).join('-') }}</p>
    <p v-if="isHoliday(data.day)">🎉</p>
  </template>
</el-calendar>
```

## Collapse

```vue
<el-collapse v-model="activeNames">
  <el-collapse-item title="Section 1" name="1">
    <p>Content 1</p>
  </el-collapse-item>
  <el-collapse-item title="Section 2" name="2">
    <p>Content 2</p>
  </el-collapse-item>
</el-collapse>

<!-- Accordion mode -->
<el-collapse v-model="activeName" accordion>
  <el-collapse-item title="Only one at a time" name="1">
    <p>Content</p>
  </el-collapse-item>
</el-collapse>
```

## Carousel

```vue
<el-carousel height="300px">
  <el-carousel-item v-for="item in 4" :key="item">
    <h3>{{ item }}</h3>
  </el-carousel-item>
</el-carousel>

<!-- Card mode -->
<el-carousel height="300px" type="card">
  <el-carousel-item v-for="item in 6" :key="item">
    <h3>{{ item }}</h3>
  </el-carousel-item>
</el-carousel>
```

## Statistic

```vue
<el-statistic title="Feedback" :value="12345" />
<el-statistic title="Active Users" :value="activeUsers" group-separator="," :precision="2" />
<el-statistic title="Countdown" :value="Date.now() + 60 * 60 * 1000" />
```

## Segmented

```vue
<el-segmented v-model="value" :options="['Daily', 'Weekly', 'Monthly']" />
<el-segmented v-model="value" :options="options" block />