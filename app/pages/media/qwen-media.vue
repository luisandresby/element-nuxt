<template>
  <div class="media-page">
    <!-- Top navigation -->
    <div class="top-nav">
      <div class="top-nav-left">
        <el-icon :size="16" color="var(--el-color-primary)"><FolderOpened /></el-icon>
        <span class="brand">OPPLACAS</span>
      </div>
      <el-tabs v-model="activeTab" class="top-tabs">
        <el-tab-pane label="Identificaciones" name="identificaciones" />
        <el-tab-pane label="Media" name="media" />
      </el-tabs>
    </div>

    <!-- Filter toolbar -->
    <el-card shadow="never" class="filter-card">
      <el-row align="middle" :gutter="8">
        <el-col :xs="12" :sm="8" :md="3">
          <el-select v-model="cameraFilter" placeholder="Filtrar por cámaras" clearable size="small" class="w-100">
            <el-option label="CAM1" value="CAM1" />
            <el-option label="cam09" value="cam09" />
          </el-select>
        </el-col>
        <el-col :xs="12" :sm="8" :md="3">
          <el-input v-model="mediaIds" placeholder="Buscar media Ids" clearable size="small">
            <template #suffix><el-icon class="input-icon"><CopyDocument /></el-icon></template>
          </el-input>
        </el-col>
        <el-col :xs="12" :sm="8" :md="3">
          <el-input v-model="searchQuery" placeholder="Buscar" clearable size="small">
            <template #suffix><el-icon class="input-icon"><FullScreen /></el-icon></template>
          </el-input>
        </el-col>
        <el-col :xs="12" :sm="12" :md="4">
          <el-button-group size="small" class="w-100">
            <el-button :type="timeRange === '6H' ? 'primary' : ''" @click="timeRange = '6H'">6H</el-button>
            <el-button :type="timeRange === '12H' ? 'primary' : ''" @click="timeRange = '12H'">12H</el-button>
            <el-button :type="timeRange === '1D' ? 'primary' : ''" @click="timeRange = '1D'">1D</el-button>
            <el-button :type="timeRange === '1S' ? 'primary' : ''" @click="timeRange = '1S'">1S</el-button>
          </el-button-group>
        </el-col>
        <el-col :xs="24" :sm="12" :md="5">
          <ClientOnly>
            <el-date-picker v-model="dateRange" type="daterange" range-separator="a" start-placeholder="04/05/2026" end-placeholder="04/05/2026" format="DD/MM/YYYY" value-format="YYYY-MM-DD" :prefix-icon="Calendar" size="small" class="w-100" />
            <template #fallback><div style="width:100%;height:24px" /></template>
          </ClientOnly>
        </el-col>
        <el-col :xs="11" :sm="5" :md="2">
          <el-time-picker v-model="startTime" format="HH:mm" value-format="HH:mm" placeholder="11:25" :prefix-icon="Clock" size="small" class="w-100" />
        </el-col>
        <el-col :xs="0" :sm="1" :md="1" class="sep-col"><span class="time-separator">a</span></el-col>
        <el-col :xs="11" :sm="5" :md="2">
          <el-time-picker v-model="endTime" format="HH:mm" value-format="HH:mm" placeholder="17:25" :prefix-icon="Clock" size="small" class="w-100" />
        </el-col>
      </el-row>
      <el-row align="middle" :gutter="8" class="filter-row-bottom">
        <el-col :xs="12" :sm="12" :md="6">
          <div class="switch-group">
            <el-switch v-model="dateRangeEnabled" size="small" />
            <span class="date-toggle-label">Buscar entre fechas</span>
          </div>
        </el-col>
        <el-col :xs="12" :sm="12" :md="4" class="actions-col">
          <el-button-group size="small">
            <el-button :icon="List" />
            <el-button :icon="Refresh" />
          </el-button-group>
          <el-button type="primary" size="small" :icon="Search">Buscar</el-button>
        </el-col>
      </el-row>
    </el-card>

    <!-- Main content -->
    <div class="main-content">
      <el-row class="content-row" :gutter="0">
        <!-- Left: Video + Map -->
        <el-col :xs="24" :sm="24" :md="16" :lg="16" class="left-col">
          <el-card shadow="never" class="left-card" :body-style="{ padding: 0, height: '100%', display: 'flex', flexDirection: 'column' }">
            <div class="video-player-wrapper">
              <div class="video-player">
                <img src="https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=800&h=600&fit=crop" class="video-image" alt="camera feed" />
                <div class="video-overlay">
                  <el-button circle size="large" class="play-button" :icon="VideoPlay" />
                </div>
              </div>
            </div>
            <el-divider style="margin: 0" />
            <el-row align="middle" :gutter="12" class="video-meta">
              <el-col :xs="24" :md="16">
                <div class="meta-left">
                  <div class="meta-id">296758 | -</div>
                  <div class="meta-filename">OPPLACAS CAM1 26-05-04-11-01-00 40.4167 -3.7033</div>
                  <div class="meta-desc">
                    <el-icon :size="12"><Calendar /></el-icon> 04/05/2026 11:55
                    <el-icon :size="12" style="margin-left: 12px"><Clock /></el-icon> 00:15:59
                  </div>
                </div>
              </el-col>
              <el-col :xs="24" :md="8">
                <div class="meta-right">
                  <div class="meta-time">11:55:15</div>
                  <div class="meta-actions">
                    <el-button link size="small" :icon="Star">Importante</el-button>
                    <el-button link size="small" type="primary" :icon="Download">Descargar</el-button>
                  </div>
                </div>
              </el-col>
            </el-row>
            <el-divider style="margin: 0" />
            <div class="mini-map-wrapper">
              <LeafletMap class="mini-map" />
            </div>
          </el-card>
        </el-col>

        <!-- Right: Table -->
        <el-col :xs="24" :sm="24" :md="8" :lg="8" class="right-col">
          <el-card shadow="never" class="right-card" :body-style="{ padding: 0, height: '100%', display: 'flex', flexDirection: 'column' }">
            <div class="table-header">
              <span class="results-count">Mostrando 1 resultados</span>
            </div>
            <el-scrollbar class="table-scroll">
              <el-table :data="results" stripe style="width: 100%" size="small" highlight-current-row :header-cell-style="{ background: 'var(--el-fill-color-light)', color: 'var(--el-text-color-secondary)', fontWeight: '500', fontSize: '11px' }">
                <el-table-column label="Id" width="70" align="center">
                  <template #default="{ row }">
                    <el-image :src="row.thumbnail" fit="cover" class="result-thumb" :preview-src-list="[row.thumbnail]" />
                  </template>
                </el-table-column>
                <el-table-column prop="id" label="Nombre" width="80" show-overflow-tooltip />
                <el-table-column prop="operation" label="Operación" width="90" show-overflow-tooltip />
                <el-table-column prop="camera" label="Cámara" width="70" show-overflow-tooltip />
                <el-table-column prop="duration" label="Duración" width="75" />
                <el-table-column prop="date" label="Fecha" min-width="100" />
                <el-table-column label="Acciones" width="80" align="center" fixed="right">
                  <template #default="{ row }">
                    <el-button link size="small" :icon="View" />
                    <el-button link size="small" type="danger" :icon="Delete" />
                  </template>
                </el-table-column>
              </el-table>
            </el-scrollbar>
            <div class="table-footer">
              <el-tag size="small" type="primary">OPPLACAS</el-tag>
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
import { FolderOpened, CopyDocument, FullScreen, Calendar, Clock, List, Refresh, Search, VideoPlay, Star, Download, View, Delete, ArrowLeft, ArrowRight } from "@element-plus/icons-vue";

