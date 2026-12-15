<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import * as echarts from 'echarts'
import ModuleHeader from '@/components/foundation/ModuleHeader.vue'

const labels = [
  '银波通信\n有限公司\n北京信息\n技术公司',
  '天津市石\n化管件有\n限公司\n(恒惠…',
  '正本中联\n(北京)商\n务咨询有\n限公司',
  '怡东(北\n京)商务\n咨询有限\n公司',
  '北京华宸\n科技有限\n公司',
  '北京华星\n擘达物业\n管理有限\n公司…'
]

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
      axisPointer: { type: 'shadow' },
      backgroundColor: 'rgba(10, 24, 51, 0.94)',
      borderColor: 'rgba(0, 170, 255, 0.5)',
      textStyle: { color: '#fff', fontSize: 13 }
    },
    grid: {
      top: 10,
      right: 8,
      bottom: 4,
      left: 6,
      containLabel: true
    },
    xAxis: {
      type: 'category',
      boundaryGap: true,
      data: labels,
      axisLine: { lineStyle: { color: '#1c4692', width: 2 } },
      axisTick: { show: false },
      axisLabel: {
        color: 'rgba(255, 255, 255, 0.88)',
        fontSize: 13,
        lineHeight: 16,
        interval: 0,
        margin: 8
      }
    },
    yAxis: {
      type: 'value',
      min: 0,
      max: 4000,
      interval: 1000,
      axisLine: { show: false },
      axisTick: { show: false },
      splitLine: { lineStyle: { color: 'rgba(28, 70, 146, 0.55)', type: 'dashed' } },
      axisLabel: { color: 'rgba(255, 255, 255, 0.88)', fontSize: 14 }
    },
    series: [
      {
        name: '供水压力',
        type: 'bar',
        barWidth: 8,
        barGap: '35%',
        data: [2600, 2800, 3000, 3175, 2720, 1995],
        itemStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: '#00aaff' },
            { offset: 1, color: 'rgba(0, 170, 255, 0.25)' }
          ])
        }
      },
      {
        name: '回水压力',
        type: 'bar',
        barWidth: 8,
        data: [1880, 2160, 2438, 1593, 970, 452],
        itemStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: '#f0c014' },
            { offset: 1, color: 'rgba(240, 192, 20, 0.25)' }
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
  <div class="key-checkpoints">
    <ModuleHeader title="重要监测点" />

    <div class="card-body">
      <div class="chart-header">
        <span class="unit">(t)</span>
        <div class="legend-list">
          <span class="legend-item">
            <span class="legend-box blue" />
            <span>供水压力</span>
          </span>
          <span class="legend-item">
            <span class="legend-box yellow" />
            <span>回水压力</span>
          </span>
        </div>
      </div>

      <div ref="chartEl" class="chart-canvas" />
    </div>
  </div>
</template>

<style scoped lang="less">
.key-checkpoints {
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
  padding: var(--spacing-padding-base, 12px);
  background: var(--card-background, rgba(10, 24, 51, 0.8));
  display: flex;
  flex-direction: column;
  gap: 6px;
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

.legend-box {
  width: 12px;
  height: 12px;

  &.blue {
    background: var(--data-blue-100, #00aaff);
  }

  &.yellow {
    background: var(--data-yellow-100, #f0c014);
  }
}

.chart-canvas {
  flex: 1;
  min-height: 0;
  width: 100%;
}
</style>
