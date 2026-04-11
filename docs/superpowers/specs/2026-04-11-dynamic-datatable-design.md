# Dynamic BaseDatatable Component — Design Spec

## Overview

Replace the current hardcoded `BaseDatatable.vue` with a fully dynamic, configurable datatable component built on Element Plus `el-table`. The component renders columns dynamically from a configuration array and supports server-side pagination, sorting, filtering, selection, expandable rows, fixed columns, action buttons, and custom slots per column.

## Architecture

**Single component:** `app/components/BaseDatatable.vue`
**No composables or utilities needed.** The parent page owns all data-fetching and state management; the component is purely presentational + emits events.

## Column Definition Schema

Each column is an object in the `columns` array prop:

### Standard Column

```js
{
  id: string,                    // Required. Maps to row data property (prop) and slot name
  label: string,                 // Required. Column header text
  width: number | string,        // Optional. Fixed width
  minWidth: number | string,     // Optional. Minimum width
  fixed: boolean | "left" | "right", // Optional. Fix column position
  sortable: boolean | "custom",  // Optional. true = local, "custom" = remote
  filterable: boolean,           // Optional. Enable column filter
  filters: Array<{ text: string, value: string }>, // Optional. Filter options
  filterMethod: (value, row, column) => boolean,    // Optional. Local filter logic
  showOverflowTooltip: boolean,  // Optional. Truncate + tooltip
  align: "left" | "center" | "right", // Optional. Cell alignment
  formatter: (row, column, cellValue, index) => string, // Optional. Simple text formatting
}
```

### Selection Column

```js
{
  type: "selection",
  width: 55,                     // Optional, default 55
  fixed: boolean | "left" | "right", // Optional
  selectable: (row, index) => boolean, // Optional. Per-row selectability
}
```

### Index Column

```js
{
  type: "index",
  label: "#",                    // Optional
  width: 60,                     // Optional
}
```

### Expand Column

```js
{
  type: "expand",
}
```

### Actions Column

```js
{
  type: "actions",
  label: string,                 // Default: "Acciones"
  width: number | string,        // Optional
  fixed: "right",                // Default: "right"
  actions: [
    {
      id: string,                // Required. Action identifier emitted on click
      label: string,             // Required. Button text
      type: string,              // Optional. Element Plus button type: "primary" | "danger" | etc.
      icon: string,              // Optional. Element Plus icon name
      show: (row) => boolean,    // Optional. Conditional visibility per row
      disabled: (row) => boolean,// Optional. Conditional disable per row
    }
  ],
}
```

## Component Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `columns` | `Array` | `[]` | Column definitions array |
| `rows` | `Array` | `[]` | Table data |
| `loading` | `Boolean` | `false` | Shows loading overlay via `v-loading` |
| `stripe` | `Boolean` | `true` | Alternating row colors |
| `border` | `Boolean` | `false` | Vertical borders |
| `rowKey` | `String` | `"id"` | Unique row identifier property |
| `highlightCurrentRow` | `Boolean` | `false` | Enable single-row selection |
| `defaultSort` | `Object` | `undefined` | Initial sort: `{ prop, order }` |
| `totalRecordCount` | `Number` | `0` | Total records for pagination |
| `currentPage` | `Number` | `1` | Current page (v-model supported via emit) |
| `pageSize` | `Number` | `10` | Records per page (v-model supported via emit) |
| `pageSizes` | `Array` | `[10, 25, 50, 100]` | Page size selector options |
| `showPagination` | `Boolean` | `true` | Show/hide pagination |

## Emitted Events

| Event | Payload | Description |
|-------|---------|-------------|
| `sort-change` | `{ prop: string, order: string \| null }` | Sort column or order changed |
| `filter-change` | `filters: object` | Column filter changed |
| `selection-change` | `rows: Array` | Multi-selection checkboxes changed |
| `current-change` | `row: object` | Single-selection row changed |
| `action-click` | `{ actionId: string, row: object }` | Action button clicked |
| `page-change` | `{ page: number, pageSize: number }` | Page or page size changed |

## Slots

All slots are optional. If not provided, default rendering applies.

| Slot Name | Scope | Description |
|-----------|-------|-------------|
| `column-{id}` | `{ row, column, $index }` | Custom cell content for column with matching `id` |
| `header-{id}` | `{ column, $index }` | Custom header content for column with matching `id` |
| `expand` | `{ row, $index }` | Expanded row content |
| `empty` | — | Custom empty state when no rows |
| `append` | — | Content appended after last row |