definePageMeta({ title: "Media", layout: "identifications" });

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
  operation: string;
  camera: string;
  duration: string;
  date: string;
}

const results = ref<MediaResult[]>([
  {
    thumbnail: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=80&h=60&fit=crop",
    id: "296758",
    operation: "OPPLACAS",
    camera: "CAM1",
    duration: "00:15:59",
    date: "04/05/2026 11:55",
  },
]);
</script>

<style scoped>
.w-100 { width: 100%; }

.media-page { height: 100%; display: flex; flex-direction: column; background: var(--el-bg-color-page); overflow: hidden; }

.top-nav { display: flex; align-items: center; border-bottom: 1px solid var(--el-border-color-light); padding: 0 16px; height: 36px; flex-shrink: 0; background: var(--el-bg-color); gap: 16px; }
.top-nav-left { display: flex; align-items: center; gap: 6px; }
.brand { font-size: 13px; font-weight: 600; color: var(--el-text-color-primary); }
.top-tabs { flex: none; }
.top-tabs :deep(.el-tabs__header) { margin: 0; border-bottom: none; }
.top-tabs :deep(.el-tabs__nav-wrap::after) { display: none; }
.top-tabs :deep(.el-tabs__item) { height: 36px; line-height: 36px; padding: 0 12px; font-size: 12px; }

