<script setup lang="ts">
import { computed, ref } from 'vue'
import ModuleHeader from '@/components/foundation/ModuleHeader.vue'
import dropdownArrow from '@/assets/figma/batch1c/dropdown-arrow.svg'

const selectedNetwork = ref('热网A')

const presets: Record<string, [ { label: string; value: string; color: string }[], { label: string; value: string; color: string }[] ]> = {
  热网A: [
    [
      { label: '共计采集点', value: '18761', color: 'yellow' },
      { label: '最高室温(℃)', value: '28.78', color: 'green' }
    ],
    [
      { label: '最低室温(℃)', value: '12.45', color: 'blue' },
      { label: '平均室温(℃)', value: '18.21', color: 'blue' }
    ]
  ],
  热网B: [
    [
      { label: '共计采集点', value: '15420', color: 'yellow' },
      { label: '最高室温(℃)', value: '27.34', color: 'green' }
    ],
    [
      { label: '最低室温(℃)', value: '14.12', color: 'blue' },
      { label: '平均室温(℃)', value: '19.05', color: 'blue' }
    ]
  ]
}

const columns = computed(() => presets[selectedNetwork.value] ?? presets['热网A'])
</script>

<template>
  <div class="region-temp-compact">
    <ModuleHeader title="区域室温">
      <template #right>
        <div class="header-right-group">
          <span class="header-count">共计30个区域</span>
          <label class="header-select">
            <select v-model="selectedNetwork">
              <option value="热网A">热网A</option>
              <option value="热网B">热网B</option>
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
.region-temp-compact {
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
  font-weight: var(--font-weight-medium, 500);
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
  background: var(--content-background, #0a1833);
}

.metrics-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--spacing-gap-xxs, 6px);
}

.metrics-col {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-gap-xxs, 6px);
  min-width: 0;
}

.metric-row {
  min-height: 36px;
  padding: 6px 12px 6px 8px;
  background: var(--surface-fill-25, rgba(28, 70, 146, 0.25));
  display: flex;
  align-items: center;
  gap: var(--spacing-gap-xxs, 6px);
}

.bar-indicator {
  width: 4px;
  height: 22px;
  flex-shrink: 0;

  &.bar-yellow {
    background: var(--data-yellow-100, #f0c014);
  }

  &.bar-green {
    background: var(--data-green-100, #21e7b5);
  }

  &.bar-blue {
    background: var(--data-blue-100, #00aaff);
  }
}

.metric-label {
  flex: 1;
  min-width: 0;
  font-size: var(--font-size-base, 16px);
  color: var(--text-secondary-color, rgba(255, 255, 255, 0.88));
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.metric-val {
  flex-shrink: 0;
  font-size: var(--font-size-lg, 18px);
  font-weight: var(--font-weight-medium, 500);
  color: var(--text-color, #ffffff);
  text-align: right;
  white-space: nowrap;
}

@container (max-width: 470px) {
  .header-select {
    width: 112px;
  }
}

@container (max-width: 380px) {
  .header-count {
    display: none;
  }

  .metrics-grid {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
