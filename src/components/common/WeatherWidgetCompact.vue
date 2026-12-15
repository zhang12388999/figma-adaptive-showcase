<script setup lang="ts">
import { computed } from 'vue'
import weatherThunder from '@/assets/figma/batch1a/weather-thunder.png'
import { useStressMode } from '@/workbench/context'

const stressMode = useStressMode()
const tempRange = computed(() => (stressMode?.value ? '-18~34℃' : '17~34℃'))
</script>

<template>
  <div class="weather-compact">
    <div class="weather-icon-wrap">
      <img :src="weatherThunder" alt="雷阵雨" class="weather-icon" />
    </div>
    <div class="weather-temp tabular-nums" :title="tempRange">{{ tempRange }}</div>
  </div>
</template>

<style scoped lang="less">
.weather-compact {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  container-type: inline-size;
}

.weather-icon-wrap {
  width: 36px;
  height: 36px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}

.weather-icon {
  width: 36px;
  height: 36px;
  object-fit: cover;
  display: block;
}

.weather-temp {
  width: 100%;
  text-align: center;
  font-size: var(--font-size-lg, 18px);
  font-weight: var(--font-weight-normal, 400);
  line-height: 24px;
  color: var(--text-color, #ffffff);
  white-space: nowrap;
}
</style>
