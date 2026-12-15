<script setup lang="ts">
import ModuleHeader from '@/components/foundation/ModuleHeader.vue'

interface StationRow {
  idx: number
  name: string
  points: string
  maxTemp: string
  minTemp: string
  avgTemp: string
}

interface StationGroup {
  id: string
  summaryLabel: string
  summaryValue: string
  valueColor: string
  rows: StationRow[]
}

const groups: StationGroup[] = [
  {
    id: 'avg-max',
    summaryLabel: '平均室温最高',
    summaryValue: '55.4',
    valueColor: '#f0c014',
    rows: [
      { idx: 1, name: '管网名超出部分省略显示示例', points: '124', maxTemp: '43.7', minTemp: '0.98', avgTemp: '23.4' },
      { idx: 2, name: '管网名称最大是9位', points: '88', maxTemp: '43.7', minTemp: '0.98', avgTemp: '23.4' },
      { idx: 3, name: '管网名超出部分省略显示示例', points: '124', maxTemp: '43.7', minTemp: '0.98', avgTemp: '23.4' }
    ]
  },
  {
    id: 'supply-temp',
    summaryLabel: '供温(℃)',
    summaryValue: '55.4',
    valueColor: '#00aaff',
    rows: [
      { idx: 1, name: '管网名超出部分省略显示示例', points: '124', maxTemp: '43.7', minTemp: '0.98', avgTemp: '23.4' },
      { idx: 2, name: '管网名称最大是9位', points: '88', maxTemp: '43.7', minTemp: '0.98', avgTemp: '23.4' },
      { idx: 3, name: '管网名超出部分省略显示示例', points: '124', maxTemp: '43.7', minTemp: '0.98', avgTemp: '23.4' }
    ]
  }
]
</script>

<template>
  <div class="station-temp-default">
    <ModuleHeader title="站点室温" />

    <div class="card-body">
      <div v-for="group in groups" :key="group.id" class="station-group">
        <div class="summary-bar">
          <span class="bar-indicator" />
          <span class="summary-label">{{ group.summaryLabel }}</span>
          <span class="summary-val tabular-nums" :style="{ color: group.valueColor }">
            {{ group.summaryValue }}
          </span>
        </div>

        <div class="table-wrap">
          <div class="table-header">
            <span class="th col-name">区域名称</span>
            <span class="th col-points">共计<br />采集点</span>
            <span class="th col-max">最高室温<br />(℃)</span>
            <span class="th col-min">最低室温<br />(℃)</span>
            <span class="th col-avg">平均室温<br />(℃)</span>
          </div>

          <div
            v-for="row in group.rows"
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
  </div>
</template>

<style scoped lang="less">
.station-temp-default {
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
  display: flex;
  flex-direction: column;
  gap: var(--spacing-gap-base, 12px);
}

.station-group {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-gap-xxs, 6px);
}

.summary-bar {
  min-height: 38px;
  padding: 8px 12px 8px 8px;
  background: var(--surface-fill-50, rgba(28, 70, 146, 0.5));
  display: flex;
  align-items: center;
  gap: var(--spacing-gap-xxs, 6px);
}

.bar-indicator {
  width: 4px;
  height: 22px;
  flex-shrink: 0;
  background: var(--data-blue-100, #00aaff);
}

.summary-label {
  font-size: var(--font-size-base, 16px);
  color: var(--text-secondary-color, rgba(255, 255, 255, 0.88));
  white-space: nowrap;
}

.summary-val {
  font-size: var(--font-size-subheading-2, 20px);
  font-weight: var(--font-weight-medium, 500);
  line-height: 1;
  white-space: nowrap;
}

.table-wrap {
  display: flex;
  flex-direction: column;
}

.table-header {
  min-height: 50px;
  display: grid;
  grid-template-columns: 32px minmax(110px, 1.8fr) minmax(68px, 1fr) minmax(76px, 1fr) minmax(76px, 1fr) minmax(76px, 1fr);
  align-items: center;
  background: var(--surface-fill-50, rgba(28, 70, 146, 0.5));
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
