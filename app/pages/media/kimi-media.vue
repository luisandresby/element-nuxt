<template>
  <div class="media-page">
    <!-- Top navigation tabs -->
    <div class="top-nav">
      <div class="top-nav-left">
        <el-icon :size="18" color="var(--el-color-primary)"
          ><FolderOpened
        /></el-icon>
        <span class="brand">OPPLACAS</span>
      </div>
      <el-tabs v-model="activeTab" class="top-tabs">
        <el-tab-pane label="Identificaciones" name="identificaciones" />
        <el-tab-pane label="Media" name="media" />
      </el-tabs>
      <div class="top-nav-right"></div>
    </div>

    <!-- Filter toolbar -->
    <el-card shadow="never" class="filter-card">
      <el-row align="middle" :gutter="8">
        <!-- Left group: filters -->
        <el-col :xs="24" :sm="24" :md="7" :lg="7">
          <div class="filter-group">
            <el-select
              v-model="cameraFilter"
              placeholder="Filtrar por cámaras"
              clearable
              size="small"
              class="filter-select"
            >
              <el-option label="CAM1" value="CAM1" />
              <el-option label="cam09" value="cam09" />
              <el-option label="cam01" value="cam01" />
              <el-option label="cam02" value="cam02" />
            </el-select>
            <el-input
              v-model="mediaIds"
              placeholder="Buscar media Ids"
              clearable
              size="small"
              class="filter-input"
            >
              <template #suffix>
                <el-icon class="input-icon"><CopyDocument /></el-icon>
              </template>
            </el-input>
            <el-input
              v-model="searchQuery"
              placeholder="Buscar"
              clearable
              size="small"
              class="filter-input"
            >
              <template #suffix>
                <el-icon class="input-icon"><FullScreen /></el-icon>
              </template>
            </el-input>
          </div>
        </el-col>

        <!-- Center group: time / date -->
        <el-col :xs="24" :sm="24" :md="12" :lg="12">
          <div class="filter-group-center">
            <el-button-group size="small">
              <el-button
                :type="timeRange === '6H' ? 'primary' : ''"
                @click="timeRange = '6H'"
                >6H</el-button
              >
              <el-button
                :type="timeRange === '12H' ? 'primary' : ''"
                @click="timeRange = '12H'"
                >12H</el-button
              >
              <el-button
                :type="timeRange === '1D' ? 'primary' : ''"
                @click="timeRange = '1D'"
                >1D</el-button
              >
              <el-button
                :type="timeRange === '1S' ? 'primary' : ''"
                @click="timeRange = '1S'"
                >1S</el-button
              >
            </el-button-group>

            <ClientOnly>
              <el-date-picker
                v-model="dateRange"
                type="daterange"
                range-separator="a"
                start-placeholder="04/05/2026"
                end-placeholder="04/05/2026"
                format="DD/MM/YYYY"
                value-format="YYYY-MM-DD"
                :prefix-icon="Calendar"
                size="small"
                class="filter-date"
              />
              <template #fallback>
                <div style="width: 170px; height: 24px" />
              </template>
            </ClientOnly>

            <el-time-picker
              v-model="startTime"
              format="HH:mm"
              value-format="HH:mm"
              placeholder="11:25"
              :prefix-icon="Clock"
              size="small"
              class="filter-time"
            />
            <span class="time-separator">a</span>
            <el-time-picker
              v-model="endTime"
              format="HH:mm"
              value-format="HH:mm"
              placeholder="17:25"
              :prefix-icon="Clock"
              size="small"
              class="filter-time"
            />

            <el-switch v-model="dateRangeEnabled" size="small" />
            <span class="date-toggle-label">Buscar entre fechas</span>
          </div>
        </el-col>

        <!-- Right group: actions -->
        <el-col :xs="24" :sm="24" :md="5" :lg="5">
          <div class="filter-group-right">
            <el-button-group size="small">
              <el-button :icon="List" />
              <el-button :icon="Refresh" />
              <el-button type="primary" :icon="Search">Buscar</el-button>
            </el-button-group>
          </div>
        </el-col>
      </el-row>
    </el-card>

    <!-- Main content area -->
    <div class="main-content">
      <el-row class="content-row" :gutter="0">
        <!-- Left: Video + Map -->
        <el-col
          :xs="24"
          :sm="24"
          :md="16"
          :lg="16"
          :xl="16"
          class="left-col"
        >
          <el-card
            shadow="never"
            class="left-card"
            :body-style="{
              padding: 0,
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
            }"
          >
            <!-- Video player -->
            <div class="video-player-wrapper">
              <div class="video-player">
                <img
                  src="https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=800&h=600&fit=crop"
                  class="video-image"
                  alt="camera feed"
                />
                <div class="video-overlay">
                  <el-button
                    circle
                    size="large"
                    class="play-button"
                    :icon="VideoPlay"
                  />
                </div>
              </div>
            </div>

            <!-- Video meta info -->
            <el-divider style="margin: 0" />
            <div class="video-meta">
              <div class="meta-left">
                <div class="meta-id">296758 | -</div>
                <div class="meta-filename">
                  OPPLACAS CAM1 26-05-04-11-01-00 40.4167 -3.7033
                </div>
                <div class="meta-desc">
                  <el-icon :size="12"><Calendar /></el-icon> 04/05/2026 11:55
                  <el-icon :size="12" style="margin-left: 12px"
                    ><Clock
                  /></el-icon>
                  00:15:59
                </div>
              </div>
              <div class="meta-right">
                <div class="meta-time">11:55:15</div>
                <div class="meta-actions">
                  <el-button link size="small" :icon="Star"
                    >Importante</el-button
                  >
                  <el-button
                    link
                    size="small"
                    type="primary"
                    :icon="Download"
                    >Descargar</el-button
                  >
                </div>
              </div>
            </div>

            <!-- Mini map -->
            <el-divider style="margin: 0" />
            <div class="mini-map-wrapper">
              <LeafletMap class="mini-map" />
            </div>
          </el-card>
        </el-col>

        <!-- Right: Results table -->
        <el-col
          :xs="24"
          :sm="24"
          :md="8"
          :lg="8"
          :xl="8"
          class="right-col"
        >
          <el-card
            shadow="never"
            class="right-card"
            :body-style="{
              padding: 0,
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
            }"
          >
            <div class="table-header">
              <span class="results-count">Mostrando 1 resultados</span>
            </div>
            <el-divider style="margin: 0" />
            <div class="table-wrapper">
              <el-table
                :data="results"
                stripe
                style="width: 100%"
                size="small"
                highlight-current-row
              >
                <el-table-column label="Id" min-width="55" align="center">
                  <template #default="{ row }">
                    <el-image
                      :src="row.thumbnail"
                      fit="cover"
                      class="result-thumb"
                      :preview-src-list="[row.thumbnail]"
                    />
                  </template>
                </el-table-column>
                <el-table-column
                  prop="id"
                  label="Nombre"
                  min-width="60"
                  show-overflow-tooltip
                />
                <el-table-column
                  prop="operation"
                  label="Operación"
                  min-width="70"
                  show-overflow-tooltip
                />
                <el-table-column
                  prop="camera"
                  label="Cámara"
                  min-width="55"
                  show-overflow-tooltip
                />
                <el-table-column
                  prop="duration"
                  label="Duración"
                  min-width="60"
                />
                <el-table-column prop="date" label="Fecha" min-width="70" />
                <el-table-column label="Acciones" min-width="55" align="center">
                  <template #default="{ row }">
                    <el-button link size="small" :icon="View" />
                    <el-button
                      link
                      size="small"
                      type="danger"
                      :icon="Delete"
                    />
                  </template>
                </el-table-column>
              </el-table>
            </div>
            <el-divider style="margin: 0" />
            <div class="table-footer">
              <el-tag size="small" effect="dark">OPPLACAS</el-tag>
              <div class="pagination-wrap">
                <span class="pagination-total">Total resultados 1</span>
                <el-button-group size="small">
                  <el-button :icon="ArrowLeft" />
                  <el-button>1</el-button>
                  <el-button :icon="ArrowRight" />
                </el-button-group>
              </div>
            </div>
          </el-card>
        </el-col>
      </el-row>
    </div>
  </div>
