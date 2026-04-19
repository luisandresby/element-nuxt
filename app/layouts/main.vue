<template>
  <el-container class="layout-container">
    <!-- Mobile overlay -->
    <div
      v-if="sidebarOpen"
      class="sidebar-overlay"
      @click="sidebarOpen = false"
    />

    <el-aside
      :width="sidebarOpen ? '200px' : '56px'"
      class="layout-aside"
      :class="{ 'aside-open': sidebarOpen }"
    >
      <div class="aside-content">
        <Icon name="logos:nuxt-icon" size="32" />
      </div>
    </el-aside>

    <el-container>
      <el-header class="layout-header">
        <div class="header-left">
          <el-button
            class="hamburger-btn"
            link
            @click="sidebarOpen = !sidebarOpen"
          >
            <el-icon :size="20"
              ><Fold v-if="sidebarOpen" /><Expand v-else
            /></el-icon>
          </el-button>
          <h1 class="header-title">Products</h1>
        </div>
        <div class="header-right">
          <el-switch
            :model-value="isDark"
            :active-action-icon="Moon"
            :inactive-action-icon="Sunny"
            @change="toggleDark"
          />
        </div>
      </el-header>
      <el-main class="layout-main">
        <slot></slot>
      </el-main>
    </el-container>
  </el-container>
</template>
<script setup>
import { Sunny, Moon, Fold, Expand } from "@element-plus/icons-vue";
import { useDark, useToggle } from "@vueuse/core";

const isDark = useDark({
  selector: "html",
  attribute: "class",
  valueDark: "dark",
  valueLight: "",
});
const toggleDark = useToggle(isDark);

const sidebarOpen = ref(false);
</script>

<style scoped>
.layout-container {
  height: 100vh;
}

.layout-aside {
  height: 100vh;
  border-right: 1px solid var(--el-border-color-extra-light);
  transition: width 0.2s;
  overflow: hidden;
}

.aside-content {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px 0;
}

.layout-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid var(--el-border-color-extra-light);
}

.header-left {
  display: flex;
  align-items: center;
  gap: 8px;
}

.header-title {
  font-size: 24px;
  margin: 0;
  white-space: nowrap;
}

.header-right {
  display: flex;
  align-items: center;
}

.layout-main {
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.hamburger-btn {
  display: none;
}

.sidebar-overlay {
  display: none;
}

/* Tablet and below */
@media (max-width: 768px) {
  .header-title {
    font-size: 20px;
  }

  .hamburger-btn {
    display: inline-flex;
  }

  .layout-aside {
    position: fixed;
    z-index: 2000;
    left: 0;
    top: 0;
    transform: translateX(-100%);
    background: var(--el-bg-color);
  }

  .layout-aside.aside-open {
    transform: translateX(0);
  }

  .sidebar-overlay {
    display: block;
    position: fixed;
    inset: 0;
    z-index: 1999;
    background: rgba(0, 0, 0, 0.3);
  }
}

/* Mobile */
@media (max-width: 480px) {
  .header-title {
    font-size: 18px;
  }
}
</style>
