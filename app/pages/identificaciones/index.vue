<template>
  <div class="identificaciones-page">
    <!-- Top navigation tabs -->
    <div class="top-nav">
      <div class="top-nav-left">
        <el-icon :size="18" color="var(--el-color-primary)"
          ><FolderOpened
        /></el-icon>
        <span class="brand">OPTEST</span>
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
              <el-option label="cam09" value="cam09" />
              <el-option label="cam01" value="cam01" />
              <el-option label="cam02" value="cam02" />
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
                start-placeholder="24/04/2026"
                end-placeholder="01/05/2026"
                format="DD/MM/YYYY"
                value-format="YYYY-MM-DD"
                :prefix-icon="Calendar"
                size="small"
              />
              <template #fallback>
                <div style="width: 170px; height: 24px" />
              </template>
            </ClientOnly>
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

        <el-col :xs="24" :sm="24" :md="3" :lg="3" :xl="3">
          <div class="filter-right">
            <el-button-group size="small">
              <el-button :icon="List" />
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
        <!-- Left: Video player -->
        <el-col :xs="24" :sm="24" :md="16" :lg="17" :xl="17" class="video-col">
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
              <el-tag size="small" class="video-timestamp-tag"
                >2026-04-30 12:04:43</el-tag
              >
              <div class="video-player">
                <el-button
                  circle
                  size="large"
                  class="play-button"
                  :icon="VideoPlay"
                />
                <div class="detection-box">
                  <el-tag size="small" type="primary" class="detection-label">
                    Person
                  </el-tag>
                </div>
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
                :percentage="85"
                :show-text="false"
                :stroke-width="4"
                class="progress-bar"
              />
            </div>

            <el-divider style="margin: 0" />
            <div class="video-meta">
              <div class="meta-left">
                <div class="meta-id">
                  296736 | OPTEST |
                  <el-icon :size="12"><VideoCamera /></el-icon> cam09
                </div>
                <div class="meta-filename">
                  OPTEST_cam09_2026-04-30_10-03-59_1777543489_proxy
                </div>
                <el-descriptions :column="2" size="small" class="meta-desc">
                  <el-descriptions-item>
                    <el-icon :size="12"><Calendar /></el-icon> 30/04/2026 10:03
                  </el-descriptions-item>
                  <el-descriptions-item>
                    <el-icon :size="12"><Clock /></el-icon> 00:00:07
                  </el-descriptions-item>
                </el-descriptions>
              </div>
              <div class="meta-right">
                <div class="meta-time">10:04:06</div>
                <div class="meta-duration">7.40s</div>
                <div class="meta-actions">
                  <el-space direction="vertical" :size="0" alignment="flex-end">
                    <el-button link size="small" :icon="Star"
                      >Importante</el-button
                    >
                    <el-button link size="small" type="primary" :icon="View"
                      >Figures</el-button
                    >
                    <el-button link size="small" :icon="Close"
                      >Play mode</el-button
                    >
                    <el-button link size="small" type="primary" :icon="Download"
                      >Descargar</el-button
                    >
                  </el-space>
                </div>
              </div>
            </div>
          </el-card>
        </el-col>

        <!-- Right: Filter tags panel -->
        <el-col :xs="24" :sm="24" :md="8" :lg="7" :xl="7" class="tags-col">
          <el-card
            shadow="never"
            class="tags-card"
            :body-style="{ padding: '12px' }"
          >
            <el-segmented
              v-model="viewMode"
              :options="viewOptions"
              class="view-segmented"
            />
            <el-divider />
            <el-collapse v-model="activeSections" class="tag-collapse">
              <el-collapse-item
                v-for="section in tagSections"
                :key="section.name"
                :title="section.title"
                :name="section.name"
              >
                <el-space wrap>
                  <el-tag
                    v-for="tag in section.tags"
                    :key="tag.label"
                    effect="dark"
                    :type="tag.type"
                    class="tag-item"
                    :class="tag.colorClass"
                  >
                    {{ tag.label }}
                    <el-badge :value="tag.count" :max="999" class="tag-badge" />
                  </el-tag>
                </el-space>
              </el-collapse-item>
            </el-collapse>
          </el-card>
        </el-col>
      </el-row>
    </div>

    <!-- Timeline bar -->
    <el-card
      shadow="never"
      class="timeline-card"
      :body-style="{ padding: 0, display: 'flex', alignItems: 'stretch' }"
    >
      <div class="timeline-header">
        <el-button link :icon="ArrowDown" />
        <span class="timeline-title">Objetos</span>
        <el-tag size="small" type="primary" effect="dark">Person(1430)</el-tag>
      </div>
      <div class="timeline-body">
        <div class="timeline-tracks">
          <div class="timeline-track">
            <div class="timeline-marker" style="left: 72%; width: 3%"></div>
            <div class="timeline-marker" style="left: 76%; width: 2%"></div>
          </div>
          <div class="timeline-track">
            <div class="timeline-marker" style="left: 72%; width: 3%"></div>
            <div class="timeline-marker" style="left: 76%; width: 2%"></div>
          </div>
        </div>
        <div class="timeline-axis">
          <div class="timeline-cursor" style="left: 74%"></div>
          <div class="axis-labels">
            <span
              v-for="(day, i) in axisDays"
              :key="i"
              class="axis-label"
              :class="{ active: day.active }"
            >
              {{ day.label }}
              <template v-if="day.month">
                <br /><small>{{ day.month }}</small>
              </template>
            </span>
          </div>
        </div>
      </div>
      <div class="timeline-tools">
        <el-space direction="vertical" :size="4">
          <el-button circle :icon="Location" />
          <el-button circle :icon="ZoomIn" />
          <el-button circle :icon="ZoomOut" />
        </el-space>
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import {
  FolderOpened,
  CopyDocument,
  FullScreen,
  Clock,
  List,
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
  Close,
  Download,
  ArrowDown,
  ZoomIn,
  ZoomOut,
  Location,
} from "@element-plus/icons-vue";

