<script setup lang="ts">
import { ref } from 'vue'
import ModuleHeader from '@/components/foundation/ModuleHeader.vue'
import dropdownArrow from '@/assets/figma/batch1c/dropdown-arrow.svg'
import meterPedestal from '@/assets/figma/batch2b/meter-pedestal.svg'
import ovSupplyTemp from '@/assets/figma/batch3a/ov-supply-temp.svg'
import ovReturnTemp from '@/assets/figma/batch3a/ov-return-temp.svg'
import ovSupplyPress from '@/assets/figma/batch3a/ov-supply-press.svg'
import ovReturnPress from '@/assets/figma/batch3a/ov-return-press.svg'
import ovFlow from '@/assets/figma/batch3a/ov-flow.svg'
import ovHeat from '@/assets/figma/batch3a/ov-heat.svg'

const selectedOption = ref('下拉单选')

const items = [
  { label: '供温(℃)', value: '58.6', color: '#f0c014', icon: ovSupplyTemp },
  { label: '回温(℃)', value: '38.6', color: '#ff8a00', icon: ovReturnTemp },
  { label: '供压(MPa)', value: '3.1', color: '#21e7b5', icon: ovSupplyPress },
  { label: '回压(MPa)', value: '2.6', color: '#83c71b', icon: ovReturnPress },
  { label: '流量(t/h)', value: '258.6', color: '#00aaff', icon: ovFlow },
  { label: '热量(MW)', value: '38.2', color: '#ff6d04', icon: ovHeat }
]
</script>

<template>
  <div class="civil-heat-wide">
    <ModuleHeader title="热源概览">
      <template #right>
        <div class="header-right-group">
          <span class="header-count">共计10个热源</span>
          <label class="header-select">
            <select v-model="selectedOption">
              <option value="下拉单选">下拉单选</option>
              <option value="实时工况">实时工况</option>
            </select>
            <img :src="dropdownArrow" alt="" class="select-arrow" width="10" height="6" />
          </label>
        </div>
      </template>
    </ModuleHeader>

    <div class="card-body">
      <div class="items-grid">
        <div v-for="item in items" :key="item.label" class="wide-item">
          <div class="item-label" :title="item.label">{{ item.label }}</div>
          <div class="item-val tabular-nums" :style="{ color: item.color }">{{ item.value }}</div>
          <div class="item-visual">
            <img :src="meterPedestal" alt="" class="pedestal-img" />
            <img :src="item.icon" alt="" class="fg-icon" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="less">
.civil-heat-wide {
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

.items-grid {
  width: 100%;
  height: 100%;
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: var(--spacing-gap-xs, 8px);
}

.wide-item {
  min-width: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  padding: 12px 6px 8px;
  background: var(--surface-fill-25, rgba(28, 70, 146, 0.25));
}

.item-label {
  min-width: 0;
  max-width: 100%;
  font-size: var(--font-size-base, 16px);
  color: var(--text-secondary-color, rgba(255, 255, 255, 0.88));
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.item-val {
  margin-top: 4px;
  font-size: 24px;
  font-weight: var(--font-weight-medium, 500);
  line-height: 1.2;
  white-space: nowrap;
}

.item-visual {
  position: relative;
  width: 104px;
  height: 92px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}

.pedestal-img {
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 104px;
  height: auto;
  pointer-events: none;
}

.fg-icon {
  position: relative;
  z-index: 1;
  width: 48px;
  height: 48px;
  margin-bottom: 12px;
  object-fit: contain;
}

@container (max-width: 720px) {
  .items-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@container (max-width: 470px) {
  .header-count {
    display: none;
  }
  .header-select {
    width: 112px;
  }
  .items-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>
