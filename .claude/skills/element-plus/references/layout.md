# Element Plus — Layout & Responsive Grid

Use Element Plus's grid (`el-row` / `el-col`) for responsive layouts instead of hand-rolled media queries. The 24-column grid handles breakpoints declaratively, which keeps templates readable and consistent with the rest of the design system.

When the grid does **not** fit (e.g., complex CSS Grid layouts, masonry, or pixel-perfect dashboards), fall back to plain CSS — the grid is a default, not a religion.

## Breakpoints

| Prop | Range | Typical use |
|------|-------|-------------|
| `:xs` | < 768px | mobile |
| `:sm` | ≥ 768px | tablet portrait |
| `:md` | ≥ 992px | tablet landscape / small desktop |
| `:lg` | ≥ 1200px | desktop |
| `:xl` | ≥ 1920px | large desktop |

Spans must total 24 per row.

## Common patterns

### Sidebar + main

```vue
<el-row :gutter="16">
  <el-col :xs="24" :md="8">Sidebar</el-col>
  <el-col :xs="24" :md="16">Main</el-col>
</el-row>
```

On mobile each column is full-width and stacks; from `md` up they sit side-by-side.

### Filter toolbar (left controls / center range / right action)

```vue
<el-card shadow="never">
  <el-row align="middle" :gutter="8">
    <el-col :xs="24" :sm="24" :md="10">
      <el-input v-model="query" placeholder="Search" size="small" />
    </el-col>
    <el-col :xs="24" :sm="24" :md="10">
      <el-date-picker v-model="range" type="daterange" size="small" />
    </el-col>
    <el-col :xs="24" :sm="24" :md="4">
      <el-button type="primary" size="small" :icon="Search">Buscar</el-button>
    </el-col>
  </el-row>
</el-card>
```

### Full-height split view (table left / detail right)

The trick here is making the row stretch to the parent's full height. Element Plus grid is built on flexbox, so this works once the parents declare their height too.

```vue
<template>
  <div class="page">
    <div class="main">
      <el-row class="content" :gutter="0">
        <el-col :xs="24" :md="10" class="col">
          <el-card shadow="never" class="card">List</el-card>
        </el-col>
        <el-col :xs="24" :md="14" class="col">
          <el-card shadow="never" class="card">Detail / Map</el-card>
        </el-col>
      </el-row>
    </div>
  </div>
</template>

<style scoped>
.page    { height: 100%; display: flex; flex-direction: column; overflow: hidden; }
.main    { flex: 1; min-height: 0; overflow: hidden; }
.content { height: 100%; }
.col     { height: 100%; display: flex; flex-direction: column; }
.card    { height: 100%; border-radius: 0; border: none; }

/* Mobile: stack and let height grow naturally */
@media (max-width: 767px) {
  .content { height: auto; flex-direction: column; }
  .col     { height: auto; min-height: 300px; }
  .card    { height: auto; }
}
</style>
```

`min-height: 0` on `.main` is the magic that lets the inner row shrink below its content size — without it, a tall child would overflow and break the split.

## Rules of thumb

- `el-col` must be a direct child of `el-row`.
- `:gutter` lives on the row and adds horizontal padding to every col.
- `align="middle"` on the row vertically centers its cols.
- Common stack-then-side-by-side pattern: `:xs="24" :md="12"`.
- Spans per row should sum to 24; if they don't, the grid will wrap (which is sometimes what you want).
- Avoid mixing `el-row` with custom flex on the same level — pick one model per layer to keep the cascade predictable.
