<script setup lang="ts">
import ModuleHeader from '@/components/foundation/ModuleHeader.vue'

interface NetworkRow {
  idx: number
  name: string
  heat: string
  flow: string
  avgFlow: string
  unitHeat: string
}

const rows: NetworkRow[] = [
  { idx: 1, name: '管网名超出部分省略显示示例', heat: '88.7', flow: '43.7', avgFlow: '0.98', unitHeat: '0.43' },
  { idx: 2, name: '管网名称最大是9位', heat: '88.7', flow: '43.7', avgFlow: '0.98', unitHeat: '0.43' },
  { idx: 3, name: '管网名超出部分省略显示示例', heat: '88.7', flow: '43.7', avgFlow: '0.98', unitHeat: '0.43' },
  { idx: 4, name: '管网名称最大是9位', heat: '88.7', flow: '43.7', avgFlow: '0.98', unitHeat: '0.43' },
  { idx: 5, name: '管网名超出部分省略显示示例', heat: '88.7', flow: '43.7', avgFlow: '0.98', unitHeat: '0.43' },
  { idx: 6, name: '管网名称最大是9位', heat: '88.7', flow: '43.7', avgFlow: '0.98', unitHeat: '0.43' },
  { idx: 7, name: '管网名超出部分省略显示示例', heat: '88.7', flow: '43.7', avgFlow: '0.98', unitHeat: '0.43' },
  { idx: 8, name: '管网名称最大是9位', heat: '88.7', flow: '43.7', avgFlow: '0.98', unitHeat: '0.43' },
  { idx: 9, name: '管网名超出部分省略显示示例', heat: '88.7', flow: '43.7', avgFlow: '0.98', unitHeat: '0.43' }
]
</script>

<template>
  <div class="network-stats-multi">
    <ModuleHeader title="热网统计" />

    <div class="card-body">
      <div class="table-scroll">
        <div class="table-header">
          <span class="th col-name">管网名称</span>
          <span class="th col-heat">热量<br />(MV)</span>
          <span class="th col-flow">流量<br />(t/h)</span>
          <span class="th col-avg">平均流量<br />(kg/(h*㎡))</span>
          <span class="th col-unit">热单耗<br />(W/m³)</span>
        </div>

        <div
          v-for="row in rows"
          :key="row.idx"
          class="table-row"
          :class="{ striped: row.idx % 2 === 0 }"
        >
          <span class="td col-idx tabular-nums">{{ row.idx }}</span>
          <span class="td col-name ellipsis" :title="row.name">{{ row.name }}</span>
          <span class="td col-heat tabular-nums">{{ row.heat }}</span>
          <span class="td col-flow tabular-nums">{{ row.flow }}</span>
          <span class="td col-avg tabular-nums">{{ row.avgFlow }}</span>
          <span class="td col-unit tabular-nums">{{ row.unitHeat }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="less">
.network-stats-multi {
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
  overflow-x: hidden;
  scroll-padding-block-start: 50px;
}

.table-header {
  position: sticky;
  top: 0;
  z-index: 2;
  min-height: 50px;
  display: grid;
  grid-template-columns: 32px minmax(110px, 1.8fr) minmax(64px, 1fr) minmax(64px, 1fr) minmax(96px, 1.15fr) minmax(76px, 1fr);
  align-items: center;
  background:
    linear-gradient(
      var(--surface-fill-50, rgba(28, 70, 146, 0.5)),
      var(--surface-fill-50, rgba(28, 70, 146, 0.5))
    ),
    #0a1833;
  font-size: var(--font-size-base, 16px);
  font-weight: var(--font-weight-medium, 500);
  color: var(--text-secondary-color, rgba(255, 255, 255, 0.88));

  .col-name {
    grid-column: 1 / 3;
    justify-content: center;
  }
}

.table-row {
  min-height: 36px;
  display: grid;
  grid-template-columns: 32px minmax(110px, 1.8fr) minmax(64px, 1fr) minmax(64px, 1fr) minmax(96px, 1.15fr) minmax(76px, 1fr);
  align-items: center;
  font-size: var(--font-size-base, 16px);
  color: var(--text-color, #ffffff);

  &.striped {
    background: var(--surface-fill-25, rgba(28, 70, 146, 0.25));
  }
}

.th,
.td {
  padding: 4px 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  line-height: 1.15;
  min-width: 0;
}

.ellipsis {
  display: block;
  text-align: left;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

@container (max-width: 440px) {
  .table-header {
    grid-template-columns: minmax(100px, 1.8fr) minmax(64px, 1fr) minmax(64px, 1fr) minmax(90px, 1.1fr);

    .col-name {
      grid-column: 1 / 2;
    }
  }

  .table-row {
    grid-template-columns: minmax(100px, 1.8fr) minmax(64px, 1fr) minmax(64px, 1fr) minmax(90px, 1.1fr);
  }

  .col-idx,
  .col-unit {
    display: none;
  }
}

@container (max-width: 340px) {
  .table-header,
  .table-row {
    grid-template-columns: minmax(100px, 1.8fr) minmax(64px, 1fr) minmax(64px, 1fr);
  }

  .col-avg {
    display: none;
  }
}
</style>
