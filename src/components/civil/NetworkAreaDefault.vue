<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import * as echarts from 'echarts'
import ModuleHeader from '@/components/foundation/ModuleHeader.vue'
import dotBg from '@/assets/figma/batch2b/industry-heat-dot-bg.png'

const items = [
  { name: '管网名称', value: '124.57', raw: 36, color: '#00aaff' },
  { name: '管网名称', value: '24.15', raw: 24, color: '#f0c014' },
  { name: '管网名称', value: '85.74', raw: 30, color: '#ff6d04' },
  { name: '管网名称', value: '55.4', raw: 10, color: '#21e7b5' }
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
        data: items.map((i) => ({ name: i.name, value: i.raw, itemStyle: { color: i.color } }))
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
  <div class="net-area-default">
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

      <div class="legend-list">
        <div v-for="(item, idx) in items" :key="idx" class="legend-row">
          <span class="row-square-cell">
            <span class="row-square" :style="{ backgroundColor: item.color }" />
          </span>
          <span class="row-name" :title="item.name">{{ item.name }}</span>
          <span class="row-val tabular-nums">{{ item.value }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="less">
.net-area-default {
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
  align-items: center;
  gap: var(--spacing-gap-sm, 10px);
  padding: var(--spacing-padding-base, 12px);
  background: var(--card-background, rgba(10, 24, 51, 0.8));
}

.ring-box {
  flex: 0.85;
  height: 100%;
  min-width: 130px;
  min-height: 130px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.ring-outer-frame {
  position: relative;
  width: 168px;
  height: 168px;
  max-width: 100%;
  max-height: 100%;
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

.legend-list {
  flex: 1.15;
  min-width: 0;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: var(--spacing-gap-xxs, 6px);
}

.legend-row {
  flex: 1;
  min-height: 0;
  display: flex;
  align-items: center;
  background: var(--surface-fill-25, rgba(28, 70, 146, 0.25));
}

.row-square-cell {
  width: 34px;
  height: 100%;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--surface-fill-50, rgba(28, 70, 146, 0.45));
}

.row-square {
  width: 12px;
  height: 12px;
  display: block;
}

.row-name {
  flex: 1;
  min-width: 0;
  padding: 0 10px;
  font-size: var(--font-size-base, 16px);
  color: var(--text-secondary-color, rgba(255, 255, 255, 0.88));
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.row-val {
  width: 120px;
  height: 100%;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--surface-fill-50, rgba(28, 70, 146, 0.45));
  font-size: var(--font-size-lg, 18px);
  font-weight: var(--font-weight-medium, 500);
  color: var(--text-color, #ffffff);
}

@container (max-width: 390px) {
  .card-body {
    flex-direction: column;
  }
  .ring-box {
    height: 140px;
    flex: 0 0 auto;
  }
  .legend-list {
    width: 100%;
  }
}
</style>
