<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import * as echarts from 'echarts'
import ModuleHeader from '@/components/foundation/ModuleHeader.vue'
import WeatherConditionIcon from '@/components/foundation/WeatherConditionIcon.vue'
import statusHouse from '@/assets/figma/batch1c/status-house.svg'
import alertWarn from '@/assets/figma/batch1c/alert-warn.svg'
import { useStressMode } from '@/workbench/context'

const stressMode = useStressMode()
const alertMsg = computed(() =>
  stressMode?.value
    ? '海淀区气象台29日07时25分发布大风蓝色预警，预计当前至29日16时将有6级以上阵风，请各供热站点加强巡检与防风加固措施'
    : '海淀区气象台29日07时25分发布大风蓝色预警，预计，当前至29日16时将发布大…'
)

const hours = [
  { time: '16:00', icon: 'sunny' as const, temp: 19 },
  { time: '17:00', icon: 'partly-cloudy' as const, temp: 20 },
  { time: '18:00', icon: 'light-rain' as const, temp: 19 },
  { time: '19:00', icon: 'sunny' as const, temp: 19 },
  { time: '20:00', icon: 'sunny' as const, temp: 19 },
  { time: '21:00', icon: 'sunny' as const, temp: 19 },
  { time: '22:00', icon: 'sunny' as const, temp: 19 }
]

const hourlyCurve = [19, 19.3, 18.8, 17.5, 22, 20.6, 22.1]
const chartEl = ref<HTMLElement | null>(null)
let chart: echarts.ECharts | null = null
let resizeObserver: ResizeObserver | null = null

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
    grid: { top: 8, bottom: 24, left: 0, right: 0, containLabel: false },
    xAxis: {
      type: 'category',
      boundaryGap: true,
      data: hours.map((h) => h.time),
      axisLine: { show: false },
      axisTick: { show: false },
      axisLabel: {
        color: 'rgba(255, 255, 255, 0.88)',
        fontSize: 13,
        margin: 8
      }
    },
    yAxis: { type: 'value', show: false, min: 15, max: 24 },
    series: [
      {
        name: '气温',
        type: 'line',
        symbol: 'circle',
        symbolSize: 6,
        data: hourlyCurve,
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
  <div class="live-forecast">
    <ModuleHeader title="今日气温" />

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
              <span class="stat-val val-yellow tabular-nums">25℃</span>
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

      <div class="hours-grid">
        <div v-for="(h, idx) in hours" :key="idx" class="hour-item">
          <WeatherConditionIcon :type="h.icon" :size="28" />
          <span class="hour-temp tabular-nums">{{ h.temp }}℃</span>
        </div>
      </div>

      <div class="chart-wrap">
        <div ref="chartEl" class="hourly-chart" />
      </div>
    </div>
  </div>
</template>

<style scoped lang="less">
.live-forecast {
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

.now-temp {
  font-size: 18px;
  font-weight: 600;
  line-height: 22px;
  color: #ffffff;
}

.now-desc {
  font-size: 14px;
  line-height: 18px;
  color: rgba(255, 255, 255, 0.88);
}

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

.stat-label {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.78);
  white-space: nowrap;
}

.stat-val {
  font-size: 16px;
  font-weight: 600;
  white-space: nowrap;

  &.val-yellow { color: var(--data-yellow-100, #f0c014); }
  &.val-blue { color: var(--data-blue-100, #00aaff); }
  &.val-green { color: var(--data-green-100, #21e7b5); }
}

.wind-humidity {
  display: flex;
  flex-direction: column;
  gap: 4px;
  flex-shrink: 0;
}

.wh-row {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  white-space: nowrap;
}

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

.warn-icon {
  flex-shrink: 0;
}

.warn-text {
  flex: 1;
  min-width: 0;
  font-size: 12px;
  color: rgba(255, 255, 255, 0.88);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.hours-grid {
  flex-shrink: 0;
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
  align-items: center;
  padding-top: 4px;
}

.hour-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
}

.hour-temp {
  font-size: 14px;
  color: #ffffff;
}

.chart-wrap {
  flex: 1;
  min-height: 70px;
}

.hourly-chart {
  width: 100%;
  height: 100%;
}

@container (max-width: 480px) {
  .wind-humidity,
  .status-badge {
    display: none;
  }
}
</style>