</template>

<script setup lang="ts">
import {
  FolderOpened,
  CopyDocument,
  FullScreen,
  Calendar,
  Clock,
  List,
  Refresh,
  Search,
  VideoPlay,
  Star,
  Download,
  View,
  Delete,
  ArrowLeft,
  ArrowRight,
} from "@element-plus/icons-vue";

definePageMeta({
  title: "Media",
  layout: "identifications",
});

type TimeRange = "6H" | "12H" | "1D" | "1S";
type TabName = "identificaciones" | "media";

const activeTab = ref<TabName>("media");
const cameraFilter = ref("");
const mediaIds = ref("");
const searchQuery = ref("");
const timeRange = ref<TimeRange>("6H");
const dateRange = ref<[string, string] | null>(["2026-05-04", "2026-05-04"]);
const startTime = ref("11:25");
const endTime = ref("17:25");
const dateRangeEnabled = ref(true);

interface MediaResult {
  thumbnail: string;
  id: string;
  name: string;
  operation: string;
  camera: string;
  duration: string;
  date: string;
}

const results = ref<MediaResult[]>([
  {
    thumbnail:
      "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=80&h=60&fit=crop",
    id: "296758",
    name: "OPPLACAS ...",
    operation: "OPPLACAS",
    camera: "CAM1",
    duration: "00:15:59",
    date: "04/05/2026\n11:55",
  },
]);
</script>

