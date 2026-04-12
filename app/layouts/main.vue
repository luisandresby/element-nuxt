<template>
  <el-container>
    <el-aside
      width="56px"
      style="
        height: 100vh;
        border-right: 1px solid var(--el-border-color-extra-light);
      "
    >
      Aside
    </el-aside>
    <el-container>
      <el-header
        style="border-bottom: 1px solid var(--el-border-color-extra-light)"
      >
        <h1 style="font-size: 24px">Products</h1>
        <el-switch
          :model-value="isDark"
          :active-action-icon="Moon"
          :inactive-action-icon="Sunny"
          @change="toggleDark"
        />
      </el-header>
      <el-main style="overflow: hidden; display: flex; flex-direction: column">
        <slot></slot>
      </el-main>
    </el-container>
  </el-container>
</template>
<script setup>
import { Sunny, Moon } from "@element-plus/icons-vue";
import { useDark, useToggle } from "@vueuse/core";

const isDark = useDark({
  selector: "html",
  attribute: "class",
  valueDark: "dark",
  valueLight: "",
});
const toggleDark = useToggle(isDark);
</script>
