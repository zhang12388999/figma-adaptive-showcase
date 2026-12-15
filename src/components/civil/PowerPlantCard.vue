<script setup lang="ts">
import { ref } from 'vue'
import ModuleHeader from '@/components/foundation/ModuleHeader.vue'
import areaTower from '@/assets/figma/batch2a/area-tower.png'
import areaArrowUp from '@/assets/figma/batch2a/area-arrow-up.svg'

const area = ref('区域A')
const leftMetrics = [
  { label: '供温 (℃)', value: '13.2', color: 'yellow' },
  { label: '供压 (MPa)', value: '21.6', color: 'green' },
  { label: '流量 (t/h)', value: '31.2', color: 'blue' }
]
const rightMetrics = [
  { label: '回温 (℃)', value: '11.6', color: 'yellow' },
  { label: '回压 (MPa)', value: '0.5', color: 'green' },
  { label: '热量 (MV)', value: '11.3', color: 'blue' }
]
</script>

<template>
  <div class="power-plant-card">
    <ModuleHeader title="热源概览" />

    <div class="card-body">
      <div class="area-visual">
        <div class="visual-img-box">
          <img :src="areaTower" alt="区域示意图" class="tower-img" />
        </div>
        <label class="area-select">
          <select v-model="area">
            <option value="区域A">区域A</option>
            <option value="区域B">区域B</option>
          </select>
          <span class="area-select-label">
            <span>{{ area }}</span>
            <img :src="areaArrowUp" alt="" width="10" height="6" />
          </span>
        </label>
      </div>

      <div class="metrics-grid">
        <div class="metrics-col">
          <div v-for="m in leftMetrics" :key="m.label" class="metric-row">
            <span class="bar-indicator" :class="`bar-${m.color}`" />
            <span class="metric-label" :title="m.label">{{ m.label }}</span>
            <span class="metric-val tabular-nums">{{ m.value }}</span>
          </div>
        </div>
        <div class="metrics-col">
          <div v-for="m in rightMetrics" :key="m.label" class="metric-row">
            <span class="bar-indicator" :class="`bar-${m.color}`" />
            <span class="metric-label" :title="m.label">{{ m.label }}</span>
            <span class="metric-val tabular-nums">{{ m.value }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="less">
.power-plant-card {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  container-type: inline-size;
}

.card-body {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  display: flex;
  gap: var(--spacing-gap-xs, 8px);
  padding: var(--spacing-padding-base, 12px);
  background: var(--card-background, rgba(10, 24, 51, 0.8));
}

.area-visual {
  flex: 0.75;
  min-width: 120px;
  display: flex;
  flex-direction: column;
  border: 1px solid var(--primary-25, rgba(0, 170, 255, 0.25));
  background: var(--surface-fill-25, rgba(28, 70, 146, 0.2));
  overflow: hidden;
}

.visual-img-box {
  flex: 1;
  min-height: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 4px;
}

.tower-img {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
  display: block;
}

.area-select {
  position: relative;
  min-height: 30px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--surface-fill-50, rgba(28, 70, 146, 0.5));
  cursor: pointer;

  select {
    position: absolute;
    inset: 0;
    opacity: 0;
    cursor: pointer;
    width: 100%;

    option {
      background: #0a1833;
      color: #fff;
    }
  }
}

.area-select-label {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: var(--font-size-base, 16px);
  color: var(--text-color, #ffffff);
  pointer-events: none;
}

.metrics-grid {
  flex: 1.25;
  min-width: 0;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--spacing-gap-xxs, 6px);
}

.metrics-col {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: var(--spacing-gap-xxs, 6px);
}

.metric-row {
  flex: 1;
  min-height: 0;
  display: flex;
  align-items: center;
  gap: var(--spacing-gap-xxs, 6px);
  padding: 6px 10px 6px 8px;
  background: var(--surface-fill-25, rgba(28, 70, 146, 0.25));
}

.bar-indicator {
  width: 4px;
  height: 22px;
  flex-shrink: 0;

  &.bar-yellow { background: var(--data-yellow-100, #f0c014); }
  &.bar-green { background: var(--data-green-100, #21e7b5); }
  &.bar-blue { background: var(--data-blue-100, #00aaff); }
}

.metric-label {
  flex: 1;
  min-width: 0;
  font-size: var(--font-size-base, 16px);
  color: var(--text-secondary-color, rgba(255, 255, 255, 0.88));
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.metric-val {
  flex-shrink: 0;
  font-size: var(--font-size-lg, 18px);
  font-weight: var(--font-weight-medium, 500);
  color: var(--text-color, #ffffff);
}

@container (max-width: 440px) {
  .card-body {
    flex-direction: column;
  }
  .area-visual {
    min-height: 110px;
  }
}

@container (max-width: 340px) {
  .metrics-grid {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