.filter-card { border-radius: 0; border-left: none; border-right: none; border-top: none; background: var(--el-bg-color); }
.filter-card :deep(.el-card__body) { padding: 8px 12px; }
.filter-row-bottom { margin-top: 8px; }
.input-icon { color: var(--el-text-color-secondary); cursor: pointer; }
.time-separator { font-size: 11px; color: var(--el-text-color-secondary); }
.date-toggle-label { font-size: 11px; color: var(--el-text-color-secondary); white-space: nowrap; margin-left: 6px; }
.switch-group { display: flex; align-items: center; }
.sep-col { display: flex; align-items: center; justify-content: center; }
.actions-col { display: flex; align-items: center; gap: 8px; }

.main-content { flex: 1; overflow: hidden; min-height: 0; }
.content-row { height: 100%; flex-wrap: nowrap; }

.left-col { height: 100%; display: flex; flex-direction: column; }
.left-card { border-radius: 0; border: none; height: 100%; }

.video-player-wrapper { position: relative; background: var(--el-fill-color-darker); flex: 1; display: flex; flex-direction: column; min-height: 0; }
.video-player { flex: 1; display: flex; align-items: center; justify-content: center; position: relative; overflow: hidden; min-height: 0; }
.video-image { width: 100%; height: 100%; object-fit: contain; }
.video-overlay { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; }
.play-button { z-index: 2; width: 48px; height: 48px; }

.video-meta { padding: 8px 12px; font-size: 12px; flex-shrink: 0; }
.meta-left { display: flex; flex-direction: column; gap: 2px; }
.meta-id { color: var(--el-text-color-secondary); font-size: 11px; }
.meta-filename { color: var(--el-text-color-primary); font-weight: 600; font-size: 13px; }
.meta-desc { color: var(--el-text-color-secondary); font-size: 11px; margin-top: 2px; }
.meta-right { display: flex; flex-direction: column; align-items: flex-end; gap: 2px; }
.meta-time { color: var(--el-color-primary); font-size: 13px; }
.meta-actions { display: flex; flex-direction: column; align-items: flex-end; gap: 2px; margin-top: 2px; }

.mini-map-wrapper { height: 160px; flex-shrink: 0; overflow: hidden; }
.mini-map { width: 100%; height: 100%; }

.right-col { height: 100%; display: flex; flex-direction: column; }
.right-card { border-radius: 0; border: none; border-left: 1px solid var(--el-border-color-light); height: 100%; }

.table-header { display: flex; align-items: center; justify-content: flex-end; padding: 6px 12px; flex-shrink: 0; background: var(--el-fill-color-light); border-bottom: 1px solid var(--el-border-color-light); }
.results-count { font-size: 11px; color: var(--el-text-color-secondary); }
.table-scroll { flex: 1; min-height: 0; }
.result-thumb { width: 48px; height: 36px; border-radius: 4px; overflow: hidden; }
.table-footer { display: flex; align-items: center; justify-content: space-between; padding: 6px 12px; flex-shrink: 0; border-top: 1px solid var(--el-border-color-light); background: var(--el-fill-color-light); }
.pagination-wrap { display: flex; align-items: center; gap: 8px; }
.pagination-total { font-size: 11px; color: var(--el-text-color-secondary); }
</style>
