<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, reactive, ref } from 'vue'
import * as echarts from 'echarts'
import ModuleHeader from '@/components/foundation/ModuleHeader.vue'
import WeatherConditionIcon from '@/components/foundation/WeatherConditionIcon.vue'
import dropdownArrow from '@/assets/figma/batch1c/dropdown-arrow.svg'
import statusHouse from '@/assets/figma/batch1c/status-house.svg'
import alertWarn from '@/assets/figma/batch1c/alert-warn.svg'
import { useStressMode } from '@/workbench/context'

const source = ref('气象源1')
const stressMode = useStressMode()

const alertMsg = computed(() =>
  stressMode?.value
    ? '海淀区气象台29日07时25分发布大风蓝色预警，预计当前至29日16时将有6级以上阵风，请各供热站点加强巡检与防风加固措施'
    : '海淀区气象台29日07时25分发布大风蓝色预警，预计，当前至29日16时将发布大…'
)

const chartEl = ref<HTMLElement | null>(null)
let chart: echarts.ECharts | null = null
let resizeObserver: ResizeObserver | null = null

const timePoints = [
  '16:00', '16:20', '16:40', '17:00', '17:20', '17:40',
  '18:00', '18:20', '18:40', '19:00', '19:20', '19:40',
  '20:00', '20:20', '20:40', '21:00', '21:20', '21:40', '22:00'
]

const actualTemps = [
  29, 29, 30, 27.5, 22, 24.5, 27.5, 28.5, 28.5, 31, 24.5, 33,
  null, null, null, null, null, null, null
]

const forecastTemps = [
  null, null, null, null, null, null, null, null, null, null, null, 33,
  31.5, 31.5, 22, 29.8, 28, 25.5, 25.5
]

const avgLine = timePoints.map(() => 23.5)

const futureLegendItems = [
  { name: '平均温度', color: '#21e7b5', shape: 'bar' as const },
  { name: '室外温度', color: '#f0c014', shape: 'bar' as const },
  { name: '最低温', color: '#00aaff', shape: 'square' as const },
  { name: '最高温', color: '#ff6d04', shape: 'square' as const }
]

