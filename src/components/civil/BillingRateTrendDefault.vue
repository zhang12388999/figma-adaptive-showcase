<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import * as echarts from 'echarts'
import ModuleHeader from '@/components/foundation/ModuleHeader.vue'

const chartEl = ref<HTMLElement | null>(null)
let chart: echarts.ECharts | null = null
let observer: ResizeObserver | null = null

onMounted(() => {
  if (!chartEl.value) return
  chart = echarts.init(chartEl.value)
  chart.setOption({
    animationDuration: 300,
    tooltip: {
      trigger: 'axis',
      backgroundColor: 'rgba(10, 24, 51, 0.94)',
      borderColor: 'rgba(0, 170, 255, 0.5)',
      textStyle: { color: '#fff', fontSize: 13 }
    },
    grid: {
      top: 10,
      right: 12,
      bottom: 4,
      left: 6,
      containLabel: true
    },
    xAxis: {
      type: 'category',
      boundaryGap: true,
      data: ['2021', '2022', '2023', '2024', '2025', '2026'],
      axisLine: { lineStyle: { color: '#1c4692', width: 2 } },
      axisTick: { show: false },
      axisLabel: { color: 'rgba(255, 255, 255, 0.88)', fontSize: 14, margin: 8 }
    },
    yAxis: {
      type: 'value',
      min: 0,
      max: 80,
      interval: 20,
      axisLine: { show: false },
      axisTick: { show: false },
      splitLine: { lineStyle: { color: 'rgba(28, 70, 146, 0.55)', type: 'dashed' } },
      axisLabel: { color: 'rgba(255, 255, 255, 0.88)', fontSize: 14 }
    },
    series: [
      {
        name: '收费率',
        type: 'line',
        smooth: true,
        showSymbol: false,
        data: [68, 67, 69, 64, 68, 74],
        lineStyle: { color: '#00aaff', width: 2 },
        itemStyle: { color: '#00aaff' },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: 'rgba(0, 170, 255, 0.28)' },
            { offset: 1, color: 'rgba(0, 170, 255, 0.02)' }
          ])
        }
      }
    ]
  })
  observer = new ResizeObserver(() => chart?.resize())
  observer.observe(chartEl.value)
})

onBeforeUnmount(() => {
  observer?.disconnect()
  chart?.dispose()
})
</script>

<template>
  <div class="billing-rate-trend">
    <ModuleHeader title="收费率趋势" />

    <div class="card-body">
      <div class="chart-header">
        <span class="unit">(%)</span>
        <div class="legend-list">
          <span class="legend-item">
            <span class="legend-line" />
            <span>收费率</span>
          </span>
        </div>
      </div>

      <div ref="chartEl" class="chart-canvas" />
    </div>
  </div>
</template>

<style scoped lang="less">
.billing-rate-trend {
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
  padding: 12px 14px 14px;
  background: var(--card-background, rgba(10, 24, 51, 0.8));
  border: var(--card-border-width, 2px) solid var(--content-subtle-border-color, rgba(0, 170, 255, 0.25));
  border-top: none;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.chart-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px;
  flex-shrink: 0;
  font-size: var(--font-size-base, 16px);
  color: var(--chart-axis-text-color, rgba(255, 255, 255, 0.88));
}

.legend-list {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
}

.legend-item {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.legend-line {
  width: 24px;
  height: 3px;
  background: var(--data-blue-100, #00aaff);
}

.chart-canvas {
  flex: 1;
  min-height: 0;
  width: 100%;
}
</style>
