<script setup lang="ts">
import ModuleHeader from '@/components/foundation/ModuleHeader.vue'

const topMetrics = [
  { label: '入网户数', value: '275641', color: '#f0c014' },
  { label: '总收费率', value: '92.58%', color: '#ff6d04' }
]

const ranks = [
  { rank: 'NO.1', badgeClass: 'badge-no1', name: '分公司1', pct: '78.52%', width: 58 },
  { rank: 'NO.2', badgeClass: 'badge-no2', name: '分公司1', pct: '78.52%', width: 58 },
  { rank: 'NO.3', badgeClass: 'badge-no3', name: '分公司1', pct: '78.52%', width: 58 },
  { rank: 'NO.4', badgeClass: 'badge-no3', name: '分公司1', pct: '78.52%', width: 58 }
]
</script>

<template>
  <div class="billing-stats">
    <ModuleHeader title="收费统计" />

    <div class="card-body">
      <div class="top-grid">
        <div v-for="m in topMetrics" :key="m.label" class="top-card">
          <span class="bar-indicator" :style="{ background: m.color }" />
          <span class="top-label" :title="m.label">{{ m.label }}</span>
          <span class="top-val tabular-nums">{{ m.value }}</span>
        </div>
      </div>

      <div class="rank-list">
        <div v-for="item in ranks" :key="item.rank" class="rank-item">
          <div class="rank-head">
            <div class="rank-left">
              <span class="rank-badge" :class="item.badgeClass">{{ item.rank }}</span>
              <span class="rank-name" :title="item.name">{{ item.name }}</span>
            </div>
            <span class="rank-pct tabular-nums">{{ item.pct }}</span>
          </div>
          <div class="progress-track">
            <div class="progress-fill" :style="{ width: `${item.width}%` }" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="less">
.billing-stats {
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

.rank-list {
  flex: 1;
  min-height: 0;
  padding: var(--spacing-padding-xs, 8px);
  display: flex;
  flex-direction: column;
  gap: var(--spacing-gap-base, 12px);
}

.rank-item {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-gap-xs, 8px);
}

.rank-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  min-width: 0;
}

.rank-left {
  display: flex;
  align-items: center;
  gap: var(--spacing-gap-xs, 8px);
  min-width: 0;
  flex: 1;
}

.rank-badge {
  width: 50px;
  min-height: 24px;
  padding: 2px 4px;
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: var(--font-size-sm, 14px);
  font-weight: var(--font-weight-medium, 500);
  color: var(--text-color, #ffffff);
  border: var(--list-alarm-border-width, 2px) solid;

  &.badge-no1 {
    background: var(--data-yellow-deep-50, rgba(85, 63, 1, 0.5));
    border-color: var(--data-yellow-100, #f0c014);
  }

  &.badge-no2 {
    background: var(--data-green-deep-50, rgba(1, 80, 55, 0.5));
    border-color: var(--data-green-100, #21e7b5);
  }

  &.badge-no3 {
    background: var(--data-blue-deep-50, rgba(20, 50, 104, 0.5));
    border-color: var(--data-blue-100, #00aaff);
  }
}

.rank-name {
  min-width: 0;
  font-size: var(--font-size-base, 16px);
  font-weight: var(--font-weight-medium, 500);
  color: var(--text-secondary-color, rgba(255, 255, 255, 0.88));
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.rank-pct {
  flex-shrink: 0;
  font-size: var(--font-size-lg, 18px);
  font-weight: var(--font-weight-medium, 500);
  color: var(--text-color, #ffffff);
  white-space: nowrap;
}

.progress-track {
  width: 100%;
  height: 6px;
  background: var(--surface-fill-75, rgba(28, 70, 146, 0.75));
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, rgba(28, 70, 146, 0.9) 0%, #00aaff 100%);
}

@container (max-width: 360px) {
  .top-grid {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
