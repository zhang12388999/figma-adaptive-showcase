<script setup lang="ts">
import ModuleHeader from '@/components/foundation/ModuleHeader.vue'

interface RegionRow {
  idx: number
  name: string
  points: string
  maxTemp: string
  minTemp: string
  avgTemp: string
}

const rows: RegionRow[] = [
  { idx: 1, name: '管网名超出部分省略显示示例', points: '124', maxTemp: '43.7', minTemp: '0.98', avgTemp: '23.4' },
  { idx: 2, name: '管网名称最大是9位', points: '88', maxTemp: '43.7', minTemp: '0.98', avgTemp: '23.4' },
  { idx: 3, name: '管网名超出部分省略显示示例', points: '124', maxTemp: '43.7', minTemp: '0.98', avgTemp: '23.4' },
  { idx: 4, name: '管网名称最大是9位', points: '88', maxTemp: '43.7', minTemp: '0.98', avgTemp: '23.4' },
  { idx: 5, name: '管网名超出部分省略显示示例', points: '124', maxTemp: '43.7', minTemp: '0.98', avgTemp: '23.4' },
  { idx: 6, name: '管网名称最大是9位', points: '88', maxTemp: '43.7', minTemp: '0.98', avgTemp: '23.4' },
  { idx: 7, name: '管网名超出部分省略显示示例', points: '124', maxTemp: '43.7', minTemp: '0.98', avgTemp: '23.4' },
  { idx: 8, name: '管网名称最大是9位', points: '88', maxTemp: '43.7', minTemp: '0.98', avgTemp: '23.4' },
  { idx: 9, name: '管网名超出部分省略显示示例', points: '124', maxTemp: '43.7', minTemp: '0.98', avgTemp: '23.4' }
]
</script>

<template>
  <div class="region-temp-multi">
    <ModuleHeader title="区域室温" />

    <div class="card-body">
      <div class="table-scroll">
        <div class="table-header">
          <span class="th col-name">区域名称</span>
          <span class="th col-points">共计<br />采集点</span>
          <span class="th col-max">最高室温<br />(℃)</span>
          <span class="th col-min">最低室温<br />(℃)</span>
          <span class="th col-avg">平均室温<br />(℃)</span>
        </div>

        <div
          v-for="row in rows"
          :key="row.idx"
          class="table-row"
          :class="{ striped: row.idx % 2 === 0 }"
        >
          <span class="td col-idx tabular-nums">{{ row.idx }}</span>
          <span class="td col-name ellipsis" :title="row.name">{{ row.name }}</span>
          <span class="td col-points tabular-nums">{{ row.points }}</span>
          <span class="td col-max tabular-nums">{{ row.maxTemp }}</span>
          <span class="td col-min tabular-nums">{{ row.minTemp }}</span>
          <span class="td col-avg tabular-nums">{{ row.avgTemp }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="less">
.region-temp-multi {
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
  grid-template-columns: 32px minmax(110px, 1.8fr) minmax(68px, 1fr) minmax(76px, 1fr) minmax(76px, 1fr) minmax(76px, 1fr);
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
  grid-template-columns: 32px minmax(110px, 1.8fr) minmax(68px, 1fr) minmax(76px, 1fr) minmax(76px, 1fr) minmax(76px, 1fr);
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
    grid-template-columns: minmax(100px, 1.8fr) minmax(68px, 1fr) minmax(72px, 1fr) minmax(72px, 1fr);

    .col-name {
      grid-column: 1 / 2;
    }
  }

  .table-row {
    grid-template-columns: minmax(100px, 1.8fr) minmax(68px, 1fr) minmax(72px, 1fr) minmax(72px, 1fr);
  }

  .col-idx,
  .col-min {
    display: none;
  }
}

@container (max-width: 340px) {
  .table-header,
  .table-row {
    grid-template-columns: minmax(100px, 1.8fr) minmax(68px, 1fr) minmax(72px, 1fr);
  }

  .col-points {
    display: none;
  }
}
</style>
