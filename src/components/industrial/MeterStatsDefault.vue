<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import * as echarts from 'echarts'
import ModuleHeader from '@/components/foundation/ModuleHeader.vue'
import meterPedestal from '@/assets/figma/batch2b/meter-pedestal.svg'
import meterHouse from '@/assets/figma/batch2b/meter-house.svg'

interface MeterGroup {
  rate: string
  pct: number
  color: string
  totalLabel: string
  totalVal: string
  onlineLabel: string
  onlineVal: string
}

const groups: MeterGroup[] = [
  {
    rate: '85.6%',
    pct: 62,
    color: '#00aaff',
    totalLabel: '流量表总数',
    totalVal: '145',
    onlineLabel: '流量表在线',
    onlineVal: '128'
  },
  {
    rate: '85.6%',
    pct: 74,
    color: '#f0c014',
    totalLabel: '温压表总数',
    totalVal: '146',
    onlineLabel: '温压表在线',
    onlineVal: '125'
  }
]

const chartRefs = ref<(HTMLElement | null)[]>([])
const charts: echarts.ECharts[] = []
let resizeObserver: ResizeObserver | null = null

onMounted(() => {
  resizeObserver = new ResizeObserver(() => charts.forEach((c) => c.resize()))
  groups.forEach((g, idx) => {
    const el = chartRefs.value[idx]
    if (!el) return
    const instance = echarts.init(el)
    instance.setOption({
      animationDuration: 300,
      series: [
        {
          type: 'pie',
          radius: ['76%', '92%'],
          center: ['50%', '50%'],
          startAngle: 90,
          label: { show: false },
          labelLine: { show: false },
          silent: true,
          data: [
            { value: g.pct, itemStyle: { color: g.color, borderRadius: 4 } },
            { value: 100 - g.pct, itemStyle: { color: 'rgba(28, 70, 146, 0.55)' } }
          ]
        }
      ]
    })
    charts.push(instance)
    resizeObserver?.observe(el)
  })
})

onBeforeUnmount(() => {
  resizeObserver?.disconnect()
  charts.forEach((c) => c.dispose())
})
</script>

<template>
  <div class="meter-stats-card">
    <ModuleHeader title="表计统计" />

    <div class="card-body">
      <div v-for="(g, idx) in groups" :key="g.totalLabel" class="meter-row">
        <div class="ring-visual">
          <div class="ring-stage">
            <img :src="meterPedestal" alt="" class="pedestal-img" />
            <div class="ring-box">
              <div
                :ref="(el) => (chartRefs[idx] = el as HTMLElement | null)"
                class="ring-canvas"
              />
              <img :src="meterHouse" alt="" class="house-img" />
            </div>
          </div>
          <div class="online-rate">
            <span class="rate-label">在线率</span>
            <span class="rate-val tabular-nums">{{ g.rate }}</span>
          </div>
        </div>

        <div class="stat-cards">
          <div class="stat-box">
            <div class="stat-header" :title="g.totalLabel">{{ g.totalLabel }}</div>
            <div class="stat-body tabular-nums">{{ g.totalVal }}</div>
          </div>
          <div class="stat-box">
            <div class="stat-header" :title="g.onlineLabel">{{ g.onlineLabel }}</div>
            <div class="stat-body tabular-nums">{{ g.onlineVal }}</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="less">
.meter-stats-card {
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
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: var(--spacing-gap-sm, 10px);
  padding: var(--spacing-padding-base, 12px);
  background: var(--card-background, rgba(10, 24, 51, 0.8));
}

.meter-row {
  flex: 1;
  min-height: 0;
  display: flex;
  align-items: stretch;
  gap: var(--spacing-gap-sm, 10px);
}

.ring-visual {
  width: 138px;
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
}

.ring-stage {
  position: relative;
  width: 116px;
  flex: 1;
  min-height: 92px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.pedestal-img {
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 112px;
  height: auto;
  pointer-events: none;
}

.ring-box {
  position: relative;
  width: 78px;
  height: 78px;
  margin-bottom: 18px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.ring-canvas {
  width: 100%;
  height: 100%;
}

.house-img {
  position: absolute;
  width: 34px;
  height: 34px;
  pointer-events: none;
}

.online-rate {
  display: flex;
  align-items: center;
  gap: 8px;
  white-space: nowrap;
}

.rate-label {
  font-size: var(--font-size-base, 16px);
  color: var(--text-secondary-color, rgba(255, 255, 255, 0.82));
}

.rate-val {
  font-size: var(--font-size-lg, 18px);
  font-weight: var(--font-weight-medium, 500);
  color: var(--text-color, #ffffff);
}

.stat-cards {
  flex: 1;
  min-width: 0;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--spacing-gap-xs, 8px);
}

.stat-box {
  min-width: 0;
  display: flex;
  flex-direction: column;
  border-top: var(--border-width-md, 2px) solid var(--content-border-color, rgba(0, 170, 255, 0.5));
}

.stat-header {
  min-width: 0;
  max-width: 100%;
  padding: var(--spacing-padding-ms, 16px) var(--spacing-padding-xs, 8px);
  text-align: center;
  background: var(--surface-fill-50, rgba(28, 70, 146, 0.5));
  font-size: var(--font-size-lg, 18px);
  color: var(--text-secondary-color, rgba(255, 255, 255, 0.88));
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.stat-body {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--surface-fill-25, rgba(28, 70, 146, 0.25));
  font-size: 24px;
  font-weight: var(--font-weight-medium, 500);
  color: var(--text-color, #ffffff);
}

@container (max-width: 360px) {
  .ring-visual {
    width: 112px;
  }
  .stat-cards {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
