<script setup lang="ts">
import { computed } from 'vue'
import ModuleHeader from '@/components/foundation/ModuleHeader.vue'
import SevenDayTempChart from '@/components/foundation/SevenDayTempChart.vue'
import { useStressMode } from '@/workbench/context'

const stressMode = useStressMode()
const mainValue = computed(() => (stressMode?.value ? '1255.4' : '55.4'))
</script>

<template>
  <div class="forecast-default">
    <ModuleHeader title="未来七天天气预报" />

    <div class="card-body">
      <div class="summary-grid">
        <div class="hero-metric">
          <div class="hero-header">
            <span class="hero-square" />
            <span class="hero-label" title="今日预测气温">今日预测气温</span>
          </div>
          <div class="hero-value tabular-nums">{{ mainValue }}</div>
        </div>

        <div class="metric-col">
          <div class="metric-row">
            <span class="bar-indicator bar-yellow" />
            <span class="metric-label" title="热量(MV)">热量(MV)</span>
            <span class="metric-val tabular-nums">25.3</span>
          </div>
          <div class="metric-row">
            <span class="bar-indicator bar-orange" />
            <span class="metric-label" title="一次指导温度(℃)">一次指导温度(℃)</span>
            <span class="metric-val tabular-nums">48.5</span>
          </div>
        </div>

        <div class="metric-col">
          <div class="metric-row">
            <span class="bar-indicator bar-green" />
            <span class="metric-label" title="二次指导供温(℃)">二次指导供温(℃)</span>
            <span class="metric-val tabular-nums">32.4</span>
          </div>
          <div class="metric-row">
            <span class="bar-indicator bar-lime" />
            <span class="metric-label" title="二次指导回温(℃)">二次指导回温(℃)</span>
            <span class="metric-val tabular-nums">25.3</span>
          </div>
        </div>
      </div>

      <div class="chart-wrap">
        <SevenDayTempChart />
      </div>
    </div>
  </div>
</template>

<style scoped lang="less">
.forecast-default {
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

.summary-grid {
  flex-shrink: 0;
  display: grid;
  grid-template-columns: 160px minmax(0, 1fr) minmax(0, 1fr);
  gap: var(--spacing-gap-xxs, 6px);
}

.hero-metric {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.hero-header {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: var(--spacing-padding-xs, 8px) var(--spacing-padding-base, 12px);
  background: var(--surface-fill-75, rgba(28, 70, 146, 0.75));
}

.hero-square {
  width: 12px;
  height: 12px;
  flex-shrink: 0;
  background: var(--data-blue-100, #00aaff);
}

.hero-label {
  min-width: 0;
  max-width: 100%;
  font-size: var(--font-size-lg, 18px);
  line-height: 24px;
  color: var(--text-secondary-color, rgba(255, 255, 255, 0.88));
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.hero-value {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 8px 12px;
  background: var(--surface-fill-25, rgba(28, 70, 146, 0.25));
  font-size: var(--font-size-subheading-2, 20px);
  font-weight: var(--font-weight-medium, 500);
  line-height: 26px;
  color: var(--text-color, #ffffff);
}

.metric-col {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-gap-xxs, 6px);
  min-width: 0;
}

.metric-row {
  flex: 1;
  display: flex;
  align-items: center;
  gap: var(--spacing-gap-xxs, 6px);
  padding: 6px 12px 6px 8px;
  background: var(--surface-fill-25, rgba(28, 70, 146, 0.25));
  min-width: 0;
}

.bar-indicator {
  width: 4px;
  height: 22px;
  flex-shrink: 0;

  &.bar-yellow {
    background: var(--data-yellow-100, #f0c014);
  }
  &.bar-orange {
    background: var(--data-orange-100, #ff6d04);
  }
  &.bar-green {
    background: var(--data-green-100, #21e7b5);
  }
  &.bar-lime {
    background: var(--data-lime-100, #83c71b);
  }
}

.metric-label {
  flex: 1;
  min-width: 0;
  font-size: var(--font-size-base, 16px);
  line-height: 1.2;
  color: var(--text-secondary-color, rgba(255, 255, 255, 0.88));
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.metric-val {
  flex-shrink: 0;
  font-size: var(--font-size-lg, 18px);
  font-weight: var(--font-weight-medium, 500);
  line-height: 1;
  color: var(--text-color, #ffffff);
}

.chart-wrap {
  flex: 1;
  min-height: 140px;
}

@container (max-width: 500px) {
  .summary-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .hero-metric {
    grid-column: 1 / -1;
  }
}

@container (max-width: 360px) {
  .summary-grid {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
