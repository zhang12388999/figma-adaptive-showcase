<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import * as echarts from 'echarts'
import ModuleHeader from '@/components/foundation/ModuleHeader.vue'
import roomDecorBg from '@/assets/civil/room-decor-bg.svg'
import roomDecorBorder from '@/assets/civil/room-decor-border.svg'
import roomDotDecor from '@/assets/civil/room-dot-decor.png'

const leftCards = [
  { label: '今日完成工单', value: '36' },
  { label: '今日来电总量', value: '124' }
]

const categories = [
  { label: '维修', value: '31', color: '#00aaff' },
  { label: '咨询', value: '31', color: '#00aaff' },
  { label: '设施', value: '62', color: '#f0c014' },
  { label: '漏水', value: '31', color: '#00aaff' },
  { label: '水压小', value: '31', color: '#21e7b5' },
  { label: '其他', value: '31', color: '#00aaff' }
]

const chartRef = ref<HTMLElement | null>(null)
let chart: echarts.ECharts | null = null
let observer: ResizeObserver | null = null

onMounted(() => {
  if (!chartRef.value) return
  chart = echarts.init(chartRef.value)
  chart.setOption({
    tooltip: {
      trigger: 'item',
      backgroundColor: 'rgba(10, 24, 51, 0.94)',
      borderColor: 'rgba(0, 170, 255, 0.5)',
      textStyle: { color: '#fff', fontSize: 13 }
    },
    series: [
      {
        type: 'pie',
        radius: ['80%', '88%'],
        center: ['50%', '50%'],
        startAngle: 90,
        padAngle: 3,
        label: { show: false },
        labelLine: { show: false },
        emphasis: { scale: false },
        data: [
          { value: 31, name: '维修', itemStyle: { color: '#f4333f' } },
          { value: 31, name: '咨询', itemStyle: { color: '#ff6d04' } },
          { value: 62, name: '设施', itemStyle: { color: '#f19905' } },
          { value: 20, name: '水压小', itemStyle: { color: '#21e7b5' } }
        ]
      }
    ]
  })
  observer = new ResizeObserver(() => chart?.resize())
  observer.observe(chartRef.value)
})

onBeforeUnmount(() => {
  observer?.disconnect()
  chart?.dispose()
})
</script>

<template>
  <div class="service-orders-wide">
    <ModuleHeader title="客服工单" />

    <div class="card-body">
      <div class="left-cards">
        <div v-for="card in leftCards" :key="card.label" class="stat-card">
          <div class="stat-card-head">{{ card.label }}</div>
          <div class="stat-card-val tabular-nums">{{ card.value }}</div>
        </div>
      </div>

      <div class="right-main">
        <div class="ring-box">
          <img :src="roomDecorBg" alt="" class="ring-bg" />
          <img :src="roomDecorBorder" alt="" class="ring-border" />
          <img :src="roomDotDecor" alt="" class="ring-dots" />
          <div ref="chartRef" class="ring-chart" />
          <div class="ring-center">
            <div class="ring-num tabular-nums">124</div>
            <div class="ring-sub">处理中工单</div>
          </div>
        </div>

        <div class="cat-grid">
          <div v-for="cat in categories" :key="cat.label" class="cat-row">
            <div class="swatch-cell">
              <span class="swatch" :style="{ background: cat.color }" />
            </div>
            <div class="cat-label" :title="cat.label">{{ cat.label }}</div>
            <div class="cat-val tabular-nums">{{ cat.value }}</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="less">
.service-orders-wide {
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
  padding: var(--spacing-padding-base, 12px);
  background: var(--card-background, rgba(10, 24, 51, 0.8));
  display: flex;
  align-items: center;
  gap: var(--spacing-gap-xs, 8px);
}

.left-cards {
  width: 220px;
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  gap: var(--spacing-gap-xs, 8px);
}

.stat-card {
  min-height: 87px;
  background: var(--surface-fill-25, rgba(28, 70, 146, 0.25));
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.stat-card-head {
  min-height: 40px;
  background: var(--surface-fill-50, rgba(28, 70, 146, 0.5));
  border-top: var(--border-width-md, 2px) solid var(--content-border-color, rgba(0, 170, 255, 0.5));
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 6px 12px;
  font-size: var(--font-size-base, 16px);
  font-weight: var(--font-weight-medium, 500);
  color: var(--text-secondary-color, rgba(255, 255, 255, 0.88));
  white-space: nowrap;
}

.stat-card-val {
  flex: 1;
  padding: 10px 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: var(--font-size-heading-3, 26px);
  font-weight: var(--font-weight-medium, 500);
  line-height: 1;
  color: var(--text-color, #ffffff);
}

.right-main {
  flex: 1;
  min-width: 0;
  display: flex;
  align-items: center;
  gap: var(--spacing-gap-ms, 16px);
}

.ring-box {
  position: relative;
  width: 182px;
  height: 182px;
  flex-shrink: 0;
}

.ring-bg {
  position: absolute;
  inset: 9.8%;
  width: 80.4%;
  height: 80.4%;
  display: block;
}

.ring-border {
  position: absolute;
  inset: 3.4%;
  width: 93.2%;
  height: 93.2%;
  display: block;
}

.ring-dots {
  position: absolute;
  inset: 14.2%;
  width: 71.6%;
  height: 71.6%;
  object-fit: cover;
  display: block;
}

.ring-chart {
  position: relative;
  width: 100%;
  height: 100%;
  z-index: 1;
}

.ring-center {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  pointer-events: none;
  z-index: 2;
}

.ring-num {
  font-size: var(--font-size-heading-3, 26px);
  font-weight: var(--font-weight-medium, 500);
  line-height: 32px;
  color: var(--text-color, #ffffff);
}

.ring-sub {
  font-size: var(--font-size-base, 16px);
  color: var(--text-secondary-color, rgba(255, 255, 255, 0.88));
}

.cat-grid {
  flex: 1;
  min-width: 0;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--spacing-gap-xxs, 6px) var(--spacing-gap-xs, 8px);
}

.cat-row {
  min-height: 36px;
  display: grid;
  grid-template-columns: 36px minmax(0, 1fr) minmax(46px, 0.85fr);
  align-items: stretch;
  min-width: 0;
}

.swatch-cell {
  background: var(--surface-fill-75, rgba(28, 70, 146, 0.75));
  display: flex;
  align-items: center;
  justify-content: center;
}

.swatch {
  width: 12px;
  height: 12px;
  display: block;
}

.cat-label {
  background: var(--surface-fill-25, rgba(28, 70, 146, 0.25));
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 4px 6px;
  font-size: var(--font-size-base, 16px);
  color: var(--text-secondary-color, rgba(255, 255, 255, 0.88));
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  min-width: 0;
}

.cat-val {
  background: var(--surface-fill-50, rgba(28, 70, 146, 0.5));
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 6px;
  font-size: var(--font-size-lg, 18px);
  font-weight: var(--font-weight-medium, 500);
  color: var(--text-color, #ffffff);
}

@container (max-width: 640px) {
  .card-body {
    flex-direction: column;
    align-items: stretch;
  }

  .left-cards {
    width: 100%;
    flex-direction: row;
  }

  .stat-card {
    flex: 1;
  }
}

@container (max-width: 460px) {
  .right-main {
    flex-direction: column;
    align-items: stretch;
  }

  .ring-box {
    align-self: center;
  }
}

@container (max-width: 360px) {
  .left-cards {
    flex-direction: column;
  }

  .cat-grid {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