const futureSeriesColors: Record<string, string> = {
  平均温度: '#21e7b5',
  室外温度: '#f0c014',
  '室外温度(预测)': '#f0c014',
  最低温: '#00aaff',
  最高温: '#ff6d04'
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

onMounted(() => {
  if (!chartEl.value) return
  chart = echarts.init(chartEl.value)
  chart.setOption({
    animationDuration: 260,
    tooltip: {
      trigger: 'axis',
      backgroundColor: 'rgba(19, 44, 92, 0.92)',
      borderColor: 'rgba(56, 189, 248, 0.35)',
      textStyle: { color: '#fff', fontSize: 12 },
      formatter(params: unknown) {
        const list = Array.isArray(params) ? params : []
        if (!list.length) return ''
        const title = list[0].axisValue
        const lines = list
          .filter((p: { value: number | null }) => p.value !== null && p.value !== undefined)
          .map((p: { color: string; seriesName: string; value: number }) => {
            const dotColor = futureSeriesColors[p.seriesName] || p.color
            return `<div style="display:flex;align-items:center;justify-content:space-between;gap:12px;line-height:20px;">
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
      data: ['平均温度', '室外温度', '最低温', '最高温']
    },
    grid: { top: 32, left: 10, right: 18, bottom: 4, containLabel: true },
    xAxis: {
      type: 'category',
      boundaryGap: true,
      data: timePoints,
      axisLine: { lineStyle: { color: '#1e64b4', width: 1.5 } },
      axisTick: { show: false },
      axisLabel: {
        color: 'rgba(255, 255, 255, 0.85)',
        fontSize: 12,
        interval: 2,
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
      axisLabel: { color: 'rgba(255, 255, 255, 0.8)', fontSize: 12 },
      splitLine: { lineStyle: { color: 'rgba(255, 255, 255, 0.16)', type: 'dashed' } }
    },
    series: [
      {
        name: '平均温度',
        type: 'line',
        symbol: 'none',
        data: avgLine,
        lineStyle: { color: '#21e7b5', width: 1.5, type: 'dashed' },
        itemStyle: { color: '#21e7b5' }
      },
      {
        name: '室外温度',
        type: 'line',
        symbol: 'circle',
        symbolSize: 6,
        data: actualTemps,
        itemStyle: { color: '#0a1833', borderColor: '#f0c014', borderWidth: 2 },
        lineStyle: { color: '#f0c014', width: 2 },
        markPoint: {
          symbol: 'path://M0,0 L46,0 L46,22 L26,22 L23,26 L20,22 L0,22 Z',
          symbolSize: [46, 26],
          symbolOffset: [0, -19],
          label: { color: '#000000', fontSize: 15, fontWeight: 700, offset: [0, -2] },
          data: [
            {
              name: '最低温',
              coord: [4, 22],
              value: '-1.5',
              itemStyle: { color: '#00aaff' }
            },
            {
              name: '最高温',
              coord: [11, 33],
              value: '15.1',
              itemStyle: { color: '#ff6d04' }
            }
          ]
        }
      },
      {
        name: '室外温度(预测)',
        type: 'line',
        symbol: 'none',
        data: forecastTemps,
        lineStyle: { color: '#f0c014', width: 2, type: 'dashed' },
        tooltip: { show: true }
      },
      {
        name: '最低温',
        type: 'scatter',
        data: [],
        itemStyle: { color: '#00aaff' }
      },
      {
        name: '最高温',
        type: 'scatter',
        data: [],
        itemStyle: { color: '#ff6d04' }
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
  <div class="future-compact">
    <ModuleHeader title="今日气温">
      <template #right>
        <label class="header-select">
          <select v-model="source">
            <option value="气象源1">气象源1</option>
            <option value="气象源2">气象源2</option>
          </select>
          <img :src="dropdownArrow" alt="" class="select-arrow" width="10" height="6" />
        </label>
      </template>
    </ModuleHeader>

    <div class="card-body">

      <div class="live-banner">
        <div class="banner-main">
          <div class="now-weather">
            <WeatherConditionIcon type="partly-cloudy" :size="36" />
            <div class="now-text">
              <div class="now-temp tabular-nums">20℃</div>
              <div class="now-desc">多云</div>
            </div>
          </div>

          <div class="stat-trio">
            <div class="stat-col">
              <span class="stat-label">最高温度</span>
              <span class="stat-val val-orange tabular-nums">25℃</span>
            </div>
            <div class="stat-col">
              <span class="stat-label">最低温度</span>
              <span class="stat-val val-blue tabular-nums">20℃</span>
            </div>
            <div class="stat-col">
              <span class="stat-label">平均温度</span>
              <span class="stat-val val-green tabular-nums">22℃</span>
            </div>
          </div>

          <div class="wind-humidity">
            <div class="wh-row">
              <span class="wh-k">南风</span>
              <span class="wh-v tabular-nums">3~4级</span>
            </div>
            <div class="wh-row">
              <span class="wh-k">湿度</span>
              <span class="wh-v tabular-nums">52.5%</span>
            </div>
          </div>
        </div>

        <div class="status-badge">
          <div class="status-top">
            <div class="status-icon-box">
              <img :src="statusHouse" alt="" width="24" height="24" />
            </div>
            <div class="status-cn">正常</div>
          </div>
          <div class="status-en">NORMAL</div>
        </div>
      </div>

      <div class="warn-bar">
        <img :src="alertWarn" alt="" class="warn-icon" width="16" height="16" />
        <span class="warn-text" :title="alertMsg">{{ alertMsg }}</span>
      </div>

      <div class="chart-wrap">
        <div class="chart-header">
          <span class="chart-unit">(℃)</span>
          <div class="chart-legend">
            <button
              v-for="item in futureLegendItems"
              :key="item.name"
              type="button"
              class="legend-item"
              :class="{ 'is-hidden': hiddenSeries.has(item.name) }"
              @click="toggleSeries(item.name)"
            >
              <span
                :class="item.shape === 'bar' ? 'legend-bar' : 'legend-square'"
                :style="{ backgroundColor: item.color }"
              />
              <span class="legend-label">{{ item.name }}</span>
            </button>
          </div>
        </div>
        <div ref="chartEl" class="future-chart" />
      </div>
    </div>
  </div>
</template>

<style scoped lang="less">
.future-compact {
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
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 12px;
  background: var(--card-background, rgba(10, 24, 51, 0.8));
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
    padding: 0 28px 0 10px;
    border: none;
    outline: none;
    background: transparent;
    color: var(--text-color, #ffffff);
    font-size: 14px;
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
  right: 10px;
  pointer-events: none;
}

.live-banner {
  flex-shrink: 0;
  display: flex;
  align-items: stretch;
  gap: 6px;
}

.banner-main {
  flex: 1;
  min-width: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 8px var(--spacing-padding-xs, 8px);
  background: var(--surface-fill-50, rgba(28, 70, 146, 0.5));
}

.now-weather {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}

.now-temp { font-size: 18px; font-weight: 600; line-height: 22px; color: #ffffff; }
.now-desc { font-size: 14px; line-height: 18px; color: rgba(255, 255, 255, 0.88); }

.stat-trio {
  flex: 1;
  min-width: 0;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  align-items: center;
}

.stat-col {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
}

.stat-label { font-size: 12px; color: rgba(255, 255, 255, 0.78); white-space: nowrap; }

.stat-val {
  font-size: 16px;
  font-weight: 600;
  white-space: nowrap;

  &.val-orange { color: var(--data-orange-100, #ff6d04); }
  &.val-blue { color: var(--data-blue-100, #00aaff); }
  &.val-green { color: var(--data-green-100, #21e7b5); }
}

.wind-humidity {
  display: flex;
  flex-direction: column;
  gap: 4px;
  flex-shrink: 0;
}

.wh-row { display: flex; align-items: center; gap: 8px; font-size: 12px; white-space: nowrap; }
.wh-k { color: rgba(255, 255, 255, 0.72); }
.wh-v { color: #ffffff; font-weight: 500; }

.status-badge {
  width: 64px;
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.status-top {
  flex: 1;
  display: flex;
  align-items: stretch;
  gap: 2px;
}

.status-icon-box {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--surface-fill-50, rgba(28, 70, 146, 0.5));
}

.status-cn {
  width: 18px;
  display: flex;
  align-items: center;
  justify-content: center;
  writing-mode: vertical-rl;
  font-size: 11px;
  letter-spacing: 1px;
  color: rgba(147, 197, 253, 0.9);
  background: var(--surface-fill-50, rgba(28, 70, 146, 0.5));
}

.status-en {
  height: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 10px;
  letter-spacing: 0.6px;
  color: rgba(147, 197, 253, 0.85);
  background: var(--surface-fill-50, rgba(28, 70, 146, 0.5));
}

.warn-bar {
  flex-shrink: 0;
  min-height: 28px;
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 0 10px;
  background: var(--surface-fill-50, rgba(28, 70, 146, 0.5));
}

.warn-icon { flex-shrink: 0; }

.warn-text {
  flex: 1;
  min-width: 0;
  font-size: 12px;
  color: rgba(255, 255, 255, 0.88);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.chart-wrap {
  flex: 1;
  min-height: 140px;
  display: flex;
  flex-direction: column;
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
  gap: 6px 12px;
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
  font-size: 12px;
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

.legend-square {
  width: 8px;
  height: 8px;
  flex-shrink: 0;
}

.future-chart {
  flex: 1;
  width: 100%;
  min-height: 80px;
}

@container (max-width: 480px) {
  .header-select {
    width: 112px;
  }
  .wind-humidity,
  .status-badge {
    display: none;
  }
}
</style>
