<script setup lang="ts">
import ModuleHeader from '@/components/foundation/ModuleHeader.vue'
import LoadForecastChart from '@/components/foundation/LoadForecastChart.vue'
</script>

<template>
  <div class="load-default-card">
    <ModuleHeader title="负荷预测与实际供热" />

    <div class="card-body">
      <div class="metrics-row">
        <div class="metric-pill">
          <span class="pill-icon-cell"><span class="pill-square square-blue" /></span>
          <span class="pill-label" title="实测值(MW)">实测值(MW)</span>
          <span class="pill-val tabular-nums">55.4</span>
        </div>
        <div class="metric-pill">
          <span class="pill-icon-cell"><span class="pill-square square-yellow" /></span>
          <span class="pill-label" title="预测值(MW)">预测值(MW)</span>
          <span class="pill-val tabular-nums">55.4</span>
        </div>
      </div>

      <div class="chart-wrap">
        <LoadForecastChart />
      </div>
    </div>
  </div>
</template>

<style scoped lang="less">
.load-default-card {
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
  gap: var(--spacing-gap-xs, 8px);
  padding: var(--spacing-padding-base, 12px);
  background: var(--card-background, rgba(10, 24, 51, 0.8));
}

.metrics-row {
  flex-shrink: 0;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--spacing-gap-xs, 8px);
}

.metric-pill {
  min-width: 0;
  min-height: 38px;
  display: flex;
  align-items: center;
  background: var(--surface-fill-25, rgba(28, 70, 146, 0.25));
}

.pill-icon-cell {
  width: 36px;
  height: 100%;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--surface-fill-75, rgba(28, 70, 146, 0.75));
}

.pill-square {
  width: 12px;
  height: 12px;
  display: block;

  &.square-blue { background: var(--data-blue-100, #00aaff); }
  &.square-yellow { background: var(--data-yellow-100, #f0c014); }
}

.pill-label {
  flex: 1;
  min-width: 0;
  padding: 0 var(--spacing-padding-ms, 16px);
  font-size: var(--font-size-base, 16px);
  color: var(--text-secondary-color, rgba(255, 255, 255, 0.88));
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.pill-val {
  width: 72px;
  height: 100%;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--surface-fill-50, rgba(28, 70, 146, 0.5));
  font-size: var(--font-size-lg, 18px);
  font-weight: var(--font-weight-medium, 500);
  color: var(--text-color, #ffffff);
}

.chart-wrap {
  flex: 1;
  min-height: 0;
}

@container (max-width: 400px) {
  .metrics-row {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
