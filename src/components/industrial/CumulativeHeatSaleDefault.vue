<script setup lang="ts">
import { onBeforeUnmount, onMounted, reactive, ref } from 'vue'
import * as echarts from 'echarts'
import ModuleHeader from '@/components/foundation/ModuleHeader.vue'

const chartEl = ref<HTMLElement | null>(null)
let chart: echarts.ECharts | null = null
let resizeObserver: ResizeObserver | null = null

const categories = ['电厂4', '电厂3', '电厂2', '格林美热源']
const todayData = [3050, 2750, 3150, 2950]
const yesterdayData = [3050, 2700, 3150, 2950]

const legendItems = [
  { name: '今天', color: '#00aaff' },
  { name: '昨天', color: '#f0c014' }
]
const seriesColors: Record<string, string> = { 今天: '#00aaff', 昨天: '#f0c014' }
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
    legend: { show: false, data: ['今天', '昨天'] },
    grid: { top: 8, left: 10, right: 20, bottom: 4, containLabel: true },
    xAxis: {
      type: 'value',
      min: 0,
      max: 8000,
      interval: 2000,
      axisLine: { show: false },
      axisTick: { show: false },
      axisLabel: {
        color: 'rgba(255, 255, 255, 0.8)',
        fontSize: 12,
        formatter: (v: number) => (v === 8000 ? '8000(t)' : String(v))
      },
      splitLine: { lineStyle: { color: 'rgba(255, 255, 255, 0.16)', type: 'dashed' } }
    },
    yAxis: {
      type: 'category',
      data: categories,
      axisLine: { lineStyle: { color: '#1e64b4', width: 1.5 } },
      axisTick: { show: false },
      axisLabel: { color: 'rgba(255, 255, 255, 0.88)', fontSize: 13 }
    },
    series: [
      {
        name: '今天',
        type: 'bar',
        stack: 'total',
        barWidth: 10,
        data: todayData,
        itemStyle: { color: '#00aaff' }
      },
      {
        name: '昨天',
        type: 'bar',
        stack: 'total',
        barWidth: 10,
        data: yesterdayData,
        itemStyle: { color: '#f0c014' }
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
  <div class="cumulative-default-card">
    <ModuleHeader title="累计售热量" />
    <div class="card-body">
      <div class="chart-header">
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
.cumulative-default-card {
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
  justify-content: flex-end;
  margin-bottom: 4px;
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
