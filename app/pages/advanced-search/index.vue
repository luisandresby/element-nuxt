<template>
  <div class="advanced-search-page">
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
              <span class="results-count"
                >Mostrando 300 resultados / 2157 en total</span
              >
              <div class="table-actions">
                <el-button-group size="small">
                  <el-button
                    :type="viewMode === 'Lista' ? 'primary' : ''"
                    :icon="List"
                    >Lista</el-button
                  >
                  <el-button
                    :type="viewMode === 'Guión' ? 'primary' : ''"
                    :icon="Document"
                    >Guión</el-button
                  >
                </el-button-group>
                <el-button size="small" :icon="Sort" />
              </div>
            </div>
            <el-divider style="margin: 0" />
            <el-scrollbar class="table-scroll">
              <el-table
                :data="results"
                stripe
                style="width: 100%"
                size="small"
                :show-header="false"
              >
                <el-table-column label="Identificaciones" min-width="160">
                  <template #default="{ row }">
                    <div class="identification-cell">
                      <el-tag size="small" effect="dark" type="info">{{
                        row.identificationType
                      }}</el-tag>
                      <div v-if="row.tags.length" class="tag-row">
                        <el-tag
                          v-for="tag in row.tags"
                          :key="tag"
                          size="small"
                          effect="dark"
                          :type="getTagType(tag)"
                          class="id-tag"
                        >
                          {{ tag }}
                        </el-tag>
                      </div>
                    </div>
                  </template>
                </el-table-column>
                <el-table-column prop="name" label="Nombre" width="100" />
                <el-table-column
                  prop="operation"
                  label="Operación / Cámara"
                  width="140"
                />
                <el-table-column prop="startTime" label="Inicio" width="140" />
              </el-table>
            </el-scrollbar>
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
                  <el-button :icon="Plus" />
                  <el-button :icon="Minus" />
                </el-button-group>
                <el-button-group size="small">
                  <el-button :icon="Pointer" />
                  <el-button :icon="Crop" />
                  <el-button :icon="CircleCheckFilled" />
                </el-button-group>
                <el-button-group size="small">
                  <el-button :icon="Edit" />
                  <el-button :icon="Delete" />
                </el-button-group>
              </div>
              <el-input
                v-model="mapSearch"
                placeholder="Buscar dirección..."
                size="small"
                style="width: 200px"
                clearable
              >
                <template #suffix>
                  <el-icon><Search /></el-icon>
                </template>
              </el-input>
            </div>
            <el-divider style="margin: 0" />
            <div class="map-container">
              <div class="map-markers">
                <div class="marker marker-green" style="top: 18%; left: 78%">
                  2
                </div>
                <div class="marker marker-yellow" style="top: 32%; left: 42%">
                  63
                </div>
                <div class="marker marker-green" style="top: 36%; left: 52%">
                  5
                </div>
                <div class="marker marker-yellow" style="top: 52%; left: 40%">
                  38
                </div>
                <div class="marker marker-green" style="top: 72%; left: 32%">
                  5
                </div>
              </div>
              <div class="map-pin" style="top: 40%; left: 46%">
                <el-icon :size="20"><LocationFilled /></el-icon>
              </div>
              <div class="map-pin" style="top: 44%; left: 70%">
                <el-icon :size="20"><LocationFilled /></el-icon>
              </div>
            </div>
            <div class="map-footer">
              <el-text size="small">Mostrando 115 dispositivos</el-text>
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
        padding: '10px 0px',
        display: 'flex',
        alignItems: 'center',
      }"
    >
      <el-text size="small" style="white-space: nowrap; margin-right: 16px"
        >(5) minutos al objetivo</el-text
      >
      <el-slider v-model="timelineValue" :min="0" :max="100" style="flex: 1" />
    </el-card>
  </div>
</template>

<script setup lang="ts">
import {
  FolderOpened,
  Search,
  Calendar,
  Clock,
  Menu,
  Document,
  List,
  Sort,
  Plus,
  Minus,
  Pointer,
  Crop,
  CircleCheckFilled,
  Edit,
  Delete,
  LocationFilled,
} from "@element-plus/icons-vue";

definePageMeta({
  title: "Advanced Search",
  layout: "identifications",
});

const searchType = ref("Global");
const searchQuery = ref("");
const timeRange = ref("1S");
const dateRange = ref("");
const startTime = ref("00:00");
const endTime = ref("23:59");
const dateRangeEnabled = ref(false);
const viewMode = ref("Lista");
const mapSearch = ref("");
const timelineValue = ref(50);

