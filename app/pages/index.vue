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
        { id: "edit", label: "Edit", type: "primary", icon: "Edit" },
        { id: "delete", label: "Delete", type: "danger", icon: "Delete" },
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
