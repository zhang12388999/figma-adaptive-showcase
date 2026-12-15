<script setup lang="ts">
import { computed, ref } from 'vue'
import ModuleHeader from '@/components/foundation/ModuleHeader.vue'
import networkPipes from '@/assets/civil/network-pipes.png'
import areaArrowUp from '@/assets/figma/batch2a/area-arrow-up.svg'

const selectedArea = ref('区域A')

const presets: Record<string, { label: string; value: string; color: string }[]> = {
  区域A: [
    { label: '热量(MW)', value: '218.24', color: 'yellow' },
    { label: '流量(t/h)', value: '21.65', color: 'green' },
    { label: '平均流量(kg/(h*㎡))', value: '11.31', color: 'blue' },
    { label: '热单耗(W/m³)', value: '0.45', color: 'blue' }
  ],
  区域B: [
    { label: '热量(MW)', value: '194.60', color: 'yellow' },
    { label: '流量(t/h)', value: '18.92', color: 'green' },
    { label: '平均流量(kg/(h*㎡))', value: '10.45', color: 'blue' },
    { label: '热单耗(W/m³)', value: '0.41', color: 'blue' }
  ]
}

const metrics = computed(() => presets[selectedArea.value] ?? presets['区域A'])
</script>

<template>
  <div class="network-stats-few">
    <ModuleHeader title="热网统计">
      <template #right>
        <span class="header-count">共计10个热网</span>
      </template>
    </ModuleHeader>

    <div class="card-body">
      <div class="area-visual">
        <div class="visual-img-box">
          <img :src="networkPipes" alt="管网区域示意图" class="pipes-img" />
        </div>
        <label class="area-select">
          <select v-model="selectedArea">
            <option value="区域A">区域A</option>
            <option value="区域B">区域B</option>
          </select>
          <span class="area-select-label">
            <span>{{ selectedArea }}</span>
            <img :src="areaArrowUp" alt="" width="10" height="6" />
          </span>
        </label>
      </div>

      <div class="metrics-list">
        <div v-for="m in metrics" :key="m.label" class="metric-row">
          <span class="bar-indicator" :class="`bar-${m.color}`" />
          <span class="metric-label" :title="m.label">{{ m.label }}</span>
          <span class="metric-val tabular-nums">{{ m.value }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="less">
.network-stats-few {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  container-type: inline-size;
}

.header-count {
  font-size: var(--font-size-base, 16px);
  color: var(--text-secondary-color, rgba(255, 255, 255, 0.88));
  white-space: nowrap;
}

.card-body {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: var(--spacing-padding-base, 12px);
  background: var(--card-background, rgba(10, 24, 51, 0.8));
  display: flex;
  align-items: center;
  gap: var(--spacing-gap-xs, 8px);
}

.area-visual {
  width: 188px;
  height: 181px;
  flex-shrink: 0;
  background: var(--surface-fill-25, rgba(28, 70, 146, 0.25));
  border: 1px solid var(--content-border-color, rgba(0, 170, 255, 0.5));
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  overflow: hidden;
}

.visual-img-box {
  flex: 1;
  min-height: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 6px 5px 0;
}

.pipes-img {
  width: 178px;
  height: 123px;
  object-fit: cover;
  display: block;
}

.area-select {
  position: relative;
  width: 100%;
  height: 28px;
  background: var(--content-subtle-background, #143268);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  flex-shrink: 0;

  select {
    position: absolute;
    inset: 0;
    opacity: 0;
    width: 100%;
    height: 100%;
    cursor: pointer;

    option {
      background: #0a1833;
      color: #fff;
    }
  }
}

.area-select-label {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: var(--font-size-base, 16px);
  font-weight: var(--font-weight-medium, 500);
  color: var(--text-color, #ffffff);
  pointer-events: none;
}

.metrics-list {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: var(--spacing-gap-xxs, 6px);
}

.metric-row {
  min-height: 40px;
  padding: 6px 12px 6px 8px;
  background: var(--surface-fill-25, rgba(28, 70, 146, 0.25));
  display: flex;
  align-items: center;
  gap: var(--spacing-gap-xxs, 6px);
}

.bar-indicator {
  width: 4px;
  height: 22px;
  flex-shrink: 0;

  &.bar-yellow {
    background: var(--data-yellow-100, #f0c014);
  }

  &.bar-green {
    background: var(--data-green-100, #21e7b5);
  }

  &.bar-blue {
    background: var(--data-blue-100, #00aaff);
  }
}

.metric-label {
  flex: 1;
  min-width: 0;
  font-size: var(--font-size-base, 16px);
  color: var(--text-secondary-color, rgba(255, 255, 255, 0.88));
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.metric-val {
  flex-shrink: 0;
  font-size: var(--font-size-lg, 18px);
  font-weight: var(--font-weight-medium, 500);
  color: var(--text-color, #ffffff);
  text-align: right;
  white-space: nowrap;
}

@container (max-width: 390px) {
  .card-body {
    flex-direction: column;
    align-items: stretch;
  }

  .area-visual {
    width: 100%;
    height: 164px;
  }
}
</style>
