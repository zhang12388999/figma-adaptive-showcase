<script setup lang="ts">
import { computed, ref } from 'vue'
import ModuleHeader from '@/components/foundation/ModuleHeader.vue'
import dropdownArrow from '@/assets/figma/batch1c/dropdown-arrow.svg'
import ring1 from '@/assets/civil/ring-1.svg'
import ring2 from '@/assets/civil/ring-2.svg'
import ring3 from '@/assets/civil/ring-3.svg'
import ring4 from '@/assets/civil/ring-4.svg'
import iconBuilding from '@/assets/civil/icon-building.svg'
import iconTempOrange from '@/assets/civil/icon-temp-orange.svg'
import iconTempBlue from '@/assets/civil/icon-temp-blue.svg'
import iconTempGreen from '@/assets/civil/icon-temp-green.svg'

const selectedArea = ref('区域A')

const presets: Record<string, { label: string; value: string; icon: string }[]> = {
  区域A: [
    { label: '共计采集点', value: '18761', icon: iconBuilding },
    { label: '最高室温(℃)', value: '28.78', icon: iconTempOrange },
    { label: '最低室温(℃)', value: '12.45', icon: iconTempBlue },
    { label: '平均室温(℃)', value: '18.21', icon: iconTempGreen }
  ],
  区域B: [
    { label: '共计采集点', value: '15420', icon: iconBuilding },
    { label: '最高室温(℃)', value: '27.34', icon: iconTempOrange },
    { label: '最低室温(℃)', value: '14.12', icon: iconTempBlue },
    { label: '平均室温(℃)', value: '19.05', icon: iconTempGreen }
  ]
}

const items = computed(() => presets[selectedArea.value] ?? presets['区域A'])
</script>

<template>
  <div class="region-temp-wide">
    <ModuleHeader title="区域室温">
      <template #right>
        <div class="header-right-group">
          <span class="header-count">共计30个区域</span>
          <label class="header-select">
            <select v-model="selectedArea">
              <option value="区域A">区域A</option>
              <option value="区域B">区域B</option>
            </select>
            <img :src="dropdownArrow" alt="" class="select-arrow" width="10" height="6" />
          </label>
        </div>
      </template>
    </ModuleHeader>

    <div class="card-body">
      <div class="kpi-grid">
        <div v-for="item in items" :key="item.label" class="kpi-card">
          <div class="ring-visual">
            <img :src="ring1" alt="" class="ring-layer ring-1" />
            <img :src="ring2" alt="" class="ring-layer ring-2" />
            <div class="ring-arc-wrap arc-a">
              <img :src="ring3" alt="" class="ring-arc-img" />
            </div>
            <div class="ring-arc-wrap arc-b">
              <img :src="ring4" alt="" class="ring-arc-img" />
            </div>
            <img :src="item.icon" alt="" class="center-icon" />
          </div>

          <div class="kpi-text">
            <div class="kpi-label" :title="item.label">{{ item.label }}</div>
            <div class="kpi-value tabular-nums">{{ item.value }}</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="less">
.region-temp-wide {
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
  background: var(--card-background, rgba(10, 24, 51, 0.8));
}

.kpi-grid {
  width: 100%;
  min-height: 100%;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: var(--spacing-gap-xs, 8px);
}

.kpi-card {
  background: var(--surface-fill-25, rgba(28, 70, 146, 0.25));
  padding: 12px 12px 16px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-gap-xs, 8px);
  min-width: 0;
}

.ring-visual {
  position: relative;
  width: 86px;
  height: 86px;
  flex-shrink: 0;
}

.ring-layer {
  position: absolute;
  display: block;
}

.ring-1 {
  inset: 0;
  width: 100%;
  height: 100%;
}

.ring-2 {
  inset: 9.77%;
  width: 80.46%;
  height: 80.46%;
}

.ring-arc-wrap {
  position: absolute;
  inset: 0;

  &.arc-a {
    transform: rotate(-112.7deg);
  }

  &.arc-b {
    transform: rotate(67.3deg);
  }
}

.ring-arc-img {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 50%;
  left: 47.01%;
  width: 52.99%;
  height: 50%;
  display: block;
}

.center-icon {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 26px;
  height: 26px;
  transform: translate(-50%, -50%);
  display: block;
}

.kpi-text {
  width: 100%;
  min-width: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--spacing-gap-xxxxs, 2px);
}

.kpi-label {
  width: 100%;
  font-size: var(--font-size-base, 16px);
  color: var(--text-secondary-color, rgba(255, 255, 255, 0.88));
  text-align: center;
  line-height: 1.15;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.kpi-value {
  font-size: var(--font-size-heading-3, 26px);
  font-weight: var(--font-weight-medium, 500);
  color: var(--text-color, #ffffff);
  line-height: 1.1;
  white-space: nowrap;
}

@container (max-width: 680px) {
  .kpi-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@container (max-width: 470px) {
  .header-select {
    width: 112px;
  }
}

@container (max-width: 360px) {
  .header-count {
    display: none;
  }

  .kpi-grid {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
