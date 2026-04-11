# Dynamic BaseDatatable Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the hardcoded `BaseDatatable.vue` with a fully dynamic, configurable datatable component that renders columns from a config array and supports server-side pagination, sorting, filtering, selection, expandable rows, fixed columns, action buttons, and custom slots per column.

**Architecture:** Single presentational component (`BaseDatatable.vue`) driven entirely by props. The parent page owns data-fetching and state; the component renders and emits events. No composables, no stores.

**Tech Stack:** Nuxt 4, Vue 3 Composition API (`<script setup>`), Element Plus `el-table` / `el-pagination`, `@element-plus/nuxt` module (auto-imports).

---

## File Map

| File | Action | Responsibility |
|------|--------|---------------|
| `app/components/BaseDatatable.vue` | Rewrite | Dynamic datatable component: props, emits, dynamic column rendering, pagination |
| `app/pages/index.vue` | Rewrite | Demo page: column config with all features, event handlers, sample data |

---

### Task 1: BaseDatatable — Props, Emits, and Basic Dynamic Column Rendering

**Files:**
- Rewrite: `app/components/BaseDatatable.vue` (currently 15 lines)

- [ ] **Step 1: Rewrite `BaseDatatable.vue` with props, emits, and standard dynamic columns**

Replace the entire file with:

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
      <template v-for="col in columns" :key="col.id || col.type">
        <!-- Standard data column -->
        <el-table-column
          v-if="!col.type"
          :prop="col.id"
          :label="col.label"
          :width="col.width"
          :min-width="col.minWidth"
          :fixed="col.fixed"
          :sortable="col.sortable || false"
          :filters="col.filters"
          :filter-method="col.filterMethod"
          :show-overflow-tooltip="col.showOverflowTooltip || false"
          :align="col.align"
          :formatter="col.formatter"
          :column-key="col.id"
        >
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

      <template #empty>
        <slot name="empty">
          <el-empty description="No data" />
        </slot>
      </template>

      <template #append>
        <slot name="append" />
      </template>
    </el-table>
  </div>
</template>

<script setup>
const props = defineProps({
  columns: {
    type: Array,
    default: () => [],
  },
  rows: {
    type: Array,
    default: () => [],
  },
  loading: {
    type: Boolean,
    default: false,
  },
  stripe: {
    type: Boolean,
    default: true,
  },
  border: {
    type: Boolean,
    default: false,
  },
  rowKey: {
    type: String,
    default: "id",
  },
  highlightCurrentRow: {
    type: Boolean,
    default: false,
  },
  defaultSort: {
    type: Object,
    default: undefined,
  },
  totalRecordCount: {
    type: Number,
    default: 0,
  },
  currentPage: {
    type: Number,
    default: 1,
  },
  pageSize: {
    type: Number,
    default: 10,
  },
  pageSizes: {
    type: Array,
    default: () => [10, 25, 50, 100],
  },
  showPagination: {
    type: Boolean,
    default: true,
  },
});

const emit = defineEmits([
  "sort-change",
  "filter-change",
  "selection-change",
  "current-change",
  "action-click",
  "page-change",
]);

function onSortChange({ prop, order }) {
  emit("sort-change", { prop, order });
}

function onFilterChange(filters) {
  emit("filter-change", filters);
}

function onSelectionChange(selection) {
  emit("selection-change", selection);
}

