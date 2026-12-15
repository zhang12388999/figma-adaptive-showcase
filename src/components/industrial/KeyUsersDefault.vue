<script setup lang="ts">
import { computed } from 'vue'
import ModuleHeader from '@/components/foundation/ModuleHeader.vue'
import { useStressMode } from '@/workbench/context'

const stressMode = useStressMode()

const rows = computed(() => {
  const suffix = stressMode?.value ? '高新区热力分支站点' : ''
  return [
    { name: `三洁印染${suffix}`, flow: '1881.7', flowPct: 92, pressure: '1.08', pressurePct: 60, temp: '25.15', tempPct: 60 },
    { name: `华西电力${suffix}`, flow: '1623.1', flowPct: 52, pressure: '4.28', pressurePct: 60, temp: '25.15', tempPct: 60 },
    { name: `三洁印染${suffix}`, flow: '1881.7', flowPct: 92, pressure: '1.08', pressurePct: 60, temp: '25.15', tempPct: 60 },
    { name: `华西电力${suffix}`, flow: '1623.1', flowPct: 52, pressure: '4.28', pressurePct: 60, temp: '25.15', tempPct: 60 }
  ]
})
</script>

<template>
  <div class="key-users-card">
    <ModuleHeader title="重要用户" />

    <div class="card-body">
      <div class="table-scroll">
        <div class="table-header">
          <div class="col-name">重要用户</div>
          <div class="col-flow">流量(t/h)</div>
          <div class="col-pressure">压力(MPa)</div>
          <div class="col-temp">温度(℃)</div>
        </div>

        <div
          v-for="(row, idx) in rows"
          :key="idx"
          class="table-row"
          :class="idx % 2 === 0 ? 'row-even' : 'row-odd'"
        >
          <div class="col-name" :title="row.name">{{ row.name }}</div>
          <div class="col-flow">
            <span class="metric-val tabular-nums">{{ row.flow }}</span>
            <span class="bar-track"><span class="bar-fill fill-blue" :style="{ width: `${row.flowPct}%` }" /></span>
          </div>
          <div class="col-pressure">
            <span class="metric-val tabular-nums">{{ row.pressure }}</span>
            <span class="bar-track"><span class="bar-fill fill-green" :style="{ width: `${row.pressurePct}%` }" /></span>
          </div>
          <div class="col-temp">
            <span class="metric-val tabular-nums">{{ row.temp }}</span>
            <span class="bar-track"><span class="bar-fill fill-yellow" :style="{ width: `${row.tempPct}%` }" /></span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="less">
.key-users-card {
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
  padding: var(--spacing-padding-base, 12px);
  background: var(--card-background, rgba(10, 24, 51, 0.8));
  display: flex;
  flex-direction: column;
}

.table-scroll {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  scroll-padding-block-start: 44px;
  display: flex;
  flex-direction: column;
}

.table-header {
  position: sticky;
  top: 0;
  z-index: 2;
  min-height: 40px;
  margin-bottom: 4px;
  flex-shrink: 0;
  display: grid;
  grid-template-columns: minmax(90px, 1.3fr) repeat(3, minmax(76px, 1fr));
  align-items: center;
  border-bottom: var(--statistic-card-border-width, 2px) solid var(--content-border-color, rgba(0, 170, 255, 0.5));
  background:
    linear-gradient(
      var(--surface-fill-50, rgba(28, 70, 146, 0.5)),
      var(--surface-fill-50, rgba(28, 70, 146, 0.5))
    ),
    #0a1833;
  font-size: var(--font-size-base, 16px);
  font-weight: var(--font-weight-medium, 500);
  color: var(--text-secondary-color, rgba(255, 255, 255, 0.88));
}

.table-row {
  min-height: 44px;
  flex-shrink: 0;
  display: grid;
  grid-template-columns: minmax(90px, 1.3fr) repeat(3, minmax(76px, 1fr));
  align-items: center;
  font-size: var(--font-size-base, 16px);
  color: var(--text-color, #ffffff);

  &.row-odd {
    background: var(--surface-fill-25, rgba(28, 70, 146, 0.25));
  }
  &.row-even {
    background: transparent;
  }
}

.col-name,
.col-flow,
.col-pressure,
.col-temp {
  min-width: 0;
  padding: 0 var(--spacing-padding-ms, 16px);
}

.col-name {
  text-align: left;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.table-header .col-flow,
.table-header .col-pressure,
.table-header .col-temp {
  text-align: left;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.table-row .col-flow,
.table-row .col-pressure,
.table-row .col-temp {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 5px;
}

.metric-val {
  font-weight: var(--font-weight-medium, 500);
  line-height: 1.1;
  white-space: nowrap;
}

.bar-track {
  width: 100%;
  height: 4px;
  background: var(--surface-fill-75, rgba(28, 70, 146, 0.75));
  overflow: hidden;
}

.bar-fill {
  display: block;
  height: 100%;

  &.fill-blue { background: var(--data-blue-100, #00aaff); }
  &.fill-green { background: var(--data-green-100, #21e7b5); }
  &.fill-yellow { background: var(--data-yellow-100, #f0c014); }
}

@container (max-width: 390px) {
  .table-header,
  .table-row {
    grid-template-columns: minmax(80px, 1.3fr) repeat(2, minmax(76px, 1fr));
  }
  .col-temp {
    display: none !important;
  }
}

@container (max-width: 300px) {
  .table-header,
  .table-row {
    grid-template-columns: minmax(80px, 1.3fr) minmax(76px, 1fr);
  }
  .col-pressure {
    display: none !important;
  }
}
</style>
