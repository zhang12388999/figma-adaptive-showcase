<script setup lang="ts">
import { computed, ref } from 'vue'
import ModuleHeader from '@/components/foundation/ModuleHeader.vue'
import iconWaterDrop from '@/assets/civil/icon-water-drop.svg'

type EnergyTab = '热耗' | '水耗' | '电耗'
const activeTab = ref<EnergyTab>('电耗')

const presets: Record<EnergyTab, { rank: string; badgeClass: string; barClass: string; name: string; value: string; width: number }[]> = {
  电耗: [
    { rank: 'NO.1', badgeClass: 'badge-no1', barClass: 'fill-yellow', name: '1#热力站', value: '355.7', width: 58 },
    { rank: 'NO.2', badgeClass: 'badge-no2', barClass: 'fill-green', name: '1#热力站', value: '355.7', width: 58 },
    { rank: 'NO.3', badgeClass: 'badge-no3', barClass: 'fill-blue', name: '1#热力站', value: '355.7', width: 58 },
    { rank: 'NO.4', badgeClass: 'badge-no3', barClass: 'fill-blue', name: '1#热力站', value: '355.7', width: 58 }
  ],
  热耗: [
    { rank: 'NO.1', badgeClass: 'badge-no1', barClass: 'fill-yellow', name: '2#热力站', value: '628.4', width: 72 },
    { rank: 'NO.2', badgeClass: 'badge-no2', barClass: 'fill-green', name: '1#热力站', value: '512.0', width: 60 },
    { rank: 'NO.3', badgeClass: 'badge-no3', barClass: 'fill-blue', name: '3#热力站', value: '445.2', width: 52 },
    { rank: 'NO.4', badgeClass: 'badge-no3', barClass: 'fill-blue', name: '4#热力站', value: '390.8', width: 45 }
  ],
  水耗: [
    { rank: 'NO.1', badgeClass: 'badge-no1', barClass: 'fill-yellow', name: '3#热力站', value: '184.2', width: 68 },
    { rank: 'NO.2', badgeClass: 'badge-no2', barClass: 'fill-green', name: '2#热力站', value: '162.5', width: 58 },
    { rank: 'NO.3', badgeClass: 'badge-no3', barClass: 'fill-blue', name: '1#热力站', value: '141.9', width: 50 },
    { rank: 'NO.4', badgeClass: 'badge-no3', barClass: 'fill-blue', name: '4#热力站', value: '118.4', width: 42 }
  ]
}

const items = computed(() => presets[activeTab.value])
</script>

<template>
  <div class="energy-ranking">
    <ModuleHeader title="能耗排行" />

    <div class="card-body">
      <div class="toolbar-row">
        <span class="total-count">共计100个</span>
        <div class="tab-group" role="tablist">
          <button
            v-for="tab in (['热耗', '水耗', '电耗'] as EnergyTab[])"
            :key="tab"
            type="button"
            class="tab-btn"
            :class="{ active: activeTab === tab }"
            @click="activeTab = tab"
          >
            {{ tab }}
          </button>
        </div>
      </div>

      <div class="rank-list">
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
  </div>
</template>

<style scoped lang="less">
.energy-ranking {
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

.toolbar-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding-left: var(--spacing-padding-xs, 8px);
  flex-shrink: 0;
}

.total-count {
  font-size: var(--font-size-base, 16px);
  color: var(--text-secondary-color, rgba(255, 255, 255, 0.88));
  white-space: nowrap;
}

.tab-group {
  display: inline-flex;
  align-items: center;
  flex-shrink: 0;
}

.tab-btn {
  height: 32px;
  padding: 4px 12px;
  margin-right: -2px;
  background: var(--surface-decoration-background, #0a1833);
  border: var(--tab-border-width, 2px) solid var(--content-border-color, rgba(0, 170, 255, 0.5));
  color: var(--text-secondary-color, rgba(255, 255, 255, 0.88));
  font-size: var(--font-size-base, 16px);
  font-family: inherit;
  cursor: pointer;

  &:last-child {
    margin-right: 0;
  }

  &.active {
    position: relative;
    z-index: 1;
    background: var(--content-active-background, #0f2750);
    border-color: var(--tab-filter-active-border-color, #00aaff);
    color: var(--content-active-color, #ffffff);
    font-weight: var(--font-weight-medium, 500);
  }
}

.rank-list {
  flex: 1;
  min-height: 0;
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

@container (max-width: 320px) {
  .total-count {
    display: none;
  }
}
</style>