## Internal Structure

```vue
<template>
  <div class="base-datatable">
    <el-table
      v-loading="loading"
      :data="rows"
      :stripe="stripe"
      :border="border"
      :row-key="rowKey"
      :highlight-current-row="highlightCurrentRow"
      :default-sort="defaultSort"
      @sort-change="onSortChange"
      @filter-change="onFilterChange"
      @selection-change="onSelectionChange"
      @current-change="onCurrentChange"
    >
      <!-- Dynamic columns via v-for -->
      <template v-for="col in columns" :key="col.id || col.type">

        <!-- Selection column -->
        <el-table-column v-if="col.type === 'selection'" ... />

        <!-- Index column -->
        <el-table-column v-if="col.type === 'index'" ... />

        <!-- Expand column -->
        <el-table-column v-if="col.type === 'expand'" type="expand">
          <template #default="scope">
            <slot name="expand" v-bind="scope" />
          </template>
        </el-table-column>

        <!-- Actions column -->
        <el-table-column v-if="col.type === 'actions'" ...>
          <template #default="{ row }">
            <el-button v-for="action in visibleActions(col.actions, row)" ...
              @click="$emit('action-click', { actionId: action.id, row })"
            />
          </template>
        </el-table-column>

        <!-- Standard data column -->
        <el-table-column v-else ...>
          <template #default="scope">
            <slot :name="`column-${col.id}`" v-bind="scope">
              {{ col.formatter ? col.formatter(scope.row, scope.column, scope.row[col.id], scope.$index) : scope.row[col.id] }}
            </slot>
          </template>
          <template #header="scope">
            <slot :name="`header-${col.id}`" v-bind="scope">
              {{ col.label }}
            </slot>
          </template>
        </el-table-column>

      </template>
    </el-table>

    <!-- Pagination -->
    <el-pagination
      v-if="showPagination && totalRecordCount > 0"
      :current-page="currentPage"
      :page-size="pageSize"
      :page-sizes="pageSizes"
      :total="totalRecordCount"
      layout="total, sizes, prev, pager, next, jumper"
      @current-change="onPageCurrentChange"
      @size-change="onPageSizeChange"
    />
  </div>
</template>
```

## Usage Example — index.vue

```vue
<template>
  <BaseDatatable
    :columns="datatable.columns"
    :rows="datatable.rows"
    :loading="datatable.isLoading"
    :total-record-count="datatable.totalRecordCount"
    :current-page="datatable.currentPage"
    :page-size="datatable.pageSize"
    @sort-change="onSortChange"
    @page-change="onPageChange"
    @action-click="onActionClick"
    @selection-change="onSelectionChange"
  >
    <!-- Custom cell for "name" column -->
    <template #column-name="{ row }">
      <el-tag>{{ row.name }}</el-tag>
    </template>

    <!-- Custom header -->
    <template #header-date>
      <span>Fecha</span>
    </template>
  </BaseDatatable>
</template>

<script setup>
const datatable = reactive({
  isLoading: false,
  currentPage: 1,
  pageSize: 10,
  totalRecordCount: 0,
  columns: [
    { type: "selection", width: 55 },
    { id: "date", label: "Date", width: 180, sortable: "custom" },
    { id: "name", label: "Name", width: 180, sortable: "custom" },
    { id: "address", label: "Address", showOverflowTooltip: true },
    {
      type: "actions",
      label: "Actions",
      width: 200,
      fixed: "right",
      actions: [
        { id: "edit", label: "Edit", type: "primary", icon: "Edit" },
        { id: "delete", label: "Delete", type: "danger", icon: "Delete" },
      ],
    },
  ],
  rows: [...],
});

function onSortChange({ prop, order }) { /* re-fetch with sort params */ }
function onPageChange({ page, pageSize }) { /* re-fetch with pagination */ }
function onActionClick({ actionId, row }) { /* handle edit/delete */ }
function onSelectionChange(selected) { /* handle batch operations */ }
</script>
```

## Files to Create/Modify

1. **`app/components/BaseDatatable.vue`** — Rewrite with full dynamic implementation
2. **`app/pages/index.vue`** — Update to use new API with columns, pagination, and event handlers

## Out of Scope

- Tree data / lazy loading
- Grouped (multi-level) column headers
- Client-side pagination
- Pinia / state management
- TypeScript (matching existing project style)
