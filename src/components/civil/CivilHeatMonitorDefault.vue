<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, reactive, ref, watch } from 'vue'
import * as echarts from 'echarts'
import ModuleHeader from '@/components/foundation/ModuleHeader.vue'
import dropdownArrow from '@/assets/figma/batch1c/dropdown-arrow.svg'
import checkIcon from '@/assets/figma/batch3a/checkbox-check.svg'

const selectedOption = ref('下拉单选')
const activeTab = ref<'temp' | 'press' | 'flow' | 'heat'>('temp')

const tabs = [
  { id: 'temp' as const, label: '温度', unit: '(℃)', s1: '供温', s2: '回温', max: 80, interval: 20, d1: [30, 69, 60, 56, 75, 30], d2: [23, 49, 42, 40, 54, 23] },
  { id: 'press' as const, label: '压力', unit: '(MPa)', s1: '供压', s2: '回压', max: 1.0, interval: 0.25, d1: [0.35, 0.72, 0.65, 0.6, 0.78, 0.4], d2: [0.22, 0.45, 0.4, 0.38, 0.5, 0.25] },
  { id: 'flow' as const, label: '流量', unit: '(t/h)', s1: '供流', s2: '回流', max: 1600, interval: 400, d1: [680, 1250, 1120, 1080, 1360, 740], d2: [520, 980, 890, 850, 1090, 580] },
  { id: 'heat' as const, label: '热量', unit: '(MW)', s1: '瞬时热量', s2: '额定热量', max: 1.2, interval: 0.3, d1: [0.45, 0.85, 0.78, 0.72, 0.92, 0.5], d2: [0.6, 0.6, 0.6, 0.6, 0.6, 0.6] }
]

const leftMetrics = [
  { label: '供温(℃)', value: '55.4', color: 'yellow' },
  { label: '回温(℃)', value: '20.4', color: 'orange' },
  { label: '供压(MPa)', value: '0.25', color: 'green' },
  { label: '回压(MPa)', value: '0.23', color: 'lime' },
  { label: '流量(t/h)', value: '1255.4', color: 'blue' },
  { label: '热量(MW)', value: '0.85', color: 'orange' }
]

const currentTab = computed(() => tabs.find((t) => t.id === activeTab.value) ?? tabs[0])
const times = ['16:00', '20:00', '24:00', '04:00', '08:00', '12:00']
const hiddenSeries = reactive(new Set<string>())

const chartEl = ref<HTMLElement | null>(null)
let chart: echarts.ECharts | null = null
let resizeObserver: ResizeObserver | null = null

function makeAreaGrad(rgbaTop: string) {
  return new echarts.graphic.LinearGradient(0, 0, 0, 1, [
    { offset: 0, color: rgbaTop },
    { offset: 1, color: 'rgba(10, 24, 51, 0.02)' }
  ])
}

