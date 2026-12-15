<script setup lang="ts">
import { onBeforeUnmount, onMounted, reactive, ref } from 'vue'
import * as echarts from 'echarts'
import ModuleHeader from '@/components/foundation/ModuleHeader.vue'

const chartEl = ref<HTMLElement | null>(null)
let chart: echarts.ECharts | null = null
let resizeObserver: ResizeObserver | null = null

const times = ['16:00', '20:00', '24:00', '04:00', '08:00', '12:00']
const supplyData = [26, 28, 24, 27, 29, 25.5]
const saleData = [21.5, 24.5, 22.5, 23.5, 25.5, 22.5]
const lossData = [19.5, 16, 20.5, 22.5, 16.8, 18.8]

const legendItems = [
  { name: '供热量', color: '#f0c014' },
  { name: '售热量', color: '#21e7b5' },
  { name: '网损', color: '#00aaff' }
]

const seriesColors: Record<string, string> = {
  供热量: '#f0c014',
  售热量: '#21e7b5',
  网损: '#00aaff'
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
            <span style="font-variant-numeric:tabular-nums;font-weight:500;">${p.value} t/h</span>
          </div>`
        })
        return `<div style="font-weight:600;margin-bottom:4px;">${title}</div>${lines.join('')}`
      }
    },
    legend: { show: false, data: ['供热量', '售热量', '网损'] },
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
      max: 40,
      interval: 10,
      axisLine: { show: false },
      axisTick: { show: false },
      axisLabel: { color: 'rgba(255, 255, 255, 0.8)', fontSize: 12 },
      splitLine: { lineStyle: { color: 'rgba(255, 255, 255, 0.16)', type: 'dashed' } }
    },
    series: [
      {
        name: '供热量',
        type: 'line',
        smooth: true,
        symbol: 'circle',
        symbolSize: 6,
        data: supplyData,
        itemStyle: { color: '#0a1833', borderColor: '#f0c014', borderWidth: 2 },
        lineStyle: { color: '#f0c014', width: 2 }
      },
      {
        name: '售热量',
        type: 'line',
        smooth: true,
        symbol: 'circle',
        symbolSize: 6,
        data: saleData,
        itemStyle: { color: '#0a1833', borderColor: '#21e7b5', borderWidth: 2 },
        lineStyle: { color: '#21e7b5', width: 2 }
      },
      {
        name: '网损',
        type: 'line',
        smooth: true,
        symbol: 'circle',
        symbolSize: 6,
        data: lossData,
        itemStyle: { color: '#0a1833', borderColor: '#00aaff', borderWidth: 2 },
        lineStyle: { color: '#00aaff', width: 2 }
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
  <div class="net-monitor-card">
    <ModuleHeader title="热网监测" />
    <div class="card-body">
      <div class="chart-header">
        <span class="chart-unit">(t/h)</span>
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
      <div ref="chartEl" class="chart-canvas" />
    </div>
  </div>
</template>

<style scoped lang="less">
.net-monitor-card {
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

.legend-bar {
  width: 24px;
  height: 3px;
  flex-shrink: 0;
}

.chart-canvas {
  flex: 1;
  width: 100%;
  min-height: 80px;
}
</style>
