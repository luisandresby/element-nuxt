<template>
  <base-datatable :tableData="datatable.rows" />
</template>
<script setup>
const datatable = reactive({
  isLoading: false,
  columns: [
    {
      id: "date",
      label: "Date",
      width: 180,
    },
    {
      id: "name",
      label: "Name",
      width: 180,
    },
    {
      id: "address",
      label: "Address",
      width: 300,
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
      name: "Tom",
      address: "No. 189, Grove St, Los Angeles",
    },
    {
      id: 3,
      date: "2016-05-04",
      name: "Tom",
      address: "No. 189, Grove St, Los Angeles",
    },
    {
      id: 4,
      date: "2016-05-01",
      name: "Tom",
      address: "No. 189, Grove St, Los Angeles",
    },
  ],
  totalRecordCount: 0,
  meta: {},
});
</script>
<style lang=""></style>
