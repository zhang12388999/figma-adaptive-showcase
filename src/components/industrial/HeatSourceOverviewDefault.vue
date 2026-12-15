<script setup lang="ts">
import { computed } from 'vue'
import ModuleHeader from '@/components/foundation/ModuleHeader.vue'
import { useStressMode } from '@/workbench/context'

const stressMode = useStressMode()

const columns = computed(() => {
  const suffix = stressMode?.value ? '（超长站点名称测试）' : ''
  return [
    {
      title: `电厂总表${suffix}`,
      metrics: [
        { label: '温度(℃)', value: '55.4', color: 'yellow' },
        { label: '压力(MPa)', value: '2.23', color: 'green' },
        { label: '流量(t/h)', value: '165.4', color: 'blue' }
      ]
    },
    {
      title: `电厂总表旁路${suffix}`,
      metrics: [
        { label: '温度(℃)', value: '55.4', color: 'yellow' },
        { label: '压力(MPa)', value: '2.23', color: 'green' },
        { label: '流量(t/h)', value: '165.4', color: 'blue' }
      ]
    }
  ]
})
</script>

<template>
  <div class="overview-card">
    <ModuleHeader title="热源概览" />

    <div class="card-body">
      <div class="cols-grid">
        <div v-for="(col, idx) in columns" :key="idx" class="overview-col">
          <div class="col-header" :title="col.title">{{ col.title }}</div>
          <div v-for="m in col.metrics" :key="m.label" class="metric-row">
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
.overview-card {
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
  padding: var(--spacing-padding-base, 12px);
  background: var(--card-background, rgba(10, 24, 51, 0.8));
}

.cols-grid {
  width: 100%;
  height: 100%;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--spacing-gap-xs, 8px);
}

.overview-col {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: var(--spacing-gap-xxs, 6px);
}

.col-header {
  min-width: 0;
  max-width: 100%;
  min-height: 34px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 10px;
  background: var(--surface-fill-50, rgba(28, 70, 146, 0.5));
  font-size: var(--font-size-lg, 18px);
  color: var(--text-secondary-color, rgba(255, 255, 255, 0.88));
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.metric-row {
  flex: 1;
  min-height: 0;
  display: flex;
  align-items: center;
  gap: var(--spacing-gap-xxs, 6px);
  padding: 6px 12px 6px 8px;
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

@container (max-width: 340px) {
  .cols-grid {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
