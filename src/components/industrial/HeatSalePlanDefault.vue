<script setup lang="ts">
import ModuleHeader from '@/components/foundation/ModuleHeader.vue'

const plans = [
  {
    label: '月度计划',
    color: '#00aaff',
    pct: 52,
    actual: '215.6',
    done: '200',
    total: '120'
  },
  {
    label: '年度计划',
    color: '#f0c014',
    pct: 52,
    actual: '215.6',
    done: '200',
    total: '120'
  }
]
</script>

<template>
  <div class="plan-card">
    <ModuleHeader title="售热计划完成情况" />

    <div class="card-body">
      <div class="plans-grid">
        <div v-for="plan in plans" :key="plan.label" class="plan-group">
          <div class="bar-column">
            <div class="bar-track-wrap">
              <div class="bar-track">
                <div
                  class="bar-fill"
                  :style="{ height: `${plan.pct}%`, backgroundColor: plan.color }"
                />
              </div>
            </div>
            <div class="bar-label">{{ plan.label }}</div>
          </div>

          <div class="metrics-column">
            <div class="stat-box">
              <div class="stat-header" title="实际值(t/h)">实际值(t/h)</div>
              <div class="stat-body tabular-nums">{{ plan.actual }}</div>
            </div>
            <div class="stat-box">
              <div class="stat-header" title="完成/计划(万t)">完成/计划(万t)</div>
              <div class="stat-body tabular-nums">
                <span :style="{ color: plan.color }">{{ plan.done }}</span>
                <span class="val-divider">|</span>
                <span>{{ plan.total }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="less">
.plan-card {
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
}

.plans-grid {
  width: 100%;
  height: 100%;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--spacing-gap-sm, 10px);
}

.plan-group {
  min-width: 0;
  min-height: 0;
  display: flex;
  gap: var(--spacing-gap-xxs, 6px);
}

.bar-column {
  width: 76px;
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  background: var(--surface-fill-25, rgba(28, 70, 146, 0.25));
}

.bar-track-wrap {
  flex: 1;
  min-height: 80px;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  padding-top: 8px;
  border-bottom: var(--border-width-md, 2px) solid var(--surface-fill-100, #1c4692);
}

.bar-track {
  width: 24px;
  height: 100%;
  display: flex;
  align-items: flex-end;
  background: var(--surface-fill-25, rgba(28, 70, 146, 0.25));
}

.bar-fill {
  width: 100%;
}

.bar-label {
  height: 36px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: var(--font-size-base, 16px);
  color: var(--text-color, #ffffff);
  white-space: nowrap;
}

.metrics-column {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: var(--spacing-gap-xs, 8px);
}

.stat-box {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
}

.stat-header {
  min-width: 0;
  max-width: 100%;
  padding: var(--spacing-padding-xxs, 6px) var(--spacing-padding-ms, 16px);
  text-align: center;
  background: var(--surface-fill-50, rgba(28, 70, 146, 0.5));
  font-size: var(--font-size-base, 16px);
  color: var(--text-secondary-color, rgba(255, 255, 255, 0.88));
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.stat-body {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  background: var(--surface-fill-25, rgba(28, 70, 146, 0.25));
  font-size: 22px;
  font-weight: var(--font-weight-medium, 500);
  color: var(--text-color, #ffffff);
  white-space: nowrap;
}

.val-divider {
  color: rgba(255, 255, 255, 0.25);
  font-weight: 400;
}

@container (max-width: 400px) {
  .plans-grid {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
