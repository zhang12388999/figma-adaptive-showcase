<script setup lang="ts">
import { onBeforeUnmount, onMounted, reactive, ref } from 'vue'
import * as echarts from 'echarts'

const chartEl = ref<HTMLElement | null>(null)
let chart: echarts.ECharts | null = null
let resizeObserver: ResizeObserver | null = null

const times = ['16:00', '20:00', '24:00', '04:00', '08:00', '12:00']
const actualData = [69, 68, 38, 39, 57, 38]
const forecastData = [36, 75, 65, 68, 43, 85]

const legendItems = [
  { name: '实际供热', color: '#00aaff', dashed: false },
  { name: '负荷预测', color: '#f0c014', dashed: true }
]

const seriesColors: Record<string, string> = {
  实际供热: '#00aaff',
  负荷预测: '#f0c014'
}

const hiddenSeries = reactive(new Set<string>())

function toggleSeries(name: string) {
  if (hiddenSeries.has(name)) hiddenSeries.delete(name)
  else hiddenSeries.add(name)
  chart?.dispatchAction({ type: 'legendToggleSelect', name })
}

onMounted(() => {
  if (!chartEl.value) return
  chart = echarts.init(chartEl.value)
  chart.setOption({
    animationDuration: 300,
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
          const dotColor = seriesColors[p.seriesName] || '#00aaff'
          return `<div style="display:flex;align-items:center;justify-content:space-between;gap:14px;line-height:20px;">
            <span style="display:inline-flex;align-items:center;gap:6px;">
              <span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:${dotColor};"></span>
              <span>${p.seriesName}</span>
            </span>
            <span style="font-variant-numeric:tabular-nums;font-weight:500;">${p.value} MW</span>
          </div>`
        })
        return `<div style="font-weight:600;margin-bottom:4px;">${title}</div>${lines.join('')}`
      }
    },
    legend: { show: false, data: ['实际供热', '负荷预测'] },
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
      max: 100,
      interval: 25,
      axisLine: { show: false },
      axisTick: { show: false },
      axisLabel: { color: 'rgba(255, 255, 255, 0.8)', fontSize: 12 },
      splitLine: { lineStyle: { color: 'rgba(255, 255, 255, 0.16)', type: 'dashed' } }
    },
    series: [
      {
        name: '实际供热',
        type: 'line',
        symbol: 'none',
        data: actualData,
        lineStyle: { color: '#00aaff', width: 2 }
      },
      {
        name: '负荷预测',
        type: 'line',
        symbol: 'none',
        data: forecastData,
        lineStyle: { color: '#f0c014', width: 2, type: 'dashed' }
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
  <div class="chart-box">
    <div class="chart-header">
      <span class="chart-unit">(MW)</span>
      <div class="chart-legend">
        <button
          v-for="item in legendItems"
          :key="item.name"
          type="button"
          class="legend-item"
          :class="{ 'is-hidden': hiddenSeries.has(item.name) }"
          @click="toggleSeries(item.name)"
        >
          <span class="legend-bar" :style="{ backgroundColor: item.color }" />
          <span>{{ item.name }}</span>
        </button>
      </div>
    </div>
    <div ref="chartEl" class="load-chart" />
  </div>
</template>

<style scoped lang="less">
.chart-box {
  width: 100%;
  height: 100%;
  min-height: 0;
  display: flex;
  flex-direction: column;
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

.legend-bar {
  width: 24px;
  height: 3px;
  flex-shrink: 0;
}

.load-chart {
  flex: 1;
  width: 100%;
  min-height: 80px;
}
</style>
