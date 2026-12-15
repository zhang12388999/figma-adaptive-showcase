<script setup lang="ts">
import { computed } from 'vue'
import ModuleHeader from '@/components/foundation/ModuleHeader.vue'
import waterIcon from '@/assets/figma/batch2b/network-flow-water.svg'
import { useStressMode } from '@/workbench/context'

const stressMode = useStressMode()

const rows = computed(() => {
  const suffix = stressMode?.value ? '（超长管线名称压力测试文本）' : ''
  return [
    { rank: 'NO.1', theme: 'yellow', name: `主管线流量名称单位${suffix}`, value: '1145.46', pct: 58 },
    { rank: 'NO.2', theme: 'green', name: `主管线流量名称单位${suffix}`, value: '1145.46', pct: 58 },
    { rank: 'NO.3', theme: 'blue', name: `主管线流量名称单位${suffix}`, value: '1145.46', pct: 58 }
  ]
})
</script>

<template>
  <div class="network-flow-card">
    <ModuleHeader title="热网流量" />

    <div class="card-body">
      <div v-for="row in rows" :key="row.rank" class="flow-row">
        <div class="row-top">
          <span class="rank-badge" :class="`badge-${row.theme}`">{{ row.rank }}</span>
          <span class="row-name" :title="row.name">{{ row.name }}</span>
          <span class="row-val tabular-nums">{{ row.value }}</span>
        </div>

        <div class="progress-track">
          <div class="progress-fill" :style="{ width: `${row.pct}%` }">
            <span class="progress-knob">
              <img :src="waterIcon" alt="" width="12" height="12" />
            </span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="less">
.network-flow-card {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.card-body {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: var(--spacing-gap-sm, 10px);
  padding: var(--spacing-padding-base, 12px);
  background: var(--card-background, rgba(10, 24, 51, 0.8));
}

.flow-row {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: var(--spacing-gap-xs, 8px);
}

.row-top {
  display: flex;
  align-items: center;
  gap: var(--spacing-gap-xs, 8px);
}

.rank-badge {
  width: 50px;
  height: 24px;
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: var(--font-size-sm, 14px);
  font-weight: 500;
  border-style: solid;
  border-width: var(--list-alarm-border-width, 2px);

  &.badge-yellow {
    background: rgba(85, 63, 1, 0.5);
    border-color: rgba(240, 192, 20, 0.8);
    color: var(--data-yellow-100, #f0c014);
  }
  &.badge-green {
    background: rgba(1, 80, 55, 0.5);
    border-color: rgba(33, 231, 181, 0.8);
    color: var(--data-green-100, #21e7b5);
  }
  &.badge-blue {
    background: rgba(0, 80, 201, 0.35);
    border-color: rgba(0, 170, 255, 0.8);
    color: var(--data-blue-100, #00aaff);
  }
}

.row-name {
  flex: 1;
  min-width: 0;
  font-size: var(--font-size-base, 16px);
  color: var(--text-color, #ffffff);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.row-val {
  flex-shrink: 0;
  font-size: var(--font-size-lg, 18px);
  font-weight: var(--font-weight-medium, 500);
  color: var(--text-color, #ffffff);
}

.progress-track {
  position: relative;
  width: 100%;
  height: 6px;
  background: var(--surface-fill-75, rgba(28, 70, 146, 0.75));
}

.progress-fill {
  position: relative;
  height: 100%;
  background: linear-gradient(90deg, rgba(0, 170, 255, 0.25) 0%, #00aaff 100%);
}

.progress-knob {
  position: absolute;
  right: -9px;
  top: 50%;
  transform: translateY(-50%);
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: #0a1833;
  border: 2px solid #00aaff;
  display: flex;
  align-items: center;
  justify-content: center;
}
</style>
