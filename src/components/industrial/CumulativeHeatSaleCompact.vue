<script setup lang="ts">
import { onBeforeUnmount, onMounted, reactive, ref } from 'vue'
import * as echarts from 'echarts'
import ModuleHeader from '@/components/foundation/ModuleHeader.vue'

const chartEl = ref<HTMLElement | null>(null)
let chart: echarts.ECharts | null = null
let resizeObserver: ResizeObserver | null = null

const plants = ['电厂1', '电厂2', '电厂3', '电厂4', '电厂5', '电厂6']
const todayData = [2450, 2650, 2850, 2900, 2500, 1850]
const tomorrowData = [1800, 2050, 2220, 1400, 820, 380]

const legendItems = [
  { name: '今天', color: '#00aaff' },
  { name: '明天', color: '#f0c014' }
]
const seriesColors: Record<string, string> = { 今天: '#00aaff', 明天: '#f0c014' }
const hiddenSeries = reactive(new Set<string>())

function toggleSeries(name: string) {
  if (hiddenSeries.has(name)) hiddenSeries.delete(name)
  else hiddenSeries.add(name)
  chart?.dispatchAction({ type: 'legendToggleSelect', name })
}

function makeBarGrad(topColor: string, bottomRgba: string) {
  return new echarts.graphic.LinearGradient(0, 0, 0, 1, [
    { offset: 0, color: topColor },
    { offset: 1, color: bottomRgba }
  ])
}

onMounted(() => {
  if (!chartEl.value) return
  chart = echarts.init(chartEl.value)
  chart.setOption({
    animationDuration: 300,
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'shadow' },
      backgroundColor: 'rgba(19, 44, 92, 0.92)',
      borderColor: 'rgba(56, 189, 248, 0.35)',
      textStyle: { color: '#ffffff', fontSize: 12 },
      formatter(params: unknown) {
        const list = Array.isArray(params) ? params : []
        if (!list.length) return ''
        const title = list[0].axisValue
        const lines = list.map((p: { seriesName: string; value: number }) => {
          const dotColor = seriesColors[p.seriesName] || '#00aaff'
          return `<div style="display:flex;align-items:center;justify-content:space-between;gap:14px;line-height:20px;">
            <span style="display:inline-flex;align-items:center;gap:6px;">
              <span style="display:inline-block;width:8px;height:8px;border-radius:2px;background:${dotColor};"></span>
              <span>${p.seriesName}</span>
            </span>
            <span style="font-variant-numeric:tabular-nums;font-weight:500;">${p.value} t</span>
          </div>`
        })
        return `<div style="font-weight:600;margin-bottom:4px;">${title}</div>${lines.join('')}`
      }
    },
    legend: { show: false, data: ['今天', '明天'] },
    grid: { top: 10, left: 10, right: 16, bottom: 4, containLabel: true },
    xAxis: {
      type: 'category',
      boundaryGap: true,
      data: plants,
      axisLine: { lineStyle: { color: '#1e64b4', width: 1.5 } },
      axisTick: { show: false },
      axisLabel: { color: 'rgba(255, 255, 255, 0.85)', fontSize: 12, margin: 10, hideOverlap: true }
    },
    yAxis: {
      type: 'value',
      min: 0,
      max: 4000,
      interval: 1000,
      axisLine: { show: false },
      axisTick: { show: false },
      axisLabel: { color: 'rgba(255, 255, 255, 0.8)', fontSize: 12 },
      splitLine: { lineStyle: { color: 'rgba(255, 255, 255, 0.16)', type: 'dashed' } }
    },
    series: [
      {
        name: '今天',
        type: 'bar',
        barWidth: 7,
        barGap: '35%',
        showBackground: true,
        backgroundStyle: { color: 'rgba(28, 70, 146, 0.25)' },
        data: todayData,
        itemStyle: { color: makeBarGrad('#00aaff', 'rgba(0, 170, 255, 0.15)') }
      },
      {
        name: '明天',
        type: 'bar',
        barWidth: 7,
        showBackground: true,
        backgroundStyle: { color: 'rgba(28, 70, 146, 0.25)' },
        data: tomorrowData,
        itemStyle: { color: makeBarGrad('#f0c014', 'rgba(240, 192, 20, 0.15)') }
      }
    ]
  })
  resizeObserver = new ResizeObserver(() => chart?.resize())
  resizeObserver.observe(chartEl.value)
})

onBeforeUnmount(() => {
  resizeObserver?.disconnect()
  chart?.dispose()
})
</script>

<template>
  <div class="cumulative-compact-card">
    <ModuleHeader title="累计售热量" />
    <div class="card-body">
      <div class="chart-header">
        <span class="chart-unit">(t)</span>
        <div class="chart-legend">
          <button
            v-for="item in legendItems"
            :key="item.name"
            type="button"
            class="legend-item"
            :class="{ 'is-hidden': hiddenSeries.has(item.name) }"
            @click="toggleSeries(item.name)"
          >
            <span class="legend-square" :style="{ backgroundColor: item.color }" />
            <span>{{ item.name }}</span>
          </button>
        </div>
      </div>
      <div ref="chartEl" class="chart-canvas" />
    </div>
  </div>
</template>

<style scoped lang="less">
.cumulative-compact-card {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.card-body {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  padding: var(--spacing-padding-base, 12px);
  background: var(--card-background, rgba(10, 24, 51, 0.8));
}

.chart-header {
  flex-shrink: 0;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 8px 12px;
  margin-bottom: 6px;
}

.chart-unit {
  flex-shrink: 0;
  font-size: var(--font-size-base, 16px);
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
  font-size: var(--font-size-base, 16px);
  line-height: 18px;
  white-space: nowrap;

  &.is-hidden {
    opacity: 0.4;
  }
}

.legend-square {
  width: 12px;
  height: 12px;
  flex-shrink: 0;
}

.chart-canvas {
  flex: 1;
  width: 100%;
  min-height: 80px;
}
</style>
