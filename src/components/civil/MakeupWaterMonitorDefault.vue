<script setup lang="ts">
import ModuleHeader from '@/components/foundation/ModuleHeader.vue'
import iconWaterDrop from '@/assets/civil/icon-water-drop.svg'

const items = [
  { rank: 'NO.1', badgeClass: 'badge-no1', barClass: 'fill-yellow', name: '补水点名称单位', value: '1145.46', width: 58 },
  { rank: 'NO.2', badgeClass: 'badge-no2', barClass: 'fill-green', name: '补水点名称单位', value: '1145.46', width: 58 },
  { rank: 'NO.3', badgeClass: 'badge-no3', barClass: 'fill-blue', name: '补水点名称单位', value: '1145.46', width: 58 },
  { rank: 'NO.4', badgeClass: 'badge-no3', barClass: 'fill-blue', name: '补水点名称单位', value: '1145.46', width: 58 }
]
</script>

<template>
  <div class="makeup-water">
    <ModuleHeader title="补水监测" />

    <div class="card-body">
      <div v-for="item in items" :key="item.rank" class="rank-item">
        <div class="rank-head">
          <div class="rank-left">
            <span class="rank-badge" :class="item.badgeClass">{{ item.rank }}</span>
            <span class="rank-name" :title="item.name">{{ item.name }}</span>
          </div>
          <span class="rank-val tabular-nums">{{ item.value }}</span>
        </div>
        <div class="progress-track">
          <div class="progress-fill" :class="item.barClass" :style="{ width: `${item.width}%` }">
            <img :src="iconWaterDrop" alt="" class="water-knob" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="less">
.makeup-water {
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

.rank-item {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-gap-xs, 8px);
  flex-shrink: 0;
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

.rank-val {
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
  position: relative;
  margin-bottom: 4px;
}

.progress-fill {
  position: relative;
  height: 100%;

  &.fill-yellow {
    background: linear-gradient(90deg, rgba(28, 70, 146, 0.75) 0%, #f0c014 100%);
  }

  &.fill-green {
    background: linear-gradient(90deg, rgba(28, 70, 146, 0.75) 0%, #21e7b5 100%);
  }

  &.fill-blue {
    background: linear-gradient(90deg, rgba(28, 70, 146, 0.75) 0%, #00aaff 100%);
  }
}

.water-knob {
  position: absolute;
  right: -8px;
  top: 50%;
  transform: translateY(-50%);
  width: 16px;
  height: 16px;
  display: block;
}
</style>
