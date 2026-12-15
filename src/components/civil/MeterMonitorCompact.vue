<script setup lang="ts">
import { ref } from 'vue'
import ModuleHeader from '@/components/foundation/ModuleHeader.vue'
import dropdownArrow from '@/assets/figma/batch1c/dropdown-arrow.svg'

const selectedMeter = ref('表记A')

const columns = [
  [
    { label: '供温(℃)', value: '11.6', color: 'yellow' },
    { label: '回温(℃)', value: '11.2', color: 'yellow' }
  ],
  [
    { label: '供压(MPa)', value: '21.6', color: 'green' },
    { label: '回压(MPa)', value: '0.5', color: 'green' }
  ],
  [
    { label: '瞬时供流(t/h)', value: '31.2', color: 'blue' },
    { label: '瞬时回流(t/h)', value: '11.3', color: 'blue' }
  ]
]
</script>

<template>
  <div class="meter-monitor-compact">
    <ModuleHeader title="表计监测">
      <template #right>
        <div class="header-right-group">
          <span class="header-count">共计10个表计</span>
          <label class="header-select">
            <select v-model="selectedMeter">
              <option value="表记A">表记A</option>
              <option value="表记B">表记B</option>
            </select>
            <img :src="dropdownArrow" alt="" class="select-arrow" width="10" height="6" />
          </label>
        </div>
      </template>
    </ModuleHeader>

    <div class="card-body">
      <div class="metrics-grid">
        <div v-for="(col, cIdx) in columns" :key="cIdx" class="metrics-col">
          <div v-for="m in col" :key="m.label" class="metric-row">
            <span class="bar-indicator" :class="`bar-${m.color}`" />
            <span class="metric-label" :title="m.label">{{ m.label }}</span>
            <span class="metric-val tabular-nums">{{ m.value }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="less">
.meter-monitor-compact {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  container-type: inline-size;
}

.header-right-group {
  display: flex;
  align-items: center;
  gap: 12px;
}

.header-count {
  font-size: var(--font-size-base, 16px);
  color: var(--text-secondary-color, rgba(255, 255, 255, 0.88));
  white-space: nowrap;
}

.header-select {
  position: relative;
  display: inline-flex;
  align-items: center;
  width: 160px;
  height: 32px;
  background: var(--content-background, #0a1833);
  border: var(--dropdown-border-width, 2px) solid var(--dropdown-border-color, rgba(0, 170, 255, 0.5));

  select {
    width: 100%;
    height: 100%;
    padding: 0 30px 0 12px;
    border: none;
    outline: none;
    background: transparent;
    color: var(--dropdown-text-color, #ffffff);
    font-size: var(--font-size-base, 16px);
    font-weight: var(--font-weight-medium, 500);
    appearance: none;
    cursor: pointer;

    option {
      background: #0a1833;
      color: #fff;
    }
  }
}

.select-arrow {
  position: absolute;
  right: 12px;
  pointer-events: none;
}

.card-body {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: var(--spacing-padding-base, 12px);
  background: var(--card-background, rgba(10, 24, 51, 0.8));
}

.metrics-grid {
  width: 100%;
  height: 100%;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--spacing-gap-xs, 8px);
}

.metrics-col {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: var(--spacing-gap-xxs, 6px);
}

.metric-row {
  flex: 1;
  min-height: 0;
  display: flex;
  align-items: center;
  gap: var(--spacing-gap-xxs, 6px);
  padding: 6px 10px 6px 8px;
  background: var(--surface-fill-25, rgba(28, 70, 146, 0.25));
}

.bar-indicator {
  width: 4px;
  height: 22px;
  flex-shrink: 0;

  &.bar-yellow { background: var(--data-yellow-100, #f0c014); }
  &.bar-green { background: var(--data-green-100, #21e7b5); }
  &.bar-blue { background: var(--data-blue-100, #00aaff); }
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
  .header-count {
    display: none;
  }
  .header-select {
    width: 112px;
  }
  .metrics-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@container (max-width: 320px) {
  .metrics-grid {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