<style scoped>
.media-page {
  height: 100%;
  display: flex;
  flex-direction: column;
  background: var(--el-bg-color-page);
  overflow: hidden;
}

.top-nav {
  display: flex;
  align-items: center;
  border-bottom: 1px solid var(--el-border-color-light);
  padding: 0 16px;
  height: 40px;
  flex-shrink: 0;
  background: var(--el-bg-color);
}

.top-nav-left {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 120px;
}

.brand {
  font-size: 14px;
  font-weight: 600;
  color: var(--el-text-color-primary);
}

.top-tabs {
  flex: 1;
  display: flex;
  justify-content: center;
}

.top-tabs :deep(.el-tabs__header) {
  margin: 0;
  border-bottom: none;
}

.top-tabs :deep(.el-tabs__nav-wrap::after) {
  display: none;
}

.top-tabs :deep(.el-tabs__item) {
  height: 40px;
  line-height: 40px;
  padding: 0 16px;
  font-size: 13px;
}

.top-nav-right {
  min-width: 120px;
}

/* Filter toolbar */
.filter-card {
  border-radius: 0;
  border-left: none;
  border-right: none;
  border-top: none;
  background: var(--el-bg-color);
}

.filter-card :deep(.el-card__body) {
  padding: 8px 12px;
}

.filter-group {
  display: flex;
  align-items: center;
  gap: 4px;
}

.filter-select {
  width: 130px;
  flex-shrink: 0;
}

.filter-input {
  width: 110px;
}

.input-icon {
  color: var(--el-text-color-secondary);
  cursor: pointer;
}

.filter-group-center {
  display: flex;
  align-items: center;
  gap: 4px;
  flex-wrap: nowrap;
}

.filter-group-center :deep(.el-button-group .el-button) {
  padding: 0 8px;
}

.filter-date {
  width: 170px;
}

.filter-time {
  width: 70px;
}

.time-separator {
  font-size: 11px;
  color: var(--el-text-color-secondary);
  padding: 0 2px;
}

