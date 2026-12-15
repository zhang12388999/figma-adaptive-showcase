<script setup lang="ts">
import { ref } from 'vue'
import ModuleHeader from '@/components/foundation/ModuleHeader.vue'
import dropdownArrow from '@/assets/figma/batch1c/dropdown-arrow.svg'
import pedestalDiamondSm from '@/assets/civil/pedestal-diamond-sm.svg'
import pedestalBeam from '@/assets/civil/pedestal-beam.svg'
import pedestalDiamondLg from '@/assets/civil/pedestal-diamond-lg.svg'
import pedestalHex from '@/assets/civil/pedestal-hex.svg'
import iconFlame from '@/assets/civil/icon-flame.svg'

const selectedOption = ref('下拉单选')

const items = [
  { label: '热量(MW)', value: '876.1' },
  { label: '流量(t/h)', value: '2876.3' },
  { label: '平均流量(kg/h*m2)', value: '1024.4' },
  { label: '热单耗(W/㎡)', value: '76.8' }
]
</script>

<template>
  <div class="network-stats-wide">
    <ModuleHeader title="热网统计">
      <template #right>
        <div class="header-right-group">
          <span class="header-count">共计10个热源</span>
          <label class="header-select">
            <select v-model="selectedOption">
              <option value="下拉单选">下拉单选</option>
              <option value="全部热网">全部热网</option>
            </select>
            <img :src="dropdownArrow" alt="" class="select-arrow" width="10" height="6" />
          </label>
        </div>
      </template>
    </ModuleHeader>

    <div class="card-body">
      <div class="kpi-grid">
        <div v-for="item in items" :key="item.label" class="kpi-card">
          <div class="pedestal-wrap">
            <img :src="pedestalBeam" alt="" class="pedestal-beam" />
            <img :src="pedestalDiamondLg" alt="" class="pedestal-diamond-lg" />
            <img :src="pedestalDiamondSm" alt="" class="pedestal-diamond-sm" />
            <img :src="pedestalHex" alt="" class="pedestal-hex" />
            <img :src="iconFlame" alt="" class="pedestal-icon" />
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
.network-stats-wide {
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
  padding: var(--spacing-padding-base, 12px);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-gap-ms, 16px);
  min-width: 0;
}

.pedestal-wrap {
  position: relative;
  width: 74px;
  height: 100px;
  flex-shrink: 0;
}

.pedestal-beam {
  position: absolute;
  left: 4px;
  top: 0;
  width: 66px;
  height: 92px;
  display: block;
}

.pedestal-diamond-lg {
  position: absolute;
  left: 3px;
  top: 60px;
  width: 68px;
  height: 33px;
  display: block;
}

.pedestal-diamond-sm {
  position: absolute;
  left: 22px;
  top: 84px;
  width: 30px;
  height: 14px;
  display: block;
}

.pedestal-hex {
  position: absolute;
  left: 15px;
  top: 26px;
  width: 44px;
  height: 44px;
  display: block;
}

.pedestal-icon {
  position: absolute;
  left: 23px;
  top: 34px;
  width: 28px;
  height: 28px;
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
