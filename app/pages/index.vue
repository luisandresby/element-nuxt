<template>
  <div class="toolbar">
    <el-input class="toolbar-search" placeholder="Search..."></el-input>
    <el-button type="primary" round>New Product</el-button>
  </div>
  <BaseDatatable
    :columns="datatable.columns"
    :rows="datatable.rows"
    :loading="datatable.isLoading"
    :total-record-count="datatable.totalRecordCount"
    :current-page="datatable.currentPage"
    :page-size="datatable.pageSize"
    @sort-change="onSortChange"
    @page-change="onPageChange"
    @selection-change="onSelectionChange"
  >
    <template #column-name="{ row }">
      <el-tag>{{ row.name }}</el-tag>
    </template>

    <template #header-date> Fecha </template>
  </BaseDatatable>
</template>

<script setup>
import { Edit, Delete, View } from "@element-plus/icons-vue";
const EditIcon = markRaw(Edit);
const DeleteIcon = markRaw(Delete);
const ViewIcon = markRaw(View);

definePageMeta({
  layout: "main",
});

function onEdit(row) {
  console.log("Edit:", row);
  ElMessage({ type: "info", message: `Editing ${row.name}` });
}

function onDelete(row) {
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

function onView(row) {
  console.log("View:", row);
  ElMessage({ type: "info", message: `Viewing ${row.name}` });
}

const datatable = reactive({
  isLoading: false,
  currentPage: 1,
  pageSize: 10,
  totalRecordCount: 4,
  columns: [
    { type: "selection" },
    { id: "date", label: "Date", sortable: "custom", minWidth: 120 },
    { id: "name", label: "Name", sortable: "custom", minWidth: 100 },
    {
      id: "address",
      label: "Address",
      showOverflowTooltip: true,
      minWidth: 200,
    },
    {
      type: "actions",
      label: "Actions",
      fixed: "right",
      iconButtons: [
        {
          key: "edit",
          label: "Edit",
          type: "primary",
          icon: EditIcon,
          onSelect: onEdit,
        },
        {
          key: "delete",
          label: "Delete",
          color: "danger",
          icon: DeleteIcon,
          onSelect: onDelete,
        },
      ],
      menu: [{ key: "view", label: "View", icon: ViewIcon, onSelect: onView }],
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
    {
      id: 5,
      date: "2016-05-01",
      name: "Jessy",
      address: "No. 100, Pine St, San Francisco",
    },
    {
      id: 6,
      date: "2016-05-01",
      name: "Jessy",
      address: "No. 100, Pine St, San Francisco",
    },
    {
      id: 7,
      date: "2016-05-01",
      name: "Jessy",
      address: "No. 100, Pine St, San Francisco",
    },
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
    {
      id: 5,
      date: "2016-05-01",
      name: "Jessy",
      address: "No. 100, Pine St, San Francisco",
    },
    {
      id: 6,
      date: "2016-05-01",
      name: "Jessy",
      address: "No. 100, Pine St, San Francisco",
    },
    {
      id: 7,
      date: "2016-05-01",
      name: "Jessy",
      address: "No. 100, Pine St, San Francisco",
    },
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
    {
      id: 5,
      date: "2016-05-01",
      name: "Jessy",
      address: "No. 100, Pine St, San Francisco",
    },
    {
      id: 6,
      date: "2016-05-01",
      name: "Jessy",
      address: "No. 100, Pine St, San Francisco",
    },
    {
      id: 7,
      date: "2016-05-01",
      name: "Jessy",
      address: "No. 100, Pine St, San Francisco",
    },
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
    {
      id: 5,
      date: "2016-05-01",
      name: "Jessy",
      address: "No. 100, Pine St, San Francisco",
    },
    {
      id: 6,
      date: "2016-05-01",
      name: "Jessy",
      address: "No. 100, Pine St, San Francisco",
    },
    {
      id: 7,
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

function onSelectionChange(selected) {
  console.log("Selected:", selected.length, "rows");
}
</script>

<style scoped>
.toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 16px;
  flex-wrap: wrap;
}

.toolbar-search {
  max-width: 300px;
}

@media (max-width: 480px) {
  .toolbar {
    flex-direction: column;
    align-items: stretch;
  }

  .toolbar-search {
    max-width: 100%;
  }
}
</style>
