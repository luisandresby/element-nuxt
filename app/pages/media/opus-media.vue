<template>
  <div class="opus-media-page">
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
      <el-row align="middle">
        <el-col :xs="24" :sm="24" :md="6" :lg="6" :xl="6">
          <div class="filter-left">
            <el-select
              v-model="cameraFilter"
              placeholder="Filtrar por cámaras"
              clearable
              size="small"
            >
              <el-option label="CAM1" value="cam1" />
              <el-option label="CAM2" value="cam2" />
              <el-option label="CAM3" value="cam3" />
            </el-select>
            <el-input
              v-model="mediaIds"
              placeholder="Buscar media Ids"
              clearable
              size="small"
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
            >
              <template #suffix>
                <el-icon class="input-icon"><FullScreen /></el-icon>
              </template>
            </el-input>
          </div>
        </el-col>

        <el-col :xs="24" :sm="24" :md="15" :lg="15" :xl="15">
          <div class="filter-center">
            <el-button-group size="small">
              <el-button :icon="List" />
              <el-button :icon="Grid" />
              <el-button :icon="Document" />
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
              />
              <template #fallback>
                <div style="width: 200px; height: 24px" />
              </template>
            </ClientOnly>
            <el-time-picker
              v-model="startTime"
              format="HH:mm"
              value-format="HH:mm"
              placeholder="11:00"
              :prefix-icon="Clock"
              size="small"
            />
            <span class="time-separator">a</span>
            <el-time-picker
              v-model="endTime"
              format="HH:mm"
              value-format="HH:mm"
              placeholder="17:00"
              :prefix-icon="Clock"
              size="small"
            />
            <el-switch v-model="hourRangeEnabled" size="small" />
            <span class="date-toggle-label">Buscar entre horas</span>
          </div>
        </el-col>

        <el-col :xs="24" :sm="24" :md="3" :lg="3" :xl="3">
          <div class="filter-right">
            <el-button type="primary" :icon="Search" size="small">
              Buscar
            </el-button>
          </div>
        </el-col>
      </el-row>
    </el-card>

    <!-- Main content area -->
    <div class="main-content">
      <el-row class="content-row" :gutter="0">
        <!-- Left: Video player + mini map -->
        <el-col :xs="24" :sm="24" :md="16" :lg="16" :xl="16" class="video-col">
          <el-card
            shadow="never"
            class="video-card"
            :body-style="{
              padding: 0,
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
            }"
          >
            <div class="video-player-wrapper">
              <el-tag size="small" class="video-timestamp-tag">
                2026-05-04 11:00:21
              </el-tag>
              <div class="video-player">
                <el-button
                  circle
                  size="large"
                  class="play-button"
                  :icon="VideoPlay"
                />
              </div>
              <div class="playback-controls">
                <el-button link :icon="Back" />
                <el-button link :icon="DArrowLeft" />
                <el-button
                  circle
                  type="primary"
                  size="small"
                  :icon="CaretRight"
                  class="play-ctrl"
                />
                <el-button link :icon="DArrowRight" />
                <el-button link :icon="Right" />
              </div>
              <el-progress
                :percentage="35"
                :show-text="false"
                :stroke-width="4"
                class="progress-bar"
              />
              <div class="video-time-row">
                <span class="time-left">{{ currentTime }}</span>
                <span class="time-right">11:30:21</span>
              </div>
            </div>

            <el-divider style="margin: 0" />
            <el-row :gutter="8" align="middle" class="video-meta">
              <el-col :xs="24" :sm="16" :md="16" :lg="18">
                <div class="meta-id">
                  296708 | OPPLACAS |
                  <el-icon :size="12"><VideoCamera /></el-icon> CAM1
                </div>
                <div class="meta-filename">
                  OPPLACAS_CAM1_35-05-04-11-01-09 40.4167 -3.7033
                </div>
              </el-col>
              <el-col :xs="24" :sm="8" :md="8" :lg="6">
                <div class="meta-actions">
                  <el-button link size="small" :icon="Star"
                    >Importante</el-button
                  >
                  <el-button link size="small" :icon="ChatDotRound" />
                </div>
              </el-col>
            </el-row>

            <el-divider style="margin: 0" />
            <el-row :gutter="0" class="map-strip">
              <el-col :xs="24" :sm="6" :md="6" :lg="5" class="map-strip-info">
                <div class="map-date">
                  <el-icon :size="12"><Calendar /></el-icon> 04/05/2026 11:00
                </div>
                <div class="map-duration">
                  <el-icon :size="12"><Clock /></el-icon> 00:10:08
                </div>
              </el-col>
              <el-col
                :xs="24"
                :sm="14"
                :md="15"
                :lg="17"
                class="map-strip-canvas"
              >
                <ClientOnly>
                  <LeafletMap class="mini-map" />
                  <template #fallback>
                    <div class="mini-map-fallback">
                      <el-icon :size="24" color="var(--el-color-primary)">
                        <Location />
                      </el-icon>
                    </div>
                  </template>
                </ClientOnly>
              </el-col>
              <el-col
                :xs="0"
                :sm="4"
                :md="3"
                :lg="2"
                class="map-strip-tools"
              >
                <el-button circle :icon="VideoCamera" size="small" />
                <el-button circle :icon="Location" size="small" />
              </el-col>
            </el-row>
          </el-card>
        </el-col>

        <!-- Right: results table -->
        <el-col :xs="24" :sm="24" :md="8" :lg="8" :xl="8" class="table-col">
          <el-card
            shadow="never"
            class="table-card"
            :body-style="{
              padding: 0,
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
            }"
          >
            <div class="table-header">
              <span class="table-header-text">
                Mostrando {{ rows.length }} resultados
              </span>
            </div>

            <div class="table-body">
              <el-table
                :data="rows"
                row-key="id"
                size="small"
                class="results-table"
                :header-cell-style="{
                  background: 'var(--el-fill-color-light)',
                  color: 'var(--el-text-color-secondary)',
                  fontWeight: '500',
                  fontSize: '11px',
                }"
              >
                <el-table-column prop="id" label="Id" width="80" />
                <el-table-column prop="nombre" label="Nombre" min-width="110">
                  <template #default="{ row }">
                    <span class="ellipsis">{{ row.nombre }}</span>
                  </template>
                </el-table-column>
                <el-table-column
                  prop="operacion"
                  label="Operación"
                  min-width="100"
                />
                <el-table-column prop="camara" label="Cámara" width="80" />
                <el-table-column
                  prop="duracion"
                  label="Duración"
                  width="90"
                />
                <el-table-column prop="fecha" label="Fecha" min-width="120" />
                <el-table-column label="Acciones" width="90" fixed="right">
                  <template #default="{ row }">
                    <el-button
                      link
                      type="success"
                      :icon="View"
                      @click="viewRow(row)"
                    />
                    <el-button
                      link
                      type="danger"
                      :icon="Delete"
                      @click="deleteRow(row)"
                    />
                  </template>
                </el-table-column>
              </el-table>

              <div class="group-footer">
                <el-icon :size="12"><Folder /></el-icon>
                <span>OPPLACAS</span>
              </div>
            </div>

            <div class="table-pagination">
              <span class="pagination-text">
                Filas resultados {{ rows.length }}
              </span>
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
  Folder,
  CopyDocument,
  FullScreen,
  Clock,
  List,
  Grid,
  Document,
  Search,
  VideoPlay,
  Back,
  DArrowLeft,
  CaretRight,
  DArrowRight,
  Right,
  VideoCamera,
  Calendar,
  Star,
  View,
  Delete,
  ChatDotRound,
  Location,
} from "@element-plus/icons-vue";

