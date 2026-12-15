<script setup lang="ts">
import ModuleHeader from '@/components/foundation/ModuleHeader.vue'

const topMetrics = [
  { label: '工业蒸汽热量(t/h)', value: '120.5', color: '#00aaff' },
  { label: '高温水热量(Gj/h)', value: '56.75', color: '#21e7b5' }
]

const rows = [
  { name: '#3机组', load: '0.00', temp: '0.00', vacuum: '0.00' },
  { name: '#4机组', load: '0.00', temp: '0.00', vacuum: '0.00' },
  { name: '#5机组', load: '0.00', temp: '—', vacuum: '—' },
  { name: '#6机组', load: '0.00', temp: '—', vacuum: '—' }
]
</script>

<template>
  <div class="power-plant-monitor">
    <ModuleHeader title="电厂监测" />

    <div class="card-body">
      <div class="top-grid">
        <div v-for="m in topMetrics" :key="m.label" class="top-card">
          <span class="bar-indicator" :style="{ background: m.color }" />
          <span class="top-label" :title="m.label">{{ m.label }}</span>
          <span class="top-val tabular-nums">{{ m.value }}</span>
        </div>
      </div>

      <div class="table-scroll">
        <div class="table-header">
          <span class="th col-name">机组名称</span>
          <span class="th col-load">电负荷<br />(MW)</span>
          <span class="th col-temp">出水温度<br />(℃)</span>
          <span class="th col-vac">机组真空<br />(KPa)</span>
        </div>

        <div
          v-for="(row, idx) in rows"
          :key="row.name"
          class="table-row"
          :class="{ striped: idx % 2 === 0, odd: idx % 2 === 1 }"
        >
          <span class="td col-name ellipsis" :title="row.name">{{ row.name }}</span>
          <span class="td col-load tabular-nums">{{ row.load }}</span>
          <span class="td col-temp tabular-nums">{{ row.temp }}</span>
          <span class="td col-vac tabular-nums">{{ row.vacuum }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="less">
.power-plant-monitor {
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
  gap: var(--spacing-gap-xs, 8px);
}

.top-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--spacing-gap-xs, 8px);
  flex-shrink: 0;
}

.top-card {
  min-height: 36px;
  padding: 6px 12px 6px 8px;
  background: var(--surface-fill-25, rgba(28, 70, 146, 0.25));
  display: flex;
  align-items: center;
  gap: var(--spacing-gap-xxs, 6px);
  min-width: 0;
}

.bar-indicator {
  width: 4px;
  height: 22px;
  flex-shrink: 0;
}

.top-label {
  flex: 1;
  min-width: 0;
  font-size: var(--font-size-base, 16px);
  color: var(--text-secondary-color, rgba(255, 255, 255, 0.88));
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.top-val {
  flex-shrink: 0;
  font-size: var(--font-size-lg, 18px);
  font-weight: var(--font-weight-medium, 500);
  color: var(--text-color, #ffffff);
  white-space: nowrap;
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
  grid-template-columns: minmax(90px, 1.1fr) minmax(80px, 1fr) minmax(80px, 1fr) minmax(80px, 1fr);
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
}

.table-row {
  min-height: 36px;
  display: grid;
  grid-template-columns: minmax(90px, 1.1fr) minmax(80px, 1fr) minmax(80px, 1fr) minmax(80px, 1fr);
  align-items: center;
  font-size: var(--font-size-base, 16px);
  color: var(--text-color, #ffffff);

  &.striped {
    background: var(--surface-fill-25, rgba(28, 70, 146, 0.25));
  }

  &.odd {
    background: var(--surface-fill-50, rgba(28, 70, 146, 0.5));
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
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

@container (max-width: 380px) {
  .top-grid {
    grid-template-columns: minmax(0, 1fr);
  }
}

@container (max-width: 340px) {
  .table-header,
  .table-row {
    grid-template-columns: minmax(90px, 1.1fr) minmax(80px, 1fr) minmax(80px, 1fr);
  }

  .col-vac {
    display: none;
  }
}
</style>