definePageMeta({ layout: "identifications" });

type TimeRange = "6H" | "12H" | "1D" | "1S";
type ViewMode = "Lista simple" | "Lista" | "Guión" | "Mapa";
type TabName = "identificaciones" | "media";
type SectionName = "objetos" | "facial";

const activeTab = ref<TabName>("identificaciones");
const cameraFilter = ref("");
const mediaIds = ref("");
const searchQuery = ref("");
const timeRange = ref<TimeRange>("1S");
// daterange + value-format → v-model is [string, string], not [Date, Date]
const dateRange = ref<[string, string] | null>(null);
const startTime = ref("00:00");
const endTime = ref("23:59");
const dateRangeEnabled = ref(false);
const viewMode = ref<ViewMode>("Lista simple");
const viewOptions: ViewMode[] = ["Lista simple", "Lista", "Guión", "Mapa"];
const activeSections = ref<SectionName[]>(["objetos", "facial"]);

type TagType = "primary" | "success" | "warning" | "info" | "danger" | "";
interface TagEntry {
  label: string;
  count: number;
  type?: TagType;
  colorClass?: string;
}
interface TagSection {
  name: SectionName;
  title: string;
  tags: TagEntry[];
}

const tagSections: TagSection[] = [
  {
    name: "objetos",
    title: "Objetos",
    tags: [
      { label: "Person", count: 1430, type: "primary" },
      { label: "Backpack", count: 2, type: "danger" },
      { label: "Cell Phone", count: 2, colorClass: "tag-cyan" },
    ],
  },
  {
    name: "facial",
    title: "Facial new O__T_",
    tags: [
      { label: "Desconocido", count: 323, colorClass: "tag-purple" },
      { label: "Target2", count: 16, type: "success" },
      { label: "Eduardo Arana", count: 4, colorClass: "tag-violet" },
    ],
  },
];

interface AxisDay {
  label: string;
  month?: string;
  active?: boolean;
}
const axisDays: AxisDay[] = [
  { label: "Fri 24", month: "April 2026" },
  { label: "Sat 25" },
  { label: "Sun 26" },
  { label: "Mon 27" },
  { label: "Tue 28" },
  { label: "Wed 29" },
  { label: "Thu 30" },
  { label: "Fri 1", month: "May 2026", active: true },
  { label: "Sat 2" },
];
</script>

<style scoped>
.identificaciones-page {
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
  padding: 10px 0px;
}

.filter-left {
  display: flex;
  align-items: center;
  gap: 3px;
}

.filter-left .el-select {
  width: 110px;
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
  gap: 2px;
  flex-wrap: nowrap;
}

.filter-center :deep(.el-date-picker) {
  width: 170px;
}

.filter-center :deep(.el-time-picker) {
  width: 65px;
}

.filter-center :deep(.el-button-group .el-button) {
  padding: 0 8px;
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
}

.video-col {
  height: 100%;
  display: flex;
  flex-direction: column;
}

.video-card {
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
}

.play-button {
  z-index: 2;
}

.detection-box {
  position: absolute;
  right: 15%;
  top: 10%;
  width: 120px;
  height: 70%;
  border: 2px solid var(--el-color-primary);
  border-radius: var(--el-border-radius-base);
}

.detection-label {
  position: absolute;
  top: -24px;
  left: 0;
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
  font-weight: 500;
}

.meta-desc {
  margin-top: 4px;
}

.meta-desc :deep(.el-descriptions__label) {
  display: none;
}