definePageMeta({ layout: "identifications" });

type TabName = "identificaciones" | "media";

const activeTab = ref<TabName>("media");
const cameraFilter = ref("");
const mediaIds = ref("");
const searchQuery = ref("");
const dateRange = ref<[string, string] | null>(["2026-05-04", "2026-05-04"]);
const startTime = ref("11:00");
const endTime = ref("17:00");
const hourRangeEnabled = ref(false);
const currentTime = ref("08/02/");

interface MediaRow {
  id: number;
  nombre: string;
  operacion: string;
  camara: string;
  duracion: string;
  fecha: string;
}

const rows = ref<MediaRow[]>([
  {
    id: 296708,
    nombre: "OPPLACAS_CAM1...",
    operacion: "OPPLACAS",
    camara: "CAM1",
    duracion: "00:10:08",
    fecha: "04/05/2026 11:00",
  },
]);

const viewRow = (row: MediaRow) => {
  ElMessage.success(`Reproduciendo ${row.id}`);
};

const deleteRow = async (row: MediaRow) => {
  try {
    await ElMessageBox.confirm(
      `¿Eliminar el registro ${row.id}?`,
      "Confirmar",
      {
        confirmButtonText: "Eliminar",
        cancelButtonText: "Cancelar",
        type: "warning",
      },
    );
    rows.value = rows.value.filter((r) => r.id !== row.id);
    ElMessage.success("Registro eliminado");
  } catch {
    /* cancel */
  }
};

