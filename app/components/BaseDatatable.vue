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

function onCurrentChange(currentRow) {
  emit("current-change", currentRow);
}

function onPageCurrentChange(page) {
  emit("page-change", { page, pageSize: props.pageSize });
}

function onPageSizeChange(size) {
  emit("page-change", { page: 1, pageSize: size });
}
</script>
