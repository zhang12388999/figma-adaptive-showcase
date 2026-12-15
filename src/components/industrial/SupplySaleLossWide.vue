<script setup lang="ts">
import ModuleHeader from '@/components/foundation/ModuleHeader.vue'
import lossHeatIcon from '@/assets/figma/batch2a/loss-heat-icon.svg'
import lossSaleIcon from '@/assets/figma/batch2a/loss-sale-icon.svg'
import lossNetIcon from '@/assets/figma/batch2a/loss-net-icon.svg'

const days = ['5月20日', '5月21日', '5月22日']
const items = [
  { label: '供热量(t)', value: '0.57', icon: lossHeatIcon, theme: 'yellow' },
  { label: '售热量(t)', value: '2.24', icon: lossSaleIcon, theme: 'green' },
  { label: '网损(t)', value: '1.32', icon: lossNetIcon, theme: 'blue' }
]
</script>

<template>
  <div class="loss-wide-card">
    <ModuleHeader title="供售网损" />

    <div class="card-body">
      <div class="days-grid">
        <div v-for="day in days" :key="day" class="day-col">
          <div class="day-header">{{ day }}</div>
          <div v-for="item in items" :key="item.label" class="metric-row">
            <span class="icon-badge" :class="`badge-${item.theme}`">
              <img :src="item.icon" alt="" width="16" height="16" />
            </span>
            <span class="metric-label" :title="item.label">{{ item.label }}</span>
            <span class="metric-val tabular-nums">{{ item.value }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="less">
.loss-wide-card {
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

.days-grid {
  width: 100%;
  height: 100%;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--spacing-gap-xs, 8px);
}

.day-col {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: var(--spacing-gap-xxs, 6px);
}

.day-header {
  min-height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--surface-fill-50, rgba(28, 70, 146, 0.5));
  font-size: var(--font-size-base, 16px);
  color: var(--text-secondary-color, rgba(255, 255, 255, 0.88));
  white-space: nowrap;
}

.metric-row {
  flex: 1;
  min-height: 0;
  display: flex;
  align-items: center;
  gap: var(--spacing-gap-xs, 8px);
  padding: 6px 12px 6px 8px;
  background: var(--surface-fill-25, rgba(28, 70, 146, 0.25));
}

.icon-badge {
  width: 28px;
  height: 22px;
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 4px;
  border: 1.5px solid transparent;

  &.badge-yellow {
    background: rgba(240, 192, 20, 0.14);
    border-color: rgba(240, 192, 20, 0.75);
  }
  &.badge-green {
    background: rgba(33, 231, 181, 0.14);
    border-color: rgba(33, 231, 181, 0.75);
  }
  &.badge-blue {
    background: rgba(0, 170, 255, 0.14);
    border-color: rgba(0, 170, 255, 0.75);
  }
}

.metric-label {
  flex: 1;
  min-width: 0;
  font-size: var(--font-size-base, 16px);
  color: var(--text-secondary-color, rgba(255, 255, 255, 0.88));
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.metric-val {
  flex-shrink: 0;
  font-size: var(--font-size-lg, 18px);
  font-weight: var(--font-weight-medium, 500);
  color: var(--text-color, #ffffff);
}

@container (max-width: 480px) {
  .days-grid {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
