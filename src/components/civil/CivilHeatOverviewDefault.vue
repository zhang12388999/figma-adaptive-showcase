<script setup lang="ts">
import { computed } from 'vue'
import ModuleHeader from '@/components/foundation/ModuleHeader.vue'
import { useStressMode } from '@/workbench/context'

const stressMode = useStressMode()

const rows = computed(() => {
  const suffix = stressMode?.value ? '（超长热源站点名称）' : ''
  return [
    { idx: 1, name: `热源名称${suffix}`, supplyTemp: '88.7', returnTemp: '43.7', supplyPress: '0.98', returnPress: '0.43', flow: '62353', heat: '2345' },
    { idx: 2, name: `热源名称${suffix}`, supplyTemp: '88.7', returnTemp: '43.7', supplyPress: '0.98', returnPress: '0.43', flow: '62353', heat: '2345' },
    { idx: 3, name: `热源名称${suffix}`, supplyTemp: '88.7', returnTemp: '43.7', supplyPress: '0.98', returnPress: '0.43', flow: '62353', heat: '2345' }
  ]
})
</script>

<template>
  <div class="civil-heat-table-card">
    <ModuleHeader title="热源概览" />

    <div class="card-body">
      <div class="table-scroll">
        <div class="table-header">
          <div class="col-idx" />
          <div class="col-name">热源名称</div>
          <div class="col-st">供温<br />(℃)</div>
          <div class="col-rt">回温<br />(℃)</div>
          <div class="col-sp">供压<br />(MPa)</div>
          <div class="col-rp">回压<br />(MPa)</div>
          <div class="col-flow">流量<br />(t/h)</div>
          <div class="col-heat">热量<br />(MV)</div>
        </div>

        <div
          v-for="(row, idx) in rows"
          :key="row.idx"
          class="table-row"
          :class="idx % 2 === 0 ? 'row-odd' : 'row-even'"
        >
          <div class="col-idx tabular-nums">{{ row.idx }}</div>
          <div class="col-name" :title="row.name">{{ row.name }}</div>
          <div class="col-st cell-tint-warm tabular-nums">{{ row.supplyTemp }}</div>
          <div class="col-rt cell-tint-warm tabular-nums">{{ row.returnTemp }}</div>
          <div class="col-sp cell-tint-green tabular-nums">{{ row.supplyPress }}</div>
          <div class="col-rp cell-tint-green tabular-nums">{{ row.returnPress }}</div>
          <div class="col-flow tabular-nums">{{ row.flow }}</div>
          <div class="col-heat tabular-nums">{{ row.heat }}</div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="less">
.civil-heat-table-card {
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
  display: flex;
  flex-direction: column;
  padding: var(--spacing-padding-base, 12px);
  background: var(--card-background, rgba(10, 24, 51, 0.8));
}

.table-scroll {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  scroll-padding-block-start: 48px;
  display: flex;
  flex-direction: column;
}

.table-header {
  position: sticky;
  top: 0;
  z-index: 2;
  min-height: 48px;
  flex-shrink: 0;
  display: grid;
  grid-template-columns: 28px minmax(80px, 1.3fr) repeat(4, minmax(48px, 1fr)) repeat(2, minmax(54px, 1fr));
  align-items: center;
  background:
    linear-gradient(
      var(--surface-fill-50, rgba(28, 70, 146, 0.5)),
      var(--surface-fill-50, rgba(28, 70, 146, 0.5))
    ),
    #0a1833;
  font-size: 14px;
  line-height: 1.25;
  font-weight: var(--font-weight-medium, 500);
  color: var(--text-secondary-color, rgba(255, 255, 255, 0.88));
}

.table-row {
  min-height: 38px;
  flex-shrink: 0;
  display: grid;
  grid-template-columns: 28px minmax(80px, 1.3fr) repeat(4, minmax(48px, 1fr)) repeat(2, minmax(54px, 1fr));
  align-items: stretch;
  font-size: var(--font-size-base, 16px);
  color: var(--text-color, #ffffff);

  &.row-odd {
    background: var(--surface-fill-25, rgba(28, 70, 146, 0.25));
  }
  &.row-even {
    background: transparent;
  }
}

.table-header > div,
.table-row > div {
  min-width: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 4px;
  text-align: center;
}

.col-name {
  min-width: 0;
  display: block !important;
  line-height: 38px;
  text-align: left !important;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.cell-tint-warm {
  background: rgba(240, 192, 20, 0.1);
}

.cell-tint-green {
  background: rgba(33, 231, 181, 0.1);
}

@container (max-width: 440px) {
  .table-header,
  .table-row {
    grid-template-columns: minmax(80px, 1.3fr) repeat(4, minmax(48px, 1fr));
  }
  .col-idx,
  .col-flow,
  .col-heat {
    display: none !important;
  }
}

@container (max-width: 340px) {
  .table-header,
  .table-row {
    grid-template-columns: minmax(80px, 1.3fr) repeat(2, minmax(48px, 1fr));
  }
  .col-sp,
  .col-rp {
    display: none !important;
  }
}
</style>
