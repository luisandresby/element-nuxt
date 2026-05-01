<template>
  <div class="toolbar">
    <el-input
      v-model="searchQuery"
      class="toolbar-search"
      placeholder="Search orders..."
      clearable
    >
      <template #prefix>
        <el-icon><Search /></el-icon>
      </template>
    </el-input>
    <el-button type="primary" round :icon="PlusIcon" @click="onNewOrder">
      New Order
    </el-button>
  </div>

  <BaseDatatable
    :columns="datatable.columns"
    :rows="pagedRows"
    :loading="datatable.isLoading"
    :total-record-count="filteredRows.length"
    :current-page="datatable.currentPage"
    :page-size="datatable.pageSize"
    @sort-change="onSortChange"
    @page-change="onPageChange"
  >
    <template #column-total="{ row }">
      <span class="total-cell">{{ formatCurrency(row.total) }}</span>
    </template>

    <template #column-status="{ row }">
      <el-tag :type="statusTagType(row.status)" round>
        {{ statusLabel(row.status) }}
      </el-tag>
    </template>
  </BaseDatatable>

  <el-dialog
    v-model="dialogVisible"
    title="New Order"
    width="480px"
    :close-on-click-modal="false"
    @closed="onDialogClosed"
  >
    <el-form
      ref="formRef"
      :model="form"
      :rules="rules"
      label-position="top"
      @submit.prevent="onSubmit"
    >
      <el-form-item label="Customer" prop="customer">
        <el-input v-model="form.customer" placeholder="Customer name" />
      </el-form-item>
      <el-form-item label="Date" prop="date">
        <el-date-picker
          v-model="form.date"
          type="date"
          value-format="YYYY-MM-DD"
          placeholder="Select date"
          style="width: 100%"
        />
      </el-form-item>
      <el-form-item label="Total" prop="total">
        <el-input-number
          v-model="form.total"
          :min="0"
          :precision="2"
          :step="10"
          style="width: 100%"
        />
      </el-form-item>
      <el-form-item label="Status" prop="status">
        <el-select v-model="form.status" placeholder="Select status">
          <el-option label="Paid" value="paid" />
          <el-option label="Pending" value="pending" />
          <el-option label="Cancelled" value="cancelled" />
        </el-select>
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="dialogVisible = false">Cancel</el-button>
      <el-button type="primary" :loading="submitting" @click="onSubmit">
        Create
      </el-button>
    </template>
  </el-dialog>
</template>

<script setup>
import { Edit, Delete, Search, Plus } from "@element-plus/icons-vue";

const EditIcon = markRaw(Edit);
const DeleteIcon = markRaw(Delete);
const PlusIcon = markRaw(Plus);

definePageMeta({ layout: "main" });
useHead({ title: "Orders" });

// ---- helpers ----
function formatCurrency(value) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(value || 0);
}

function statusTagType(status) {
  if (status === "paid") return "success";
  if (status === "pending") return "warning";
  if (status === "cancelled") return "danger";
  return "info";
}

function statusLabel(status) {
  if (!status) return "";
  return status.charAt(0).toUpperCase() + status.slice(1);
}

function emptyForm() {
  return {
    customer: "",
    date: "",
    total: 0,
    status: "pending",
  };
}

// ---- handlers (defined BEFORE reactive datatable block) ----
function onEdit(row) {
  ElMessage({ type: "info", message: `Editing order #${row.id}` });
}

function onDelete(row) {
  ElMessageBox.confirm(
    `Delete order #${row.id} for ${row.customer}?`,
    "Confirm delete",
    {
      confirmButtonText: "Delete",
      cancelButtonText: "Cancel",
      type: "warning",
    },
  )
    .then(() => {
      datatable.rows = datatable.rows.filter((r) => r.id !== row.id);
      ElMessage({ type: "success", message: "Order deleted" });
    })
    .catch(() => {});
}

function onNewOrder() {
  dialogVisible.value = true;
}

// ---- state ----
const searchQuery = ref("");
const dialogVisible = ref(false);
const submitting = ref(false);
const formRef = ref(null);
const form = reactive(emptyForm());

const rules = {
  customer: [
    { required: true, message: "Customer is required", trigger: "blur" },
  ],
  date: [{ required: true, message: "Date is required", trigger: "change" }],
  total: [
    { required: true, message: "Total is required", trigger: "blur" },
    {
      type: "number",
      min: 0.01,
      message: "Total must be greater than 0",
      trigger: "blur",
    },
  ],
  status: [
    { required: true, message: "Status is required", trigger: "change" },
  ],
};

