<template>
  <div class="maps-page">
    <!-- Filter toolbar -->
    <el-card shadow="never" class="filter-card">
      <el-row align="middle" :gutter="8">
        <el-col :xs="24" :sm="24" :md="10" :lg="10" :xl="10">
          <div class="filter-left">
            <span class="filter-label">Tipo de Búsqueda</span>
            <el-select v-model="searchType" size="small" style="width: 110px">
              <el-option label="Global" value="Global" />
              <el-option label="Paso" value="Paso" />
              <el-option label="Ruta" value="Ruta" />
              <el-option label="Convoy" value="Convoy" />
              <el-option label="Rutina" value="Rutina" />
            </el-select>
            <el-input
              v-model="searchQuery"
              placeholder="Buscar operaciones"
              clearable
              size="small"
            >
              <template #prefix>
                <el-icon><Search /></el-icon>
              </template>
            </el-input>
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
          </div>
        </el-col>

        <el-col :xs="24" :sm="24" :md="10" :lg="10" :xl="10">
          <div class="filter-center">
            <el-date-picker
              v-model="dateRange"
              type="daterange"
              range-separator="a"
              start-placeholder="24/04/2026"
              end-placeholder="01/05/2026"
              format="DD/MM/YYYY"
              value-format="YYYY-MM-DD"
              :prefix-icon="Calendar"
              size="small"
            />
            <el-time-picker
              v-model="startTime"
              format="HH:mm"
              value-format="HH:mm"
              placeholder="00:00"
              :prefix-icon="Clock"
              size="small"
            />
            <el-time-picker
              v-model="endTime"
              format="HH:mm"
              value-format="HH:mm"
              placeholder="23:59"
              :prefix-icon="Clock"
              size="small"
            />
            <el-switch v-model="dateRangeEnabled" size="small" />
            <span class="date-toggle-label">Buscar entre fechas</span>
          </div>
        </el-col>

        <el-col :xs="24" :sm="24" :md="4" :lg="4" :xl="4">
          <div class="filter-right">
            <el-button-group size="small">
              <el-button :icon="Menu" />
              <el-button :icon="Document" />
              <el-button type="primary" :icon="Search">Buscar</el-button>
            </el-button-group>
          </div>
        </el-col>
      </el-row>
    </el-card>

    <!-- Main content area -->
    <div class="main-content">
      <el-row class="content-row" :gutter="0">
        <!-- Left: Results table -->
        <el-col :xs="24" :sm="24" :md="10" :lg="10" :xl="10" class="table-col">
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
              <span class="results-count">
                Mostrando 100 resultados / 0157 en total
              </span>
              <div class="table-actions">
                <el-tabs class="demo-tabs">
                  <el-tab-pane label="Lista" name="list">
                    <el-scrollbar class="table-scroll">
                      <el-table
                        :data="results"
                        stripe
                        style="width: 100%"
                        size="small"
                        :show-header="false"
                        row-key="id"
                      >
                        <el-table-column
                          label="Identificaciones"
                          min-width="160"
                        >
                          <template #default="{ row }">
                            <div class="identification-cell">
                              <el-tag size="small" effect="dark" type="info">
                                {{ row.identificationType }}
                              </el-tag>
                              <div v-if="row.tags.length" class="tag-row">
                                <el-tag
                                  v-for="(tag, i) in row.tags"
                                  :key="`${row.id}-${i}`"
                                  size="small"
                                  effect="dark"
                                  class="id-tag"
                                >
                                  {{ tag }}
                                </el-tag>
                              </div>
                            </div>
                          </template>
                        </el-table-column>
                        <el-table-column
                          prop="name"
                          label="Nombre"
                          width="100"
                        />
                        <el-table-column
                          prop="operation"
                          label="Operación / Cámara"
                          width="140"
                        />
                        <el-table-column
                          prop="startTime"
                          label="Inicio"
                          width="140"
                        />
                      </el-table>
                    </el-scrollbar>
                  </el-tab-pane>
                  <el-tab-pane label="Guión" name="guion">Guión</el-tab-pane>
                </el-tabs>

                <el-button size="small" :icon="Sort" />
              </div>
            </div>
            <el-divider style="margin: 0" />
          </el-card>
        </el-col>

        <!-- Right: Map -->
        <el-col :xs="24" :sm="24" :md="14" :lg="14" :xl="14" class="map-col">
          <el-card
            shadow="never"
            class="map-card"
            :body-style="{
              padding: 0,
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
            }"
          >
            <div class="map-toolbar">
              <div class="map-tools">
                <el-button-group size="small">
                  <el-button :icon="Plus" @click="leafletMap?.zoomIn()" />
                  <el-button :icon="Minus" @click="leafletMap?.zoomOut()" />
                </el-button-group>
              </div>
              <el-input
                v-model="mapSearch"
                placeholder="Buscar dirección..."
                size="small"
                style="width: 220px"
                clearable
              >
                <template #suffix>
                  <el-icon><Search /></el-icon>
                </template>
              </el-input>
            </div>
            <el-divider style="margin: 0" />
            <ClientOnly>
              <LeafletMap ref="leafletMap" class="map-container" />
              <template #fallback>
                <div class="map-container map-fallback" />
              </template>
            </ClientOnly>
            <div class="map-footer">
              <el-text size="small">Mostrando 1/3 dispositivos</el-text>
            </div>
          </el-card>
        </el-col>
      </el-row>
    </div>

    <!-- Timeline bar -->
    <el-card
      shadow="never"
      class="timeline-card"
      :body-style="{
        padding: '10px 16px',
        display: 'flex',
        alignItems: 'center',
      }"
    >
      <el-text size="small" style="white-space: nowrap; margin-right: 16px">
        (0) minutos al objetivo
      </el-text>
      <el-slider v-model="timelineValue" :min="0" :max="100" style="flex: 1" />
    </el-card>
  </div>
