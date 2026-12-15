<script setup lang="ts">
import { onBeforeUnmount, onMounted, reactive, ref } from 'vue'
import * as echarts from 'echarts'

const chartEl = ref<HTMLElement | null>(null)
let chart: echarts.ECharts | null = null
let resizeObserver: ResizeObserver | null = null

const dates = ['03-14', '03-15', '03-16', '03-17', '03-18', '03-19', '03-20']
const highData = [26, 28, 24, 27, 29, 25, 27]
const avgData = [20, 23, 21, 22, 24, 21, 22]
const lowData = [15, 11, 17, 19, 12, 14, 16]

const legendItems = [
  { name: '最高温度', color: '#f0c014' },
  { name: '平均温度', color: '#21e7b5' },
  { name: '最低温度', color: '#00aaff' }
]

const seriesColors: Record<string, string> = {
  最高温度: '#f0c014',
  平均温度: '#21e7b5',
  最低温度: '#00aaff'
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

function getOption(): echarts.EChartsOption {
  return {
    animationDuration: 300,
    tooltip: {
      trigger: 'axis',
      backgroundColor: 'rgba(19, 44, 92, 0.92)',
      borderColor: 'rgba(56, 189, 248, 0.35)',
      borderWidth: 1,
      padding: [8, 12],
      textStyle: {
        color: '#ffffff',
        fontSize: 13
      },
      axisPointer: {
        type: 'line',
        lineStyle: {
          color: 'rgba(255, 255, 255, 0.35)',
          type: 'dashed',
          width: 1
        }
      },
      formatter(params: unknown) {
        const list = Array.isArray(params) ? params : []
        if (!list.length) return ''
        const title = list[0].axisValue
        const lines = list.map((p: { color: string; borderColor?: string; seriesName: string; value: number }) => {
          const dotColor = seriesColors[p.seriesName] || p.borderColor || p.color
          return `<div style="display:flex;align-items:center;justify-content:space-between;gap:14px;line-height:20px;">
            <span style="display:inline-flex;align-items:center;gap:6px;">
              <span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:${dotColor};"></span>
              <span>${p.seriesName}</span>
            </span>
            <span style="font-variant-numeric:tabular-nums;font-weight:500;">${p.value} ℃</span>
          </div>`
        })
        return `<div style="font-weight:600;margin-bottom:4px;">${title}</div>${lines.join('')}`
      }
    },
    legend: {
      show: false,
      data: ['最高温度', '平均温度', '最低温度']
    },
    grid: {
      top: 10,
      left: 10,
      right: 16,
      bottom: 4,
      containLabel: true
    },
    xAxis: {
      type: 'category',
      boundaryGap: true,
      data: dates,
      axisLine: {
        lineStyle: {
          color: '#1e64b4',
          width: 1.5
        }
      },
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
      max: 40,
      interval: 10,
      axisLine: { show: false },
      axisTick: { show: false },
      axisLabel: {
        color: 'rgba(255, 255, 255, 0.8)',
        fontSize: 12
      },
      splitLine: {
        lineStyle: {
          color: 'rgba(255, 255, 255, 0.16)',
          type: 'dashed'
        }
      }
    },
    series: [
      {
        name: '最高温度',
        type: 'line',
        smooth: true,
        symbol: 'circle',
        symbolSize: 6,
        showSymbol: true,
        data: highData,
        itemStyle: {
          color: '#0a1833',
          borderColor: '#f0c014',
          borderWidth: 2
        },
        lineStyle: {
          color: '#f0c014',
          width: 2
        }
      },
      {
        name: '平均温度',
        type: 'line',
        smooth: true,
        symbol: 'circle',
        symbolSize: 6,
        showSymbol: true,
        data: avgData,
        itemStyle: {
          color: '#0a1833',
          borderColor: '#21e7b5',
          borderWidth: 2
        },
        lineStyle: {
          color: '#21e7b5',
          width: 2
        }
      },
      {
        name: '最低温度',
        type: 'line',
        smooth: true,
        symbol: 'circle',
        symbolSize: 6,
        showSymbol: true,
        data: lowData,
        itemStyle: {
          color: '#0a1833',
          borderColor: '#00aaff',
          borderWidth: 2
        },
        lineStyle: {
          color: '#00aaff',
          width: 2
        }
      }
    ]
  }
}

onMounted(() => {
  if (!chartEl.value) return
  chart = echarts.init(chartEl.value)
  chart.setOption(getOption())
  chart.dispatchAction({ type: 'showTip', seriesIndex: 0, dataIndex: 4 })

  resizeObserver = new ResizeObserver(() => {
    chart?.resize()
  })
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
      <span class="chart-unit">(℃)</span>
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
          <span class="legend-label">{{ item.name }}</span>
        </button>
      </div>
    </div>

    <div ref="chartEl" class="seven-day-chart" />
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
  font-size: 12px;
  line-height: 18px;
  color: rgba(255, 255, 255, 0.8);
}

.chart-legend {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  align-items: center;
  gap: 6px 16px;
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

.seven-day-chart {
  flex: 1;
  width: 100%;
  min-height: 80px;
}
</style>