import { ElMessage, ElMessageBox } from "element-plus";
</script>

<style scoped>
.opus-media-page {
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

.filter-card {
  border-radius: 0;
  border-left: none;
  border-right: none;
  border-top: none;
  background: var(--el-bg-color);
}

.filter-card :deep(.el-card__body) {
  padding: 10px 0;
}

.filter-left {
  display: flex;
  align-items: center;
  gap: 4px;
  padding-left: 12px;
}

.filter-left .el-select {
  width: 120px;
}

.filter-left .el-input {
  width: 110px;
}

.input-icon {
  color: var(--el-text-color-secondary);
  cursor: pointer;
}

.filter-center {
  display: flex;
  align-items: center;
  gap: 4px;
  flex-wrap: nowrap;
  justify-content: center;
}

.filter-center :deep(.el-date-picker) {
  width: 200px;
}

.filter-center :deep(.el-time-picker) {
  width: 90px;
}

.filter-center :deep(.el-button-group .el-button) {
  padding: 0 8px;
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

.filter-right {
  display: flex;
  justify-content: flex-end;
  padding-right: 12px;
}

.main-content {
  flex: 1;
  overflow: hidden;
  min-height: 0;
}

.content-row {
  height: 100%;
  flex-wrap: nowrap;
}

.video-col {
  height: 100%;
  display: flex;
  flex-direction: column;
}

.video-card {
  border-radius: 0;
  border: none;
  border-right: 1px solid var(--el-border-color-light);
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

.video-timestamp-tag {
  position: absolute;
  top: 8px;
  left: 8px;
  z-index: 2;
  background: var(--el-fill-color-dark);
  border-color: transparent;
  color: var(--el-text-color-primary);
  font-family: monospace;
}

.video-player {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
  min-height: 0;
  background: linear-gradient(
    180deg,
    rgba(40, 50, 70, 0.6),
    rgba(20, 30, 50, 0.9)
  );
}

.play-button {
  z-index: 2;
  background: rgba(255, 255, 255, 0.1);
  border-color: rgba(255, 255, 255, 0.3);
  color: #fff;
}

.playback-controls {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  padding: 6px 0;
  background: var(--el-fill-color);
}

.play-ctrl {
  width: 32px;
  height: 32px;
}

.progress-bar {
  margin: 0;
}

.progress-bar :deep(.el-progress-bar__outer) {
  border-radius: 0;
}

.video-time-row {
  display: flex;
  justify-content: space-between;
  padding: 4px 12px;
  font-size: 11px;
  font-family: monospace;
  color: var(--el-text-color-secondary);
  background: var(--el-fill-color);
}

.video-meta {
  padding: 8px 12px;
  font-size: 12px;
  flex-shrink: 0;
  margin: 0 !important;
}

.meta-id {
  color: var(--el-text-color-secondary);
  font-size: 11px;
}

.meta-filename {
  color: var(--el-text-color-primary);
  font-weight: 500;
  font-size: 13px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.meta-actions {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 4px;
}

.map-strip {
  flex-shrink: 0;
  background: var(--el-fill-color-darker);
  height: 100px;
  margin: 0 !important;
  flex-wrap: nowrap;
}

.map-strip-info {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 6px;
  padding: 0 12px;
  border-right: 1px solid var(--el-border-color-light);
  font-size: 11px;
  color: var(--el-text-color-secondary);
}

.map-date,
.map-duration {
  display: flex;
  align-items: center;
  gap: 4px;
}

.map-strip-canvas {
  position: relative;
  overflow: hidden;
}

.mini-map,
.mini-map-fallback {
  width: 100%;
  height: 100%;
  min-height: 0 !important;
}

.mini-map :deep(.leaflet-wrapper),
.mini-map :deep(.leaflet-map) {
  min-height: 0 !important;
  height: 100% !important;
}

.mini-map :deep(.leaflet-draw) {
  display: none;
}

.mini-map-fallback {
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--el-fill-color);
}

.map-strip-tools {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 4px;
  padding: 0 8px;
  border-left: 1px solid var(--el-border-color-light);
}

.map-strip-tools :deep(.el-button) {
  width: 26px;
  height: 26px;
}

/* Right column */
.table-col {
  height: 100%;
  display: flex;
  flex-direction: column;
}

.table-card {
  border-radius: 0;
  border: none;
  height: 100%;
}

.table-header {
  padding: 8px 12px;
  border-bottom: 1px solid var(--el-border-color-light);
  flex-shrink: 0;
  text-align: right;
}

.table-header-text {
  font-size: 11px;
  color: var(--el-text-color-secondary);
}

.table-body {
  flex: 1;
  overflow: auto;
  min-height: 0;
}

.results-table {
  --el-table-border-color: var(--el-border-color-lighter);
}

.results-table :deep(.el-table__cell) {
  font-size: 11px;
  padding: 8px 0;
}

.results-table :deep(.el-table__row) {
  background: rgba(64, 158, 255, 0.06);
}

.ellipsis {
  display: inline-block;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.group-footer {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 12px;
  background: var(--el-fill-color);
  border-bottom: 1px solid var(--el-border-color-lighter);
  font-size: 11px;
  color: var(--el-color-warning);
  font-weight: 500;
}

.table-pagination {
  padding: 8px 12px;
  border-top: 1px solid var(--el-border-color-light);
  text-align: right;
  flex-shrink: 0;
}

.pagination-text {
  font-size: 11px;
  color: var(--el-text-color-secondary);
}

/* Mobile (< sm = 768px): el-row/el-col handles stacking, only fix non-grid concerns */
@media (max-width: 767px) {
  .brand {
    display: none;
  }

  .top-tabs :deep(.el-tabs__item) {
    padding: 0 10px;
    font-size: 12px;
  }

  .content-row {
    flex-wrap: wrap;
  }

  .video-col,
  .table-col {
    height: auto;
  }

  .video-card {
    border-right: none;
    border-bottom: 1px solid var(--el-border-color-light);
  }

  .map-strip {
    height: auto;
    flex-wrap: wrap;
  }

  .map-strip-info {
    border-right: none;
    border-bottom: 1px solid var(--el-border-color-light);
    padding: 8px 12px;
  }

  .map-strip-canvas {
    height: 120px;
  }

  .meta-actions {
    justify-content: flex-start;
  }
}

@media (max-width: 480px) {
  .top-nav {
    padding: 0 8px;
    height: 36px;
  }

  .meta-filename {
    font-size: 11px;
    max-width: 200px;
  }
}
</style>
