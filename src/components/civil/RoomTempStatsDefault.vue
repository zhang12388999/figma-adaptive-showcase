<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import * as echarts from 'echarts'
import ModuleHeader from '@/components/foundation/ModuleHeader.vue'
import roomDecorBg from '@/assets/civil/room-decor-bg.svg'
import roomDecorBorder from '@/assets/civil/room-decor-border.svg'
import roomDotDecor from '@/assets/civil/room-dot-decor.png'

const extremeCards = [
  {
    label: '最高温度',
    value: '26.79℃',
    location: '祥瑞小区东-3号楼-2-902',
    barColor: '#f0c014'
  },
  {
    label: '最低温度',
    value: '18.23℃',
    location: '许都小区东-3号楼-2-902',
    barColor: '#00aaff'
  }
]

const ranges = [
  { label: '>=26℃', num: '25', unit: '%', color: '#f4333f', value: 25 },
  { label: '24～26℃', num: '39', unit: '%', color: '#ff6d04', value: 39 },
  { label: '22～24℃', num: '48', unit: '%', color: '#f19905', value: 48 },
  { label: '18～22℃', num: '12', unit: '%', color: '#f0c014', value: 12 },
  { label: '<18℃', num: '0', unit: '', color: '#21e7b5', value: 12 }
]

const chartRef = ref<HTMLElement | null>(null)
let chart: echarts.ECharts | null = null
let observer: ResizeObserver | null = null

function initChart() {
  if (!chartRef.value) return
  chart = echarts.init(chartRef.value)
  chart.setOption({
    tooltip: {
      trigger: 'item',
      backgroundColor: 'rgba(10, 24, 51, 0.94)',
      borderColor: 'rgba(0, 170, 255, 0.5)',
      textStyle: { color: '#fff', fontSize: 13 }
    },
    series: [
      {
        type: 'pie',
        radius: ['80%', '88%'],
        center: ['50%', '50%'],
        startAngle: 90,
        padAngle: 3,
        label: { show: false },
        labelLine: { show: false },
        emphasis: { scale: false },
        data: [
          { value: 25, name: '>=26℃', itemStyle: { color: '#f4333f' } },
          { value: 39, name: '24～26℃', itemStyle: { color: '#ff6d04' } },
          { value: 48, name: '22～24℃', itemStyle: { color: '#f19905' } },
          { value: 12, name: '<18℃', itemStyle: { color: '#21e7b5' } }
        ]
      }
    ]
  })
}

onMounted(() => {
  initChart()
  if (chartRef.value) {
    observer = new ResizeObserver(() => {
      chart?.resize()
    })
    observer.observe(chartRef.value)
  }
})

onBeforeUnmount(() => {
  observer?.disconnect()
  chart?.dispose()
})
</script>

<template>
  <div class="room-temp-stats">
    <ModuleHeader title="室温统计" />

    <div class="card-body">
      <div class="extreme-grid">
        <div v-for="card in extremeCards" :key="card.label" class="extreme-card">
          <div class="extreme-left">
            <span class="extreme-bar" :style="{ background: card.barColor }" />
            <span class="extreme-title">{{ card.label }}</span>
          </div>
          <div class="extreme-right">
            <div class="extreme-val tabular-nums">{{ card.value }}</div>
            <div class="extreme-loc" :title="card.location">{{ card.location }}</div>
          </div>
        </div>
      </div>

      <div class="stats-main">
        <div class="ring-box">
          <img :src="roomDecorBg" alt="" class="ring-bg" />
          <img :src="roomDecorBorder" alt="" class="ring-border" />
          <img :src="roomDotDecor" alt="" class="ring-dots" />
          <div ref="chartRef" class="ring-chart" />
          <div class="ring-center">
            <div class="pass-rate tabular-nums">95.5%</div>
            <div class="pass-label">室温合格率</div>
            <span class="badge-icon" aria-hidden="true">
              <span class="badge-cap" />
              <span class="badge-body">
                <span class="badge-fill" />
              </span>
            </span>
          </div>
        </div>

        <div class="range-list">
          <div v-for="item in ranges" :key="item.label" class="range-row">
            <div class="swatch-cell">
              <span class="swatch" :style="{ background: item.color }" />
            </div>
            <div class="range-label" :title="item.label">{{ item.label }}</div>
            <div class="range-val tabular-nums">
              <span class="num">{{ item.num }}</span>
              <span v-if="item.unit" class="unit">{{ item.unit }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="less">
.room-temp-stats {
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
  gap: var(--spacing-gap-base, 12px);
}

.extreme-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--spacing-gap-xxs, 6px);
  flex-shrink: 0;
}