function renderChart() {
  if (!chart) return
  const t = currentTab.value
  const colors: Record<string, string> = { [t.s1]: '#f0c014', [t.s2]: '#00aaff' }
  chart.setOption(
    {
      animationDuration: 280,
      tooltip: {
        trigger: 'axis',
        backgroundColor: 'rgba(19, 44, 92, 0.92)',
        borderColor: 'rgba(56, 189, 248, 0.35)',
        textStyle: { color: '#ffffff', fontSize: 12 },
        formatter(params: unknown) {
          const list = Array.isArray(params) ? params : []
          if (!list.length) return ''
          const title = list[0].axisValue
          const lines = list.map((p: { seriesName: string; value: number }) => {
            const dotColor = colors[p.seriesName] || '#00aaff'
            return `<div style="display:flex;align-items:center;justify-content:space-between;gap:14px;line-height:20px;">
              <span style="display:inline-flex;align-items:center;gap:6px;">
                <span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:${dotColor};"></span>
                <span>${p.seriesName}</span>
              </span>
              <span style="font-variant-numeric:tabular-nums;font-weight:500;">${p.value}</span>
            </div>`
          })
          return `<div style="font-weight:600;margin-bottom:4px;">${title}</div>${lines.join('')}`
        }
      },
      legend: { show: false, data: [t.s1, t.s2] },
      grid: { top: 10, left: 10, right: 16, bottom: 4, containLabel: true },
      xAxis: {
        type: 'category',
        boundaryGap: true,
        data: times,
        axisLine: { lineStyle: { color: '#1e64b4', width: 1.5 } },
        axisTick: { show: false },
        axisLabel: { color: 'rgba(255, 255, 255, 0.85)', fontSize: 12, margin: 10, hideOverlap: true }
      },
      yAxis: {
        type: 'value',
        min: 0,
        max: t.max,
        interval: t.interval,
        axisLine: { show: false },
        axisTick: { show: false },
        axisLabel: { color: 'rgba(255, 255, 255, 0.8)', fontSize: 12 },
        splitLine: { lineStyle: { color: 'rgba(255, 255, 255, 0.16)', type: 'dashed' } }
      },
      series: [
        {
          name: t.s1,
          type: 'line',
          smooth: true,
          symbol: 'none',
          data: t.d1,
          lineStyle: { color: '#f0c014', width: 2 },
          areaStyle: { color: makeAreaGrad('rgba(240, 192, 20, 0.25)') }
        },
        {
          name: t.s2,
          type: 'line',
          smooth: true,
          symbol: 'none',
          data: t.d2,
          lineStyle: { color: '#00aaff', width: 2 },
          areaStyle: { color: makeAreaGrad('rgba(0, 170, 255, 0.22)') }
        }
      ]
    },
    true
  )
}

function toggleSeries(name: string) {
  if (hiddenSeries.has(name)) hiddenSeries.delete(name)
  else hiddenSeries.add(name)
  chart?.dispatchAction({ type: 'legendToggleSelect', name })
}

watch(activeTab, () => {
  hiddenSeries.clear()
  renderChart()
})

onMounted(() => {
  if (!chartEl.value) return
  chart = echarts.init(chartEl.value)
  renderChart()
  resizeObserver = new ResizeObserver(() => chart?.resize())
  resizeObserver.observe(chartEl.value)
})

onBeforeUnmount(() => {
  resizeObserver?.disconnect()
  chart?.dispose()
})
</script>

<template>
  <div class="heat-monitor-default">
    <ModuleHeader title="热源监测">
      <template #right>
        <label class="header-select">
          <select v-model="selectedOption">
            <option value="下拉单选">下拉单选</option>
            <option value="主热源站">主热源站</option>
          </select>
          <img :src="dropdownArrow" alt="" class="select-arrow" width="10" height="6" />
        </label>
      </template>
    </ModuleHeader>

    <div class="card-body">
      <div class="left-metrics">
        <div v-for="m in leftMetrics" :key="m.label" class="metric-row">
          <span class="bar-indicator" :class="`bar-${m.color}`" />
          <span class="metric-label" :title="m.label">{{ m.label }}</span>
          <span class="metric-val tabular-nums">{{ m.value }}</span>
        </div>
      </div>

      <div class="right-panel">
        <div class="tab-bar">
          <button
            v-for="tab in tabs"
            :key="tab.id"
            type="button"
            class="check-tab"
            :class="{ active: activeTab === tab.id }"
            @click="activeTab = tab.id"
          >
            <span>{{ tab.label }}</span>
            <span class="check-box">
              <img v-if="activeTab === tab.id" :src="checkIcon" alt="" width="10" height="10" />
            </span>
          </button>
        </div>

        <div class="chart-header">
          <span class="chart-unit">{{ currentTab.unit }}</span>
          <div class="chart-legend">
            <button
              type="button"
              class="legend-item"
              :class="{ 'is-hidden': hiddenSeries.has(currentTab.s1) }"
              @click="toggleSeries(currentTab.s1)"
            >
              <span class="legend-bar" style="background-color: #f0c014" />
              <span>{{ currentTab.s1 }}</span>
            </button>
            <button
              type="button"
              class="legend-item"
              :class="{ 'is-hidden': hiddenSeries.has(currentTab.s2) }"
              @click="toggleSeries(currentTab.s2)"
            >
              <span class="legend-bar" style="background-color: #00aaff" />
              <span>{{ currentTab.s2 }}</span>
            </button>
          </div>
        </div>

        <div ref="chartEl" class="chart-canvas" />
      </div>
    </div>
  </div>
