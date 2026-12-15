<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import * as echarts from 'echarts'
import ModuleHeader from '@/components/foundation/ModuleHeader.vue'
import dotBg from '@/assets/figma/batch2b/industry-heat-dot-bg.png'
import pipe1 from '@/assets/figma/batch3a/net-pipe-1.svg'
import pipe2 from '@/assets/figma/batch3a/net-pipe-2.svg'
import pipe3 from '@/assets/figma/batch3a/net-pipe-3.svg'
import pipe4 from '@/assets/figma/batch3a/net-pipe-4.svg'

const pipes = [
  { name: '1号管网', value: '745.1', raw: 36, color: '#f0c014', icon: pipe1 },
  { name: '2号管网', value: '745.1', raw: 30, color: '#ff6d04', icon: pipe2 },
  { name: '3号管网', value: '745.1', raw: 12, color: '#21e7b5', icon: pipe3 },
  { name: '4号管网', value: '745.1', raw: 22, color: '#00aaff', icon: pipe4 }
]

const chartEl = ref<HTMLElement | null>(null)
let chart: echarts.ECharts | null = null
let resizeObserver: ResizeObserver | null = null

onMounted(() => {
  if (!chartEl.value) return
  chart = echarts.init(chartEl.value)
  chart.setOption({
    animationDuration: 300,
    tooltip: {
      trigger: 'item',
      backgroundColor: 'rgba(19, 44, 92, 0.92)',
      borderColor: 'rgba(56, 189, 248, 0.35)',
      textStyle: { color: '#ffffff', fontSize: 12 }
    },
    series: [
      {
        type: 'pie',
        radius: ['76%', '88%'],
        center: ['50%', '50%'],
        padAngle: 3,
        label: { show: false },
        labelLine: { show: false },
        data: pipes.map((p) => ({ name: p.name, value: p.raw, itemStyle: { color: p.color } }))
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
  <div class="net-area-wide">
    <ModuleHeader title="热网面积" />

    <div class="card-body">
      <div class="ring-box">
        <div class="ring-outer-frame">
          <img :src="dotBg" alt="" class="ring-dot-bg" />
          <div ref="chartEl" class="ring-canvas" />
          <div class="ring-center">
            <div class="ring-num tabular-nums">9052</div>
            <div class="ring-sub">供热面积</div>
            <div class="ring-sub">(万m²)</div>
          </div>
        </div>
      </div>

      <div class="cards-grid">
        <div v-for="p in pipes" :key="p.name" class="pipe-card">
          <div class="pipe-top">
            <img :src="p.icon" alt="" class="pipe-icon" width="36" height="36" />
            <div class="pipe-name" :title="p.name">{{ p.name }}</div>
          </div>
          <div class="pipe-val tabular-nums">{{ p.value }}</div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="less">
.net-area-wide {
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
  align-items: stretch;
  gap: var(--spacing-gap-sm, 10px);
  padding: var(--spacing-padding-base, 12px);
  background: var(--card-background, rgba(10, 24, 51, 0.8));
}

.ring-box {
  width: 184px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}

.ring-outer-frame {
  position: relative;
  width: 174px;
  height: 174px;
  aspect-ratio: 1;
  border-radius: 50%;
  border: 3px solid rgba(0, 170, 255, 0.32);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.ring-dot-bg {
  position: absolute;
  inset: 14%;
  width: 72%;
  height: 72%;
  border-radius: 50%;
  object-fit: cover;
  opacity: 0.65;
  pointer-events: none;
}

.ring-canvas {
  position: relative;
  z-index: 1;
  width: 100%;
  height: 100%;
}

.ring-center {
  position: absolute;
  z-index: 2;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  pointer-events: none;
}

.ring-num {
  font-size: var(--font-size-heading-3, 26px);
  font-weight: var(--font-weight-semibold, 600);
  color: var(--text-color, #ffffff);
  line-height: 1.15;
}

.ring-sub {
  font-size: 13px;
  line-height: 1.25;
  color: var(--text-secondary-color, rgba(255, 255, 255, 0.78));
}

.cards-grid {
  flex: 1;
  min-width: 0;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: var(--spacing-gap-xs, 8px);
}

.pipe-card {
  min-width: 0;
  display: flex;
  flex-direction: column;
  border-top: var(--statistic-card-border-width, 2px) solid var(--secondary-75, rgba(0, 80, 201, 0.75));
}

.pipe-top {
  height: 98px;
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-gap-base, 12px);
  padding: var(--spacing-padding-base, 12px) 6px;
  background: var(--surface-fill-50, rgba(28, 70, 146, 0.5));
}

.pipe-icon {
  flex-shrink: 0;
  display: block;
}

.pipe-name {
  min-width: 0;
  max-width: 100%;
  font-size: var(--font-size-lg, 18px);
  color: var(--text-secondary-color, rgba(255, 255, 255, 0.88));
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.pipe-val {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--surface-fill-25, rgba(28, 70, 146, 0.25));
  font-size: var(--font-size-heading-3, 26px);
  font-weight: var(--font-weight-medium, 500);
  color: var(--text-color, #ffffff);
}

@container (max-width: 680px) {
  .cards-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@container (max-width: 500px) {
  .card-body {
    flex-direction: column;
  }
  .ring-box {
    width: 100%;
    height: 180px;
  }
}
</style>
