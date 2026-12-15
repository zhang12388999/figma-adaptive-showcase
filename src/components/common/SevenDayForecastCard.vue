<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import * as echarts from 'echarts'
import ModuleHeader from '@/components/foundation/ModuleHeader.vue'
import WeatherConditionIcon from '@/components/foundation/WeatherConditionIcon.vue'
import dropdownArrow from '@/assets/figma/batch1c/dropdown-arrow.svg'

const source = ref('气象源1')
const chartEl = ref<HTMLElement | null>(null)
let chart: echarts.ECharts | null = null
let resizeObserver: ResizeObserver | null = null

const days = [
  { week: '周一', date: '02-27', icon: 'sunny' as const, high: 19, low: 12, wind: '0~3级风', humidity: '25.4%' },
  { week: '周二', date: '02-27', icon: 'sunny' as const, high: 19, low: 12, wind: '0~3级风', humidity: '25.4%' },
  { week: '周三', date: '02-27', icon: 'partly-cloudy' as const, high: 19, low: 12, wind: '0~3级风', humidity: '25.4%' },
  { week: '周四', date: '02-27', icon: 'sunny' as const, high: 19, low: 12, wind: '0~3级风', humidity: '25.4%' },
  { week: '周五', date: '02-27', icon: 'partly-cloudy' as const, high: 19, low: 12, wind: '0~3级风', humidity: '25.4%' },
  { week: '周六', date: '02-27', icon: 'sunny' as const, high: 19, low: 12, wind: '0~3级风', humidity: '25.4%' },
  { week: '周日', date: '02-27', icon: 'sunny' as const, high: 19, low: 12, wind: '0~3级风', humidity: '25.4%' }
]

const highTrend = [17, 17.5, 16.5, 15.5, 20.5, 19, 20.5]
const lowTrend = [11.5, 12, 11.2, 10, 15, 13.5, 15]

onMounted(() => {
  if (!chartEl.value) return
  chart = echarts.init(chartEl.value)
  chart.setOption({
    animationDuration: 260,
    tooltip: {
      trigger: 'axis',
      backgroundColor: 'rgba(19, 44, 92, 0.92)',
      borderColor: 'rgba(56, 189, 248, 0.35)',
      textStyle: { color: '#fff', fontSize: 12 }
    },
    grid: { top: 8, bottom: 8, left: 0, right: 0, containLabel: false },
    xAxis: {
      type: 'category',
      boundaryGap: true,
      show: false,
      data: days.map((d) => d.week)
    },
    yAxis: {
      type: 'value',
      show: false,
      min: 8,
      max: 23
    },
    series: [
      {
        name: '最高温',
        type: 'line',
        symbol: 'circle',
        symbolSize: 6,
        data: highTrend,
        itemStyle: { color: '#0a1833', borderColor: '#f59e0b', borderWidth: 2 },
        lineStyle: { color: '#f59e0b', width: 2 }
      },
      {
        name: '最低温',
        type: 'line',
        symbol: 'circle',
        symbolSize: 6,
        data: lowTrend,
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
  <div class="forecast-card">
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
      <div class="days-stage">
        <div class="days-grid">
          <div v-for="(d, idx) in days" :key="idx" class="day-col">
            <div class="day-top">
              <div class="day-week">{{ d.week }}</div>
              <div class="day-date tabular-nums">{{ d.date }}</div>
              <div class="day-icon-box">
                <WeatherConditionIcon :type="d.icon" :size="32" />
              </div>
              <div class="day-high tabular-nums">{{ d.high }}℃</div>
            </div>

            <div class="day-chart-spacer" />

            <div class="day-bottom">
              <div class="day-low tabular-nums">{{ d.low }}℃</div>
              <div class="day-meta" :title="d.wind">{{ d.wind }}</div>
              <div class="day-meta tabular-nums" :title="d.humidity">{{ d.humidity }}</div>
            </div>
          </div>
        </div>

        <div ref="chartEl" class="trend-overlay" />
      </div>
    </div>
  </div>
</template>

<style scoped lang="less">
.forecast-card {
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

.card-body {
  flex: 1;
  min-height: 0;
  padding: var(--spacing-padding-base, 12px);
  background: var(--card-background, rgba(10, 24, 51, 0.8));
}

.days-stage {
  position: relative;
  width: 100%;
  height: 100%;
}

.days-grid {
  width: 100%;
  height: 100%;
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
  gap: 6px;
}

.day-col {
  min-width: 0;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  padding: var(--spacing-padding-base, 12px) var(--spacing-padding-xs, 8px);
  background: rgba(6, 30, 67, 0.9);
  text-align: center;
}

.day-top,
.day-bottom {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.day-week {
  font-size: 15px;
  line-height: 18px;
  color: var(--text-color, #ffffff);
  white-space: nowrap;
}

.day-date {
  margin-top: 2px;
  font-size: 13px;
  line-height: 16px;
  color: var(--text-secondary-color, rgba(255, 255, 255, 0.72));
  white-space: nowrap;
}

.day-icon-box {
  margin: 6px 0 4px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.day-high,
.day-low {
  font-size: 14px;
  font-weight: 500;
  line-height: 16px;
  color: var(--text-color, #ffffff);
  white-space: nowrap;
}

.day-chart-spacer {
  flex: 1;
  min-height: 46px;
}

.day-meta {
  min-width: 0;
  margin-top: 4px;
  font-size: 12px;
  line-height: 14px;
  color: var(--text-secondary-color, rgba(255, 255, 255, 0.72));
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 100%;
}

.trend-overlay {
  position: absolute;
  left: 0;
  right: 0;
  top: 112px;
  bottom: 72px;
  pointer-events: auto;
}

@container (max-width: 470px) {
  .header-select {
    width: 112px;
  }
  .day-meta {
    display: none;
  }
  .trend-overlay {
    bottom: 36px;
  }
}
</style>