</template>

<script setup lang="ts">
import {
  Search,
  Calendar,
  Clock,
  Menu,
  Document,
  List,
  Sort,
  Plus,
  Minus,
} from "@element-plus/icons-vue";

definePageMeta({
  title: "Maps",
  layout: "identifications",
});

const leafletMap = ref<{ zoomIn: () => void; zoomOut: () => void } | null>(
  null,
);

const searchType = ref("Global");
const searchQuery = ref("");
const timeRange = ref("1S");
const dateRange = ref<[string, string] | null>(null);
const startTime = ref("00:00");
const endTime = ref("23:59");
const dateRangeEnabled = ref(false);
const viewMode = ref<"Lista" | "Guión">("Lista");
const mapSearch = ref("");
const timelineValue = ref(0);

interface Result {
  id: number;
  identificationType: string;
  tags: string[];
  name: string;
  operation: string;
  startTime: string;
}

const results = ref<Result[]>([
  {
    id: 1,
    identificationType: "Person",
    tags: [
      "Desconocido",
      "Hombre",
      "Adult",
      "Unknown",
      "Unknown",
      "No",
      "Unknown",
      "Unknown",
    ],
    name: "unknown",
    operation: "OPTEST / cam05",
    startTime: "30/04/2026 10:24",
  },
  {
    id: 2,
    identificationType: "Person",
    tags: [
      "Desconocido",
      "Hombre",
      "Adult",
      "Unknown",
      "Unknown",
      "No",
      "Unknown",
      "Unknown",
    ],
    name: "unknown",
    operation: "OPTEST / cam05",
    startTime: "30/04/2026 10:15",
  },
  {
    id: 3,
    identificationType: "Person",
    tags: [],
    name: "Person",
    operation: "OPTEST / cam05",
    startTime: "30/04/2026 10:10",
  },
  {
    id: 4,
    identificationType: "Person",
    tags: [],
    name: "Person",
    operation: "OPTEST / cam05",
    startTime: "30/04/2026 10:08",
  },
  {
    id: 5,
    identificationType: "Person",
    tags: [],
    name: "Person",
    operation: "OPTEST / cam05",
    startTime: "30/04/2026 10:06",
  },
  {
    id: 6,
    identificationType: "Person",
    tags: [],
    name: "Person",
    operation: "OPTEST / cam05",
    startTime: "30/04/2026 10:04",
  },
  {
    id: 7,
    identificationType: "Person",
    tags: [],
    name: "Person",
    operation: "OPTEST / cam05",
    startTime: "30/04/2026 10:02",
  },
  {
    id: 8,
    identificationType: "Person",
    tags: [],
    name: "Person",
    operation: "OPTEST / cam05",
    startTime: "30/04/2026 10:00",
  },
  {
    id: 9,
    identificationType: "Person",
    tags: [],
    name: "Person",
    operation: "OPTEST / cam05",
    startTime: "30/04/2026 09:56",
  },
  {
    id: 10,
    identificationType: "Person",
    tags: [],
    name: "Person",
    operation: "OPTEST / cam05",
    startTime: "30/04/2026 09:52",
  },
  {
    id: 11,
    identificationType: "Person",
    tags: [],
    name: "Person",
    operation: "OPTEST / cam05",
    startTime: "30/04/2026 09:48",
  },
  {
    id: 12,
    identificationType: "Person",
    tags: [],
    name: "Person",
    operation: "OPTEST / cam05",
    startTime: "30/04/2026 09:44",
  },
  {
    id: 13,
    identificationType: "Person",
    tags: [],
    name: "Person",
    operation: "OPTEST / cam05",
    startTime: "30/04/2026 09:40",
  },
  {
    id: 14,
    identificationType: "Person",
    tags: [],
    name: "Person",
    operation: "OPTEST / cam05",
    startTime: "30/04/2026 09:36",
  },
  {
    id: 15,
    identificationType: "Person",
    tags: [],
    name: "Person",
    operation: "OPTEST / cam05",
    startTime: "30/04/2026 09:32",
  },
  {
    id: 16,
    identificationType: "Person",
    tags: [],
    name: "Person",
    operation: "OPTEST / cam05",
    startTime: "30/04/2026 09:28",
  },
  {
    id: 17,
    identificationType: "Person",
    tags: [],
    name: "Person",
    operation: "OPTEST / cam05",
    startTime: "30/04/2026 09:24",
  },
  {
    id: 18,
    identificationType: "Person",
    tags: [],
    name: "Person",
    operation: "OPTEST / cam05",
    startTime: "30/04/2026 09:20",
  },
]);
</script>