.extreme-card {
  background: var(--surface-fill-25, rgba(28, 70, 146, 0.25));
  padding: 8px 12px 8px 8px;
  display: flex;
  align-items: center;
  gap: var(--spacing-gap-xs, 8px);
  min-width: 0;
}

.extreme-left {
  display: flex;
  align-items: center;
  gap: var(--spacing-gap-xxs, 6px);
  flex-shrink: 0;
}

.extreme-bar {
  width: 4px;
  height: 36px;
  flex-shrink: 0;
}

.extreme-title {
  font-size: var(--font-size-lg, 18px);
  color: var(--text-color, #ffffff);
  line-height: 24px;
  white-space: nowrap;
}

.extreme-right {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 4px;
}

.extreme-val {
  font-size: var(--font-size-lg, 18px);
  font-weight: var(--font-weight-medium, 500);
  color: var(--text-color, #ffffff);
  line-height: 1;
  white-space: nowrap;
}

.extreme-loc {
  width: 100%;
  text-align: right;
  font-size: var(--font-size-sm, 14px);
  color: var(--text-secondary-color, rgba(255, 255, 255, 0.88));
  line-height: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.stats-main {
  flex: 1;
  min-height: 0;
  display: flex;
  align-items: center;
  gap: var(--spacing-gap-sm, 10px);
}

.ring-box {
  position: relative;
  width: 204px;
  height: 204px;
  flex-shrink: 0;
}

.ring-bg {
  position: absolute;
  inset: 9.8%;
  width: 80.4%;
  height: 80.4%;
  display: block;
}

.ring-border {
  position: absolute;
  inset: 3.4%;
  width: 93.2%;
  height: 93.2%;
  display: block;
}

.ring-dots {
  position: absolute;
  inset: 14.2%;
  width: 71.6%;
  height: 71.6%;
  object-fit: cover;
  display: block;
}

.ring-chart {
  position: relative;
  width: 100%;
  height: 100%;
  z-index: 1;
}

.ring-center {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  pointer-events: none;
  z-index: 2;
}

.pass-rate {
  font-size: var(--font-size-heading-3, 26px);
  font-weight: var(--font-weight-medium, 500);
  line-height: 32px;
  color: var(--text-color, #ffffff);
}

.pass-label {
  font-size: var(--font-size-base, 16px);
  color: var(--text-secondary-color, rgba(255, 255, 255, 0.88));
  line-height: 1.2;
}

.badge-icon {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 2px;
}

.badge-cap {
  width: 6px;
  height: 2px;
  background: var(--data-blue-100, #00aaff);
  border-radius: 1px;
}

.badge-body {
  width: 12px;
  height: 15px;
  border: 2px solid var(--data-blue-100, #00aaff);
  border-radius: 2px;
  padding: 2px;
  display: flex;
  align-items: flex-end;
  justify-content: center;
}

.badge-fill {
  width: 100%;
  height: 70%;
  background: rgba(0, 170, 255, 0.8);
}

.range-list {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: var(--spacing-gap-xxs, 6px);
}

.range-row {
  min-height: 36px;
  display: grid;
  grid-template-columns: 36px minmax(0, 1fr) minmax(0, 1fr);
  align-items: stretch;
}

.swatch-cell {
  background: var(--surface-fill-75, rgba(28, 70, 146, 0.75));
  display: flex;
  align-items: center;
  justify-content: center;
}

.swatch {
  width: 12px;
  height: 12px;
  display: block;
}

.range-label {
  background: var(--surface-fill-25, rgba(28, 70, 146, 0.25));
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 4px 8px;
  font-size: var(--font-size-lg, 18px);
  color: var(--text-secondary-color, rgba(255, 255, 255, 0.88));
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  min-width: 0;
}

.range-val {
  background: var(--surface-fill-50, rgba(28, 70, 146, 0.5));
  display: flex;
  align-items: baseline;
  justify-content: center;
  padding: 6px 8px;
  color: var(--text-color, #ffffff);

  .num {
    font-size: var(--font-size-subheading-2, 20px);
    font-weight: var(--font-weight-medium, 500);
    line-height: 24px;
  }

  .unit {
    font-size: var(--font-size-lg, 18px);
    line-height: 24px;
  }
}

@container (max-width: 440px) {
  .stats-main {
    flex-direction: column;
    align-items: stretch;
  }

  .ring-box {
    align-self: center;
  }
}

@container (max-width: 420px) {
  .extreme-grid {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