function onCurrentChange(currentRow, oldCurrentRow) {
  emit("current-change", currentRow);
}
</script>
```

- [ ] **Step 2: Verify the app builds without errors**

Run: `npx nuxi dev` — open browser, confirm no console errors and empty table renders.

- [ ] **Step 3: Commit**

```bash
git add app/components/BaseDatatable.vue
git commit -m "feat: rewrite BaseDatatable with dynamic column rendering and full props/emits"
```

---

### Task 2: Add Special Column Types (selection, index, expand)

**Files:**
- Modify: `app/components/BaseDatatable.vue` (template section, inside `v-for`)

- [ ] **Step 1: Add selection, index, and expand column types before the standard column block**

In the `<template v-for="col in columns">` loop, add these three blocks **before** the existing `v-if="!col.type"` standard column. Replace the line `<!-- Standard data column -->` so the full column loop becomes:

```vue
      <template v-for="col in columns" :key="col.id || col.type">
        <!-- Selection column -->
        <el-table-column
          v-if="col.type === 'selection'"
          type="selection"
          :width="col.width || 55"
          :fixed="col.fixed"
          :selectable="col.selectable"
        />

        <!-- Index column -->
        <el-table-column
          v-else-if="col.type === 'index'"
          type="index"
          :label="col.label || '#'"
          :width="col.width || 60"
        />

        <!-- Expand column -->
        <el-table-column
          v-else-if="col.type === 'expand'"
          type="expand"
        >
          <template #default="scope">
            <slot name="expand" v-bind="scope" />
          </template>
        </el-table-column>

        <!-- Standard data column -->
        <el-table-column
          v-else-if="!col.type"
          :prop="col.id"
          :label="col.label"
          :width="col.width"
          :min-width="col.minWidth"
          :fixed="col.fixed"
          :sortable="col.sortable || false"
          :filters="col.filters"
          :filter-method="col.filterMethod"
          :show-overflow-tooltip="col.showOverflowTooltip || false"
          :align="col.align"
          :formatter="col.formatter"
          :column-key="col.id"
        >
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
```

Note: the standard column changed from `v-if="!col.type"` to `v-else-if="!col.type"` to join the `if/else-if` chain.

- [ ] **Step 2: Verify builds cleanly**

Run: `npx nuxi dev` — confirm no errors.

- [ ] **Step 3: Commit**

```bash
git add app/components/BaseDatatable.vue
git commit -m "feat: add selection, index, and expand column types to BaseDatatable"
```

---

### Task 3: Add Actions Column Type

**Files:**
- Modify: `app/components/BaseDatatable.vue` (template + script)

- [ ] **Step 1: Add the actions column block between expand and standard column blocks**

Insert this block after the expand column `</el-table-column>` and before the `<!-- Standard data column -->` comment:

```vue
        <!-- Actions column -->
        <el-table-column
          v-else-if="col.type === 'actions'"
          :label="col.label || 'Acciones'"
          :width="col.width"
          :fixed="col.fixed ?? 'right'"
          :align="col.align || 'center'"
        >
          <template #default="{ row }">
            <template v-for="action in col.actions" :key="action.id">
              <el-button
                v-if="!action.show || action.show(row)"
                :type="action.type"
                :disabled="action.disabled ? action.disabled(row) : false"
                size="small"
                link
                @click="emit('action-click', { actionId: action.id, row })"
              >
                <el-icon v-if="action.icon" style="margin-right: 4px">
                  <component :is="action.icon" />
                </el-icon>
                {{ action.label }}
              </el-button>
            </template>
          </template>
        </el-table-column>
```

- [ ] **Step 2: Verify builds cleanly**

Run: `npx nuxi dev` — confirm no errors.

- [ ] **Step 3: Commit**

```bash
git add app/components/BaseDatatable.vue
git commit -m "feat: add actions column type with configurable buttons to BaseDatatable"
```

---

### Task 4: Add Server-Side Pagination

**Files:**
- Modify: `app/components/BaseDatatable.vue` (template + script)

- [ ] **Step 1: Add pagination below the `</el-table>` closing tag, inside the `.base-datatable` div**

Insert after `</el-table>` and before the closing `</div>`:

```vue
    <el-pagination
      v-if="showPagination && totalRecordCount > 0"
      :current-page="currentPage"
      :page-size="pageSize"
      :page-sizes="pageSizes"
      :total="totalRecordCount"
      layout="total, sizes, prev, pager, next, jumper"
      style="margin-top: 16px; justify-content: flex-end;"
      @current-change="onPageCurrentChange"
      @size-change="onPageSizeChange"
    />
```

- [ ] **Step 2: Add pagination handler functions in `<script setup>` after the existing handler functions**

```js
function onPageCurrentChange(page) {
  emit("page-change", { page, pageSize: props.pageSize });
}

