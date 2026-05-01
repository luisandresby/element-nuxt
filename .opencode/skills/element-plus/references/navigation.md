# Navigation Components

Reference for Element Plus navigation components.

## Menu

```vue
<el-menu :default-active="activeIndex" mode="horizontal" @select="handleSelect">
  <el-menu-item index="1">Home</el-menu-item>
  <el-menu-item index="2">Products</el-menu-item>
  <el-sub-menu index="3">
    <template #title>Services</template>
    <el-menu-item index="3-1">Service A</el-menu-item>
    <el-menu-item index="3-2">Service B</el-menu-item>
  </el-sub-menu>
</el-menu>

<!-- Vertical sidebar menu -->
<el-menu
  :default-active="activeMenu"
  class="sidebar-menu"
  background-color="#545c64"
  text-color="#fff"
  active-text-color="#ffd04b"
  :collapse="isCollapse"
>
  <el-menu-item index="/dashboard">
    <el-icon><HomeFilled /></el-icon>
    <span>Dashboard</span>
  </el-menu-item>
  <el-sub-menu index="/users">
    <template #title>
      <el-icon><User /></el-icon>
      <span>Users</span>
    </template>
    <el-menu-item index="/users/list">User List</el-menu-item>
    <el-menu-item index="/users/roles">Roles</el-menu-item>
  </el-sub-menu>
</el-menu>
```

## Tabs

```vue
<el-tabs v-model="activeTab" type="card" @tab-click="handleClick">
  <el-tab-pane label="Tab 1" name="first">Content 1</el-tab-pane>
  <el-tab-pane label="Tab 2" name="second">Content 2</el-tab-pane>
  <el-tab-pane label="Tab 3" name="third">Content 3</el-tab-pane>
</el-tabs>

<!-- Closable tabs -->
<el-tabs v-model="editableTabsValue" type="card" editable @edit="handleTabsEdit">
  <el-tab-pane v-for="item in editableTabs" :key="item.name" :label="item.title" :name="item.name">
    {{ item.content }}
  </el-tab-pane>
</el-tabs>

<!-- Border card -->
<el-tabs type="border-card">
  <el-tab-pane label="Tab 1">Content 1</el-tab-pane>
  <el-tab-pane label="Tab 2">Content 2</el-tab-pane>
</el-tabs>
```

## Breadcrumb

```vue
<el-breadcrumb separator="/">
  <el-breadcrumb-item :to="{ path: '/' }">Home</el-breadcrumb-item>
  <el-breadcrumb-item><a href="/">Category</a></el-breadcrumb-item>
  <el-breadcrumb-item>Current Page</el-breadcrumb-item>
</el-breadcrumb>

<!-- With icon -->
<el-breadcrumb separator="/">
  <el-breadcrumb-item :to="{ path: '/' }">
    <el-icon><HomeFilled /></el-icon>
    <span>Home</span>
  </el-breadcrumb-item>
</el-breadcrumb>
```

## Dropdown

```vue
<el-dropdown @command="handleCommand">
  <span class="el-dropdown-link">
    Dropdown Menu<el-icon class="el-icon--right"><arrow-down /></el-icon>
  </span>
  <template #dropdown>
    <el-dropdown-menu>
      <el-dropdown-item command="a">Action 1</el-dropdown-item>
      <el-dropdown-item command="b">Action 2</el-dropdown-item>
      <el-dropdown-item command="c" disabled>Disabled</el-dropdown-item>
      <el-dropdown-item divided command="d">Divided Action</el-dropdown-item>
    </el-dropdown-menu>
  </template>
</el-dropdown>

<!-- With button -->
<el-dropdown split-button type="primary" @click="handleClick" @command="handleCommand">
  Main Action
  <template #dropdown>
    <el-dropdown-menu>
      <el-dropdown-item command="a">Option 1</el-dropdown-item>
      <el-dropdown-item command="b">Option 2</el-dropdown-item>
    </el-dropdown-menu>
  </template>
</el-dropdown>
```

## Steps

```vue
<el-steps :active="currentStep" finish-status="success">
  <el-step title="Step 1" description="Description 1" />
  <el-step title="Step 2" description="Description 2" />
  <el-step title="Step 3" description="Description 3" />
</el-steps>

<!-- With icons -->
<el-steps :active="1">
  <el-step title="Step 1" :icon="Edit" />
  <el-step title="Step 2" :icon="Share" />
  <el-step title="Step 3" :icon="Delete" />
</el-steps>

<!-- Vertical -->
<el-steps direction="vertical" :active="2">
  <el-step title="Step 1" description="Description" />
  <el-step title="Step 2" description="Description" />
  <el-step title="Step 3" description="Description" />
</el-steps>

<!-- Simple -->
<el-steps simple :active="1">
  <el-step title="Step 1" />
  <el-step title="Step 2" />
  <el-step title="Step 3" />
</el-steps>
```

## PageHeader

```vue
<el-page-header @back="goBack" content="Detail Page" />
<el-page-header @back="goBack">
  <template #content>
    <span>Custom Content</span>
  </template>
  <template #extra>
    <el-button>Operation</el-button>
  </template>
</el-page-header>
```

## Affix

```vue
<el-affix :offset="60">
  <el-button type="primary">Offset top 60px</el-button>
</el-affix>

<el-affix position="bottom" :offset="20">
  <el-button>Offset bottom 20px</el-button>
</el-affix>
```

## Anchor

```vue
<el-anchor :offset="100">
  <el-anchor-link href="#section1">Section 1</el-anchor-link>
  <el-anchor-link href="#section2">Section 2</el-anchor-link>
  <el-anchor-link href="#section3">
    Section 3
    <el-anchor-link href="#section3-1">Section 3-1</el-anchor-link>
  </el-anchor-link>
</el-anchor>
```

## Backtop

```vue
<el-backtop :right="100" :bottom="100" />
<el-backtop target=".page-container">
  <div style="height: 100%; width: 100%; background-color: #409eff; color: white; text-align: center; line-height: 40px;">
    UP
  </div>
</el-backtop>