<style scoped>
.maps-page {
  height: 100%;
  display: flex;
  flex-direction: column;
  background: var(--el-bg-color-page);
  overflow: hidden;
}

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

.filter-left {
  display: flex;
  align-items: center;
  gap: 8px;
}

.filter-label {
  font-size: 11px;
  color: var(--el-text-color-secondary);
  white-space: nowrap;
}

.filter-left .el-select {
  width: 110px;
}

.filter-left .el-input {
  width: 180px;
}

.filter-center {
  display: flex;
  align-items: center;
  gap: 4px;
  flex-wrap: nowrap;
}

.filter-center :deep(.el-date-picker) {
  width: 170px;
}

.filter-center :deep(.el-time-picker) {
  width: 65px;
}

.date-toggle-label {
  font-size: 11px;
  color: var(--el-text-color-secondary);
  white-space: nowrap;
}

.filter-right {
  display: flex;
  justify-content: flex-end;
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
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 12px;
  flex-shrink: 0;
}

.results-count {
  font-size: 11px;
  color: var(--el-text-color-secondary);
}

.table-actions {
  display: flex;
  align-items: center;
  gap: 4px;
}

.table-scroll {
  flex: 1;
  min-height: 0;
}

.identification-cell {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.tag-row {
  display: flex;
  flex-wrap: wrap;
  gap: 3px;
}

.id-tag {
  font-size: 10px;
}

.map-col {
  height: 100%;
  display: flex;
  flex-direction: column;
}

.map-card {
  border-radius: 0;
  border: none;
  border-left: 1px solid var(--el-border-color-light);
  height: 100%;
}

.map-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 12px;
  flex-shrink: 0;
}

.map-tools {
  display: flex;
  align-items: center;
  gap: 8px;
}

.map-toolbar-label {
  font-size: 11px;
  color: var(--el-text-color-secondary);
}

.map-container {
  flex: 1;
  position: relative;
  overflow: hidden;
  min-height: 300px;
}

.map-fallback {
  background: var(--el-fill-color-darker);
}

.map-footer {
  padding: 4px 12px;
  text-align: right;
  flex-shrink: 0;
  background: var(--el-fill-color-lighter);
}

.timeline-card {
  border-radius: 0;
  border: none;
  border-top: 1px solid var(--el-border-color-light);
  flex-shrink: 0;
  background: var(--el-bg-color);
}

@media (max-width: 767px) {
  .content-row {
    height: auto;
    flex-direction: column;
  }

  .table-col,
  .map-col {
    height: auto;
    min-height: 300px;
  }

  .table-card,
  .map-card {
    height: auto;
  }

  .table-scroll {
    max-height: 400px;
  }

  .map-container {
    min-height: 300px;
    height: 400px;
  }

  .filter-card :deep(.el-card__body) {
    padding: 8px;
  }

  .filter-left {
    width: 100%;
    flex-wrap: wrap;
  }

  .filter-left .el-select,
  .filter-left .el-input {
    flex: 1;
    min-width: 100px;
  }

  .filter-center {
    width: 100%;
    flex-wrap: wrap;
  }

  .filter-center :deep(.el-date-picker),
  .filter-center :deep(.el-time-picker) {
    width: 100% !important;
  }

  .filter-right {
    justify-content: flex-start;
  }

  .map-toolbar {
    flex-direction: column;
    gap: 8px;
    align-items: stretch;
  }

  .map-tools {
    justify-content: center;
  }

  .map-toolbar :deep(.el-input) {
    width: 100% !important;
  }
}

@media (max-width: 480px) {
  .results-count {
    font-size: 10px;
  }

  .table-col,
  .map-col {
    min-height: 250px;
  }

  .map-container {
    height: 300px;
  }
}
</style>