const getTagType = (tag: string) => {
  const map: Record<string, string> = {
    Desconocido: "",
    Hombre: "",
    Adult: "",
    Unknown: "",
    No: "",
  };
  return map[tag] || "";
};

interface Result {
  identificationType: string;
  tags: string[];
  name: string;
  operation: string;
  startTime: string;
}

const results = ref<Result[]>([
  {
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
    operation: "OPTEST / cam09",
    startTime: "30/04/2026 10:04",
  },
  {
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
    operation: "OPTEST / cam09",
    startTime: "30/04/2026 10:03",
  },
  {
    identificationType: "Person",
    tags: [],
    name: "Person",
    operation: "OPTEST / cam09",
    startTime: "30/04/2026 10:03",
  },
  {
    identificationType: "Person",
    tags: [],
    name: "Person",
    operation: "OPTEST / cam09",
    startTime: "30/04/2026 10:03",
  },
  {
    identificationType: "Person",
    tags: [],
    name: "Person",
    operation: "OPTEST / cam09",
    startTime: "30/04/2026 10:02",
  },
  {
    identificationType: "Person",
    tags: [],
    name: "Person",
    operation: "OPTEST / cam09",
    startTime: "30/04/2026 10:00",
  },
  {
    identificationType: "Person",
    tags: [],
    name: "Person",
    operation: "OPTEST / cam09",
    startTime: "30/04/2026 10:00",
  },
  {
    identificationType: "Person",
    tags: [],
    name: "Person",
    operation: "OPTEST / cam09",
    startTime: "30/04/2026 10:00",
  },
  {
    identificationType: "Person",
    tags: [],
    name: "Person",
    operation: "OPTEST / cam09",
    startTime: "30/04/2026 09:59",
  },
  {
    identificationType: "Person",
    tags: [],
    name: "Person",
    operation: "OPTEST / cam09",
    startTime: "30/04/2026 09:59",
  },
  {
    identificationType: "Person",
    tags: [],
    name: "Person",
    operation: "OPTEST / cam09",
    startTime: "30/04/2026 09:59",
  },
  {
    identificationType: "Person",
    tags: [],
    name: "Person",
    operation: "OPTEST / cam09",
    startTime: "30/04/2026 09:59",
  },
  {
    identificationType: "Person",
    tags: [],
    name: "Person",
    operation: "OPTEST / cam09",
    startTime: "30/04/2026 09:58",
  },
  {
    identificationType: "Person",
    tags: [],
    name: "Person",
    operation: "OPTEST / cam09",
    startTime: "30/04/2026 09:58",
  },
  {
    identificationType: "Person",
    tags: [],
    name: "Person",
    operation: "OPTEST / cam09",
    startTime: "30/04/2026 09:58",
  },
  {
    identificationType: "Person",
    tags: [],
    name: "Person",
    operation: "OPTEST / cam09",
    startTime: "30/04/2026 09:56",
  },
  {
    identificationType: "Person",
    tags: [],
    name: "Person",
    operation: "OPTEST / cam09",
    startTime: "30/04/2026 09:52",
  },
  {
    identificationType: "Person",
    tags: [],
    name: "Person",
    operation: "OPTEST / cam09",
    startTime: "30/04/2026 09:50",
  },
]);
</script>

<style scoped>
.advanced-search-page {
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
  gap: 4px;
}

.map-container {
  flex: 1;
  background: #1a3a4a;
  position: relative;
  overflow: hidden;
  min-height: 0;
}

.map-markers {
  position: absolute;
  inset: 0;
}

.marker {
  position: absolute;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 11px;
  font-weight: 600;
  color: #fff;
  transform: translate(-50%, -50%);
}

.marker-green {
  background: #67c23a;
}

.marker-yellow {
  background: #e6a23c;
}

.map-pin {
  position: absolute;
  color: #fff;
  transform: translate(-50%, -100%);
  filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.3));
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

/* Responsive */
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

  .brand {
    display: none;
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

  .filter-center :deep(.el-date-picker) {
    width: 100% !important;
  }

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

  .map-toolbar .el-input {
    width: 100% !important;
  }
}

@media (max-width: 480px) {
  .top-nav {
    padding: 0 8px;
    height: 36px;
  }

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