</template>

<style scoped lang="less">
.heat-monitor-default {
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
  display: flex;
  gap: var(--spacing-gap-sm, 10px);
  padding: var(--spacing-padding-base, 12px);
  background: var(--card-background, rgba(10, 24, 51, 0.8));
}

.left-metrics {
  width: 172px;
  flex-shrink: 0;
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
  padding: 4px 10px 4px 8px;
  background: var(--surface-fill-25, rgba(28, 70, 146, 0.25));
}

.bar-indicator {
  width: 4px;
  height: 20px;
  flex-shrink: 0;

  &.bar-yellow { background: var(--data-yellow-100, #f0c014); }
  &.bar-orange { background: var(--data-orange-100, #ff6d04); }
  &.bar-green { background: var(--data-green-100, #21e7b5); }
  &.bar-lime { background: var(--data-lime-100, #83c71b); }
  &.bar-blue { background: var(--data-blue-100, #00aaff); }
}

.metric-label {
  flex: 1;
  min-width: 0;
  font-size: 14px;
  color: var(--text-secondary-color, rgba(255, 255, 255, 0.88));
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.metric-val {
  flex-shrink: 0;
  font-size: var(--font-size-base, 16px);
  font-weight: var(--font-weight-medium, 500);
  color: var(--text-color, #ffffff);
}

.right-panel {
  flex: 1;
  min-width: 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
}

.tab-bar {
  flex-shrink: 0;
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 6px;
  margin-bottom: 8px;
}

.check-tab {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 28px;
  padding: 2px 8px;
  border: 1px solid var(--primary-25, rgba(0, 170, 255, 0.35));
  background: var(--surface-fill-25, rgba(28, 70, 146, 0.25));
  color: var(--text-secondary-color, rgba(255, 255, 255, 0.82));
  font-size: 14px;
  cursor: pointer;
  white-space: nowrap;

  &.active {
    border-color: var(--primary-100, #00aaff);
    background: var(--surface-fill-50, rgba(28, 70, 146, 0.55));
    color: var(--text-color, #ffffff);
  }
}

.check-box {
  width: 14px;
  height: 14px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: rgba(10, 24, 51, 0.8);
  border: 1px solid rgba(0, 170, 255, 0.5);
}

.chart-header {
  flex-shrink: 0;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 8px 12px;
  margin-bottom: 4px;
}

.chart-unit {
  flex-shrink: 0;
  font-size: 12px;
  line-height: 18px;
  color: rgba(255, 255, 255, 0.8);
}

.chart-legend {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  align-items: center;
  gap: 6px 14px;
}

.legend-item {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 0;
  border: none;
  background: transparent;
  cursor: pointer;
  color: rgba(255, 255, 255, 0.88);
  font-size: 13px;
  line-height: 18px;
  white-space: nowrap;

  &.is-hidden {
    opacity: 0.4;
  }
}

.legend-bar {
  width: 16px;
  height: 3px;
  flex-shrink: 0;
}

.chart-canvas {
  flex: 1;
  width: 100%;
  min-height: 110px;
}

@container (max-width: 470px) {
  .header-select {
    width: 112px;
  }
  .card-body {
    flex-direction: column;
  }
  .left-metrics {
    width: 100%;
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>