.meta-desc :deep(.el-descriptions__content) {
  color: var(--el-text-color-secondary);
  font-size: 11px;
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

.meta-duration {
  color: var(--el-color-primary);
  font-size: 11px;
}

.meta-actions {
  margin-top: 4px;
}

.tags-col {
  height: 100%;
  display: flex;
  flex-direction: column;
}

.tags-card {
  border-radius: 0;
  border: none;
  border-left: 1px solid var(--el-border-color-light);
  height: 100%;
  overflow-y: auto;
}

.view-segmented {
  width: 100%;
}

.view-segmented :deep(.el-segmented__item) {
  font-size: 11px;
}

.tag-collapse :deep(.el-collapse-item__header) {
  font-size: 12px;
  color: var(--el-color-primary);
  height: 32px;
  line-height: 32px;
}

.tag-collapse :deep(.el-collapse-item__content) {
  padding-bottom: 8px;
}

.tag-item {
  font-size: 11px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 4px;
}

.tag-badge :deep(.el-badge__content) {
  font-size: 9px;
  height: 14px;
  line-height: 14px;
  padding: 0 4px;
  transform: translateY(-2px);
}

.tag-cyan {
  --el-tag-bg-color: rgba(0, 210, 211, 0.2);
  --el-tag-border-color: rgba(0, 210, 211, 0.3);
  --el-tag-text-color: #00d2d3;
}

.tag-purple {
  --el-tag-bg-color: rgba(156, 39, 176, 0.2);
  --el-tag-border-color: rgba(156, 39, 176, 0.3);
  --el-tag-text-color: #9c27b0;
}

.tag-violet {
  --el-tag-bg-color: rgba(130, 80, 223, 0.2);
  --el-tag-border-color: rgba(130, 80, 223, 0.3);
  --el-tag-text-color: #8250df;
}

.timeline-card {
  border-radius: 0;
  border: none;
  border-top: 1px solid var(--el-border-color-light);
  flex-shrink: 0;
  background: var(--el-bg-color);
}

.timeline-header {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 0 12px;
  width: 160px;
  flex-shrink: 0;
  border-right: 1px solid var(--el-border-color-light);
}

.timeline-title {
  font-size: 12px;
  color: var(--el-text-color-primary);
}

.timeline-body {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 8px 16px;
  position: relative;
}

.timeline-tracks {
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-bottom: 8px;
}

.timeline-track {
  height: 6px;
  background: var(--el-fill-color);
  border-radius: 3px;
  position: relative;
}

.timeline-marker {
  position: absolute;
  height: 100%;
  background: var(--el-color-primary);
  border-radius: 3px;
  opacity: 0.7;
}

.timeline-axis {
  position: relative;
  height: 30px;
}

.timeline-cursor {
  position: absolute;
  top: 0;
  width: 2px;
  height: 100%;
  background: var(--el-color-primary);
  z-index: 2;
}

.axis-labels {
  display: flex;
  justify-content: space-between;
  height: 100%;
  align-items: flex-end;
  position: relative;
}

.axis-labels::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 1px;
  background: var(--el-border-color-light);
}

.axis-label {
  font-size: 10px;
  color: var(--el-text-color-secondary);
  text-align: center;
  position: relative;
  padding-top: 4px;
}

.axis-label::before {
  content: "";
  position: absolute;
  top: -4px;
  left: 50%;
  width: 1px;
  height: 4px;
  background: var(--el-border-color-light);
}

.axis-label.active {
  color: var(--el-color-primary);
}

.axis-label small {
  font-size: 9px;
  color: var(--el-text-color-placeholder);
}

.timeline-tools {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 4px;
  padding: 0 8px;
  border-left: 1px solid var(--el-border-color-light);
}

.timeline-tools :deep(.el-button) {
  width: 28px;
  height: 28px;
}

.timeline-tools :deep(.el-space__item) {
  display: flex;
}

/* Responsive */
@media (max-width: 767px) {
  .brand {
    display: none;
  }

  .top-tabs :deep(.el-tabs__item) {
    padding: 0 10px;
    font-size: 12px;
  }

  .filter-card :deep(.el-card__body) {
    padding: 10px 0px;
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

  .video-meta {
    flex-direction: column;
    gap: 8px;
  }

  .meta-right {
    align-items: flex-start;
    flex-direction: row;
    gap: 12px;
  }

  .timeline-header {
    width: 100px;
    padding: 0 8px;
  }

  .timeline-tools {
    display: none;
  }

  .axis-label small {
    display: none;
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

  .timeline-header {
    width: 70px;
  }

  .timeline-title {
    font-size: 11px;
  }

  .axis-label {
    font-size: 8px;
  }
}
</style>
