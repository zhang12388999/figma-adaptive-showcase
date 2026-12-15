<script setup lang="ts">
import ModuleHeader from '@/components/foundation/ModuleHeader.vue'
import LoadForecastChart from '@/components/foundation/LoadForecastChart.vue'
</script>

<template>
  <div class="load-wide-card">
    <ModuleHeader title="负荷预测与实际供热" />

    <div class="card-body">
      <div class="left-metrics">
        <div class="vert-card">
          <div class="vert-header">
            <span class="vert-square square-blue" />
            <span class="vert-label">实测值(MW)</span>
          </div>
          <div class="vert-val tabular-nums">55.4</div>
        </div>
        <div class="vert-card">
          <div class="vert-header">
            <span class="vert-square square-yellow" />
            <span class="vert-label">预测值(MW)</span>
          </div>
          <div class="vert-val tabular-nums">55.4</div>
        </div>
      </div>

      <div class="chart-wrap">
        <LoadForecastChart />
      </div>
    </div>
  </div>
</template>

<style scoped lang="less">
.load-wide-card {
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
  gap: var(--spacing-gap-sm, 10px);
  padding: var(--spacing-padding-base, 12px);
  background: var(--card-background, rgba(10, 24, 51, 0.8));
}

.left-metrics {
  width: 140px;
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  gap: var(--spacing-gap-xs, 8px);
}

.vert-card {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
}

.vert-header {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: var(--spacing-padding-xs, 8px) var(--spacing-padding-base, 12px);
  background: var(--surface-fill-75, rgba(28, 70, 146, 0.75));
}

.vert-square {
  width: 12px;
  height: 12px;
  flex-shrink: 0;

  &.square-blue { background: var(--data-blue-100, #00aaff); }
  &.square-yellow { background: var(--data-yellow-100, #f0c014); }
}

.vert-label {
  font-size: var(--font-size-base, 16px);
  color: var(--text-secondary-color, rgba(255, 255, 255, 0.88));
  white-space: nowrap;
}

.vert-val {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 8px;
  background: var(--surface-fill-25, rgba(28, 70, 146, 0.25));
  font-size: var(--font-size-lg, 18px);
  font-weight: var(--font-weight-medium, 500);
  color: var(--text-color, #ffffff);
}

.chart-wrap {
  flex: 1;
  min-width: 0;
  min-height: 0;
}

@container (max-width: 460px) {
  .card-body {
    flex-direction: column;
  }
  .left-metrics {
    width: 100%;
    flex-direction: row;
  }
}
</style>
