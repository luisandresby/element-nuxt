<template>
  <el-table :data="tableData" stripe>
    <el-table-column prop="date" label="Date" width="180" />
    <el-table-column prop="name" label="Name" width="180" />
    <el-table-column prop="address" label="Address" />
  </el-table>
</template>
<script setup>
defineProps({
  tableData: {
    type: Array,
    default: () => [],
  },
});
</script>
