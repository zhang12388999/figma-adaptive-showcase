<script setup lang="ts">
import { computed, ref } from 'vue'
import StatListItem from '@/components/foundation/StatListItem.vue'
import civilArea from '@/assets/figma/batch3a/civil-area.svg'
import statHeat from '@/assets/figma/batch2a/stat-heat.svg'
import civilDays from '@/assets/figma/batch3a/civil-days.svg'
import civilFlow from '@/assets/figma/batch3a/civil-flow.svg'
import { useStressMode } from '@/workbench/context'

const stressMode = useStressMode()
const activeIdx = ref(0)

const presets = [
  { icon: civilArea, value: '15267', stressValue: '152678.9', label: '供热面积(万m²)' },
  { icon: statHeat, value: '1767', stressValue: '17678.5', label: '实时供热量(MW)' },
  { icon: statHeat, value: '1767', stressValue: '987654', label: '累计供热量(GJ)' },
  { icon: civilDays, value: '198', stressValue: '3650', label: '供热运行天数' },
  { icon: civilFlow, value: '32389.1', stressValue: '323890.1', label: '总循环流量(t/h)' }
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
  <div class="single-stat-wrap" title="点击切换下一个民用指标图标预设" @click="cyclePreset">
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
