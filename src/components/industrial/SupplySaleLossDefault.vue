<script setup lang="ts">
import { onBeforeUnmount, onMounted, reactive, ref } from 'vue'
import * as echarts from 'echarts'
import ModuleHeader from '@/components/foundation/ModuleHeader.vue'

const chartEl = ref<HTMLElement | null>(null)
let chart: echarts.ECharts | null = null
let resizeObserver: ResizeObserver | null = null

const dates = ['03-14', '03-15', '03-16', '03-17', '03-18', '03-19', '03-20']
const supplyData = [1.05, 1.15, 0.98, 1.1, 1.12, 0.96, 1.04]
const lossData = [0.74, 0.84, 0.78, 0.82, 0.84, 0.74, 0.77]
const saleData = [0.51, 0.37, 0.56, 0.59, 0.37, 0.43, 0.5]

const legendItems = [
  { name: '供热量', color: '#f0c014' },
  { name: '网损', color: '#21e7b5' },
  { name: '售热量', color: '#00aaff' }
]

const seriesColors: Record<string, string> = {
  供热量: '#f0c014',
  网损: '#21e7b5',
  售热量: '#00aaff'
}

const hiddenSeries = reactive(new Set<string>())

function toggleSeries(name: string) {
  if (hiddenSeries.has(name)) {
    hiddenSeries.delete(name)
  } else {
    hiddenSeries.add(name)
  }
  chart?.dispatchAction({ type: 'legendToggleSelect', name })
}

function makeBarGradient(topColor: string, bottomRgba: string) {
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
    legend: {
      show: false,
      data: ['供热量', '网损', '售热量']
    },
    grid: { top: 10, left: 10, right: 16, bottom: 4, containLabel: true },
    xAxis: {
      type: 'category',
      boundaryGap: true,
      data: dates,
      axisLine: { lineStyle: { color: '#1e64b4', width: 1.5 } },
      axisTick: { show: false },
      axisLabel: {
        color: 'rgba(255, 255, 255, 0.85)',
        fontSize: 12,
        margin: 10,
        hideOverlap: true
      }
    },
    yAxis: {
      type: 'value',
      min: 0,
      max: 1.6,
      interval: 0.4,
      axisLine: { show: false },
      axisTick: { show: false },
      axisLabel: { color: 'rgba(255, 255, 255, 0.8)', fontSize: 12 },
      splitLine: { lineStyle: { color: 'rgba(255, 255, 255, 0.16)', type: 'dashed' } }
    },
    series: [
      {
        name: '供热量',
        type: 'bar',
        barWidth: 6,
        barGap: '30%',
        data: supplyData,
        itemStyle: { color: makeBarGradient('#f0c014', 'rgba(240, 192, 20, 0.12)') }
      },
      {
        name: '网损',
        type: 'bar',
        barWidth: 6,
        data: lossData,
        itemStyle: { color: makeBarGradient('#21e7b5', 'rgba(33, 231, 181, 0.12)') }
      },
      {
        name: '售热量',
        type: 'bar',
        barWidth: 6,
        data: saleData,
        itemStyle: { color: makeBarGradient('#00aaff', 'rgba(0, 170, 255, 0.12)') }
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
  <div class="loss-default-card">
    <ModuleHeader title="供售网损" />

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
            <span class="legend-label">{{ item.name }}</span>
          </button>
        </div>
      </div>

      <div ref="chartEl" class="loss-chart" />
    </div>
  </div>
</template>

<style scoped lang="less">
.loss-default-card {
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

.loss-chart {
  flex: 1;
  width: 100%;
  min-height: 80px;
}
</style>
