<template>
  <el-container>
    <el-aside
      width="56px"
      style="height: 100vh; border-right: 1px solid #191919"
    >
      Aside
    </el-aside>
    <el-container>
      <el-header style="border-bottom: 1px solid #191919">
        <h1 style="font-size: 24px">Products</h1>
      </el-header>
      <el-main style="overflow: hidden; display: flex; flex-direction: column">
        <slot></slot>
      </el-main>
    </el-container>
  </el-container>
</template>
<script setup></script>
