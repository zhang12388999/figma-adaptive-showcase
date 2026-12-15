<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import * as echarts from 'echarts'
import ModuleHeader from '@/components/foundation/ModuleHeader.vue'
import dropdownArrow from '@/assets/figma/batch1c/dropdown-arrow.svg'

const selectedOption = ref('下拉单选')

interface GaugeItem {
  label: string
  value: number
  display: string
  color: string
}

const gauges: GaugeItem[] = [
  { label: '全网', value: 75, display: '77.54', color: '#00aaff' },
  { label: '中压', value: 75, display: '3.32', color: '#f59e0b' },
  { label: '低压', value: 75, display: '1.54', color: '#21e7b5' }
]

const chartRefs = ref<(HTMLElement | null)[]>([])
const charts: echarts.ECharts[] = []
let resizeObserver: ResizeObserver | null = null

function createGaugeOption(item: GaugeItem): echarts.EChartsOption {
  return {
    animationDuration: 300,
    series: [
      {
        type: 'gauge',
        startAngle: 180,
        endAngle: 0,
        min: 0,
        max: 150,
        splitNumber: 4,
        center: ['50%', '84%'],
        radius: '128%',
        axisLine: {
          lineStyle: {
            width: 7,
            color: [
              [0.35, item.color],
              [1, 'rgba(28, 70, 146, 0.55)']
            ]
          }
        },
        progress: {
          show: false
        },
        pointer: {
          show: true,
          length: '68%',
          width: 6,
          offsetCenter: [0, '8%'],
          itemStyle: {
            color: '#00aaff'
          }
        },
        anchor: {
          show: true,
          showAbove: true,
          size: 13,
          itemStyle: {
            color: '#bae6fd',
            borderWidth: 3,
            borderColor: '#1d4ed8'
          }
        },
        axisTick: {
          distance: -7,
          length: 4,
          lineStyle: { color: 'rgba(148, 163, 184, 0.35)', width: 1 }
        },
        splitLine: {
          distance: -7,
          length: 7,
          lineStyle: { color: 'rgba(148, 163, 184, 0.5)', width: 1.5 }
        },
        axisLabel: {
          distance: 10,
          color: '#00aaff',
          fontSize: 14,
          formatter(value: number) {
            return value === 0 || value === 75 || value === 150 ? String(value) : ''
          }
        },
        detail: { show: false },
        data: [{ value: item.value }]
      }
    ]
  }
}

onMounted(() => {
  resizeObserver = new ResizeObserver(() => {
    charts.forEach((c) => c.resize())
  })
  gauges.forEach((g, idx) => {
    const el = chartRefs.value[idx]
    if (!el) return
    const instance = echarts.init(el)
    instance.setOption(createGaugeOption(g))
    charts.push(instance)
    resizeObserver?.observe(el)
  })
})

onBeforeUnmount(() => {
  resizeObserver?.disconnect()
  charts.forEach((c) => c.dispose())
})
</script>

<template>
  <div class="heat-supply-card">
    <ModuleHeader title="热源供热量">
      <template #right>
        <label class="header-select">
          <select v-model="selectedOption">
            <option value="下拉单选">下拉单选</option>
            <option value="实时负荷">实时负荷</option>
          </select>
          <img :src="dropdownArrow" alt="" class="select-arrow" width="10" height="6" />
        </label>
      </template>
    </ModuleHeader>

    <div class="card-body">
      <div class="gauge-grid">
        <div v-for="(g, idx) in gauges" :key="g.label" class="gauge-item">
          <div
            :ref="(el) => (chartRefs[idx] = el as HTMLElement | null)"
            class="gauge-canvas"
          />
          <div class="gauge-footer">
            <span class="gauge-label">{{ g.label }}</span>
            <span class="gauge-val tabular-nums">{{ g.display }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="less">
.heat-supply-card {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  container-type: inline-size;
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
  padding: var(--spacing-padding-sm, 10px);
  background: var(--card-background, rgba(10, 24, 51, 0.8));
}

.gauge-grid {
  width: 100%;
  height: 100%;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--spacing-gap-sm, 10px);
}

.gauge-item {
  min-width: 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
  padding: var(--spacing-padding-xs, 8px) 0;
  background: var(--surface-fill-25, rgba(28, 70, 146, 0.25));
}

.gauge-canvas {
  flex: 1;
  min-height: 96px;
  width: 100%;
}

.gauge-footer {
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-gap-lg, 28px);
  padding: var(--spacing-padding-xxs, 6px) var(--spacing-padding-ms, 16px);
}

.gauge-label {
  font-size: var(--font-size-base, 16px);
  color: var(--text-secondary-color, rgba(255, 255, 255, 0.88));
  white-space: nowrap;
}

.gauge-val {
  font-size: var(--font-size-lg, 18px);
  font-weight: var(--font-weight-medium, 500);
  color: var(--text-color, #ffffff);
  white-space: nowrap;
}

@container (max-width: 470px) {
  .header-select {
    width: 112px;
  }
  .gauge-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@container (max-width: 320px) {
  .gauge-grid {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
