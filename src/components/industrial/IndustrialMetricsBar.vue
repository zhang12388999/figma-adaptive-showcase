<script setup lang="ts">
import { computed, ref } from 'vue'
import StatListItem from '@/components/foundation/StatListItem.vue'
import statHeat from '@/assets/figma/batch2a/stat-heat.svg'
import statSteam from '@/assets/figma/batch2a/stat-steam.svg'
import statSale from '@/assets/figma/batch2a/stat-sale.svg'
import statLoss from '@/assets/figma/batch2a/stat-loss.svg'
import { useStressMode } from '@/workbench/context'

const stressMode = useStressMode()
const activeIdx = ref(0)

const presets = [
  { icon: statHeat, value: '1767', stressValue: '176789.5', label: '实时供热量(MW)' },
  { icon: statSteam, value: '21.3', stressValue: '21345.3', label: '今日供汽总量(t)' },
  { icon: statSale, value: '21.3', stressValue: '21345.3', label: '今日售汽总量(t)' },
  { icon: statLoss, value: '1767', stressValue: '98.76%', label: '今日网损率' }
]

const current = computed(() => {
  const item = presets[activeIdx.value % presets.length]
  const suffix = stressMode?.value ? '（超长指标名称测试）' : ''
  return {
    icon: item.icon,
    value: stressMode?.value ? item.stressValue : item.value,
    label: `${item.label}${suffix}`
  }
})

function cyclePreset() {
  activeIdx.value = (activeIdx.value + 1) % presets.length
}
</script>

<template>
  <div class="single-stat-wrap" title="点击切换下一个指标图标预设" @click="cyclePreset">
    <StatListItem :icon="current.icon" :value="current.value" :label="current.label" />
  </div>
</template>

<style scoped lang="less">
.single-stat-wrap {
  width: 100%;
  height: 100%;
  cursor: pointer;
}
</style>