const datatable = reactive({
  isLoading: false,
  currentPage: 1,
  pageSize: 10,
  sort: { prop: null, order: null },
  columns: [
    { id: "id", label: "ID", width: 90, sortable: "custom" },
    {
      id: "customer",
      label: "Customer",
      sortable: "custom",
      minWidth: 160,
      showOverflowTooltip: true,
    },
    { id: "date", label: "Date", sortable: "custom", minWidth: 130 },
    {
      id: "total",
      label: "Total",
      sortable: "custom",
      minWidth: 120,
      align: "right",
    },
    { id: "status", label: "Status", minWidth: 120 },
    {
      type: "actions",
      label: "Actions",
      fixed: "right",
      width: 110,
      iconButtons: [
        { key: "edit", label: "Edit", icon: EditIcon, onSelect: onEdit },
        {
          key: "delete",
          label: "Delete",
          icon: DeleteIcon,
          onSelect: onDelete,
        },
      ],
    },
  ],
  rows: [
    {
      id: 1001,
      customer: "Acme Corporation",
      date: "2026-04-28",
      total: 1250.5,
      status: "paid",
    },
    {
      id: 1002,
      customer: "Globex Inc.",
      date: "2026-04-27",
      total: 89.99,
      status: "pending",
    },
    {
      id: 1003,
      customer: "Initech LLC",
      date: "2026-04-25",
      total: 420.0,
      status: "paid",
    },
    {
      id: 1004,
      customer: "Umbrella Co.",
      date: "2026-04-24",
      total: 1599.95,
      status: "cancelled",
    },
    {
      id: 1005,
      customer: "Wayne Enterprises",
      date: "2026-04-23",
      total: 7200.0,
      status: "paid",
    },
    {
      id: 1006,
      customer: "Stark Industries",
      date: "2026-04-22",
      total: 3340.75,
      status: "pending",
    },
    {
      id: 1007,
      customer: "Wonka Industries",
      date: "2026-04-20",
      total: 215.4,
      status: "paid",
    },
    {
      id: 1008,
      customer: "Cyberdyne Systems",
      date: "2026-04-18",
      total: 980.0,
      status: "cancelled",
    },
    {
      id: 1009,
      customer: "Soylent Corp",
      date: "2026-04-17",
      total: 60.25,
      status: "pending",
    },
    {
      id: 1010,
      customer: "Tyrell Corp",
      date: "2026-04-15",
      total: 4499.99,
      status: "paid",
    },
    {
      id: 1011,
      customer: "Oscorp",
      date: "2026-04-14",
      total: 150.0,
      status: "paid",
    },
    {
      id: 1012,
      customer: "Pied Piper",
      date: "2026-04-12",
      total: 75.5,
      status: "pending",
    },
    {
      id: 1013,
      customer: "Hooli",
      date: "2026-04-10",
      total: 2100.0,
      status: "paid",
    },
    {
      id: 1014,
      customer: "Aperture Science",
      date: "2026-04-08",
      total: 530.6,
      status: "cancelled",
    },
    {
      id: 1015,
      customer: "Massive Dynamic",
      date: "2026-04-05",
      total: 12999.0,
      status: "paid",
    },
  ],
});

// ---- derived rows: filter -> sort -> paginate ----
const filteredRows = computed(() => {
  const q = searchQuery.value.trim().toLowerCase();
  if (!q) return datatable.rows;
  return datatable.rows.filter((r) =>
    [r.id, r.customer, r.date, r.status].join(" ").toLowerCase().includes(q),
  );
});

const sortedRows = computed(() => {
  const { prop, order } = datatable.sort;
  if (!prop || !order) return filteredRows.value;
  const dir = order === "ascending" ? 1 : -1;
  return [...filteredRows.value].sort((a, b) => {
    const va = a[prop];
    const vb = b[prop];
    if (va < vb) return -1 * dir;
    if (va > vb) return 1 * dir;
    return 0;
  });
});

const pagedRows = computed(() => {
  const start = (datatable.currentPage - 1) * datatable.pageSize;
  return sortedRows.value.slice(start, start + datatable.pageSize);
});

watch(searchQuery, () => {
  datatable.currentPage = 1;
});

// ---- table events ----
function onSortChange({ prop, order }) {
  datatable.sort = { prop, order };
}

function onPageChange({ page, pageSize }) {
  datatable.currentPage = page;
  datatable.pageSize = pageSize;
}

// ---- dialog ----
async function onSubmit() {
  if (!formRef.value) return;
  try {
    await formRef.value.validate();
  } catch {
    return;
  }
  submitting.value = true;
  const nextId =
    datatable.rows.reduce((max, r) => (r.id > max ? r.id : max), 1000) + 1;
  datatable.rows.unshift({
    id: nextId,
    customer: form.customer,
    date: form.date,
    total: Number(form.total) || 0,
    status: form.status,
  });
  submitting.value = false;
  dialogVisible.value = false;
  ElMessage({ type: "success", message: "Order created" });
}

function onDialogClosed() {
  formRef.value?.resetFields();
  Object.assign(form, emptyForm());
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

.total-cell {
  font-variant-numeric: tabular-nums;
  color: var(--el-text-color-primary);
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