.date-toggle-label {
  font-size: 11px;
  color: var(--el-text-color-secondary);
  white-space: nowrap;
}

.filter-group-right {
  display: flex;
  justify-content: flex-end;
}

/* Main content */
.main-content {
  flex: 1;
  overflow: hidden;
  min-height: 0;
}

.content-row {
  height: 100%;
  flex-wrap: nowrap;
}

.left-col {
  height: 100%;
  display: flex;
  flex-direction: column;
}

.left-card {
  border-radius: 0;
  border: none;
  height: 100%;
}

.video-player-wrapper {
  position: relative;
  background: var(--el-fill-color-darker);
  flex: 1;
  display: flex;
  flex-direction: column;
  min-height: 0;
}

.video-player {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
  min-height: 0;
}

.video-image {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.video-overlay {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}

.play-button {
  z-index: 2;
  width: 48px;
  height: 48px;
}

.video-meta {
  display: flex;
  justify-content: space-between;
  padding: 10px 12px;
  font-size: 12px;
  flex-shrink: 0;
}

.meta-left {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.meta-id {
  color: var(--el-text-color-secondary);
}

.meta-filename {
  color: var(--el-text-color-primary);
  font-weight: 600;
  font-size: 13px;
}

.meta-desc {
  color: var(--el-text-color-secondary);
  font-size: 11px;
  margin-top: 2px;
}

.meta-right {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 2px;
}

.meta-time {
  color: var(--el-color-primary);
  font-size: 13px;
}

.meta-actions {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 2px;
  margin-top: 2px;
}

.mini-map-wrapper {
  height: 180px;
  flex-shrink: 0;
  overflow: hidden;
}

.mini-map {
  width: 100%;
  height: 100%;
}

.right-col {
  height: 100%;
  display: flex;
  flex-direction: column;
}

.right-card {
  border-radius: 0;
  border: none;
  border-left: 1px solid var(--el-border-color-light);
  height: 100%;
}

.table-header {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  padding: 8px 12px;
  flex-shrink: 0;
}

.results-count {
  font-size: 11px;
  color: var(--el-text-color-secondary);
}

.table-wrapper {
  flex: 1;
  min-height: 0;
  overflow: hidden;
}

.result-thumb {
  width: 48px;
  height: 36px;
  border-radius: 4px;
  overflow: hidden;
}

.table-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 12px;
  flex-shrink: 0;
}

.pagination-wrap {
  display: flex;
  align-items: center;
  gap: 8px;
}

.pagination-total {
  font-size: 11px;
  color: var(--el-text-color-secondary);
}

/* Responsive */
@media (max-width: 991px) {
  .filter-group,
  .filter-group-center {
    flex-wrap: wrap;
  }

  .filter-group-center {
    margin-top: 4px;
    margin-bottom: 4px;
  }

  .filter-group-right {
    justify-content: flex-start;
  }
}

@media (max-width: 767px) {
  .brand {
    display: none;
  }

  .top-tabs :deep(.el-tabs__item) {
    padding: 0 10px;
    font-size: 12px;
  }

  .content-row {
    flex-direction: column;
    height: auto;
  }

  .left-col,
  .right-col {
    height: auto;
    min-height: 300px;
  }

  .left-card,
  .right-card {
    height: auto;
  }

  .mini-map-wrapper {
    height: 200px;
  }

  .video-meta {
    flex-direction: column;
    gap: 8px;
  }

  .meta-right {
    align-items: flex-start;
    flex-direction: row;
    gap: 12px;
  }

  .meta-actions {
    flex-direction: row;
  }
}

@media (max-width: 480px) {
  .top-nav {
    padding: 0 8px;
    height: 36px;
  }

  .top-tabs :deep(.el-tabs__item) {
    padding: 0 8px;
    font-size: 11px;
  }

  .meta-filename {
    font-size: 11px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    max-width: 200px;
  }
}
</style>