function onPageSizeChange(size) {
  emit("page-change", { page: 1, pageSize: size });
}
```

- [ ] **Step 3: Verify builds cleanly**

Run: `npx nuxi dev` — confirm no errors.

- [ ] **Step 4: Commit**

```bash
git add app/components/BaseDatatable.vue
git commit -m "feat: add server-side pagination to BaseDatatable"
```

---

### Task 5: Update index.vue to Demo All Features

**Files:**
- Rewrite: `app/pages/index.vue` (currently 54 lines)

- [ ] **Step 1: Rewrite `index.vue` with full column config and event handlers**

Replace the entire file with:

```vue
<template>
  <div style="padding: 24px">
    <h2 style="margin-bottom: 16px">Dynamic Datatable Demo</h2>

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
      <template #column-name="{ row }">
        <el-tag>{{ row.name }}</el-tag>
      </template>

      <template #header-date>
        Fecha
      </template>
    </BaseDatatable>
  </div>
</template>

<script setup>
const datatable = reactive({
  isLoading: false,
  currentPage: 1,
  pageSize: 10,
  totalRecordCount: 4,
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
        { id: "edit", label: "Edit", type: "primary" },
        { id: "delete", label: "Delete", type: "danger" },
      ],
    },
  ],
  rows: [
    {
      id: 1,
      date: "2016-05-03",
      name: "Tom",
      address: "No. 189, Grove St, Los Angeles",
    },
    {
      id: 2,
      date: "2016-05-02",
      name: "John",
      address: "No. 220, Park Ave, New York",
    },
    {
      id: 3,
      date: "2016-05-04",
      name: "Morgan",
      address: "No. 332, Oak Dr, Chicago",
    },
    {
      id: 4,
      date: "2016-05-01",
      name: "Jessy",
      address: "No. 100, Pine St, San Francisco",
    },
  ],
});

function onSortChange({ prop, order }) {
  console.log("Sort changed:", prop, order);
}

function onPageChange({ page, pageSize }) {
  console.log("Page changed:", page, "Size:", pageSize);
  datatable.currentPage = page;
  datatable.pageSize = pageSize;
}

function onActionClick({ actionId, row }) {
  console.log("Action:", actionId, "Row:", row);
  if (actionId === "delete") {
    ElMessageBox.confirm(`Delete ${row.name}?`, "Warning", {
      confirmButtonText: "OK",
      cancelButtonText: "Cancel",
      type: "warning",
    })
      .then(() => {
        datatable.rows = datatable.rows.filter((r) => r.id !== row.id);
        datatable.totalRecordCount = datatable.rows.length;
        ElMessage({ type: "success", message: "Deleted" });
      })
      .catch(() => {});
  }
}

function onSelectionChange(selected) {
  console.log("Selected:", selected.length, "rows");
}
</script>
```

- [ ] **Step 2: Verify the full demo works**

Run: `npx nuxi dev` and test in browser:
- Table renders with 4 rows, striped.
- Selection checkboxes appear in first column.
- "Name" column shows `<el-tag>` elements (custom slot).
- "Date" header shows "Fecha" (custom header slot).
- Sort arrows appear on Date and Name columns.
- Actions column has "Edit" and "Delete" buttons on the right.
- Clicking "Delete" shows a confirmation dialog; confirming removes the row.
- Pagination appears at the bottom.

- [ ] **Step 3: Commit**

```bash
git add app/pages/index.vue
git commit -m "feat: update index page with full dynamic datatable demo"
```

---

### Task 6: Final Verification

- [ ] **Step 1: Full build check**

Run:
```bash
cd /Users/byluisandres/Desktop/demos/element-nuxt && npx nuxi build
```

Expected: Build completes with no errors.

- [ ] **Step 2: Dev server smoke test**

Run: `npx nuxi dev` — open `http://localhost:3000` and verify:
1. Table loads with striped rows
2. Checkboxes work (click to select/deselect)
3. Custom slot renders `<el-tag>` in Name column
4. Custom header shows "Fecha" for Date column
5. Sort arrows are clickable on Date and Name columns
6. Action buttons (Edit/Delete) appear, Delete shows confirmation dialog
7. Pagination controls are visible and functional
8. Console shows appropriate log messages for events

- [ ] **Step 3: Final commit**

```bash
git add -A
git commit -m "chore: dynamic datatable implementation complete"
```
