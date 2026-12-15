<script setup lang="ts">
import { computed } from 'vue'
import weatherThunder from '@/assets/figma/batch1a/weather-thunder.png'
import { useStressMode } from '@/workbench/context'

const stressMode = useStressMode()
const weatherText = computed(() => (stressMode?.value ? '强雷阵雨转多云' : '雷阵雨'))
const tempText = computed(() => (stressMode?.value ? '-12~20℃' : '17~20℃'))
</script>

<template>
  <div class="weather-detailed">
    <div class="weather-icon-wrap">
      <img :src="weatherThunder" alt="天气图标" class="weather-icon" />
    </div>
    <div class="weather-info">
      <span class="weather-label" :title="weatherText">{{ weatherText }}</span>
      <span class="weather-temp tabular-nums" :title="tempText">{{ tempText }}</span>
    </div>
  </div>
</template>

<style scoped lang="less">
.weather-detailed {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-gap-xxs, 6px);
  padding: var(--spacing-padding-xxs, 6px) var(--spacing-padding-base, 12px);
  container-type: inline-size;
}

.weather-icon-wrap {
  width: 36px;
  height: 36px;
  flex-shrink: 0;
}

.weather-icon {
  width: 36px;
  height: 36px;
  object-fit: cover;
  display: block;
}

.weather-info {
  flex: 0 0 auto;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  gap: var(--spacing-gap-xxs, 6px);
}

.weather-label,
.weather-temp {
  white-space: nowrap;
  font-size: var(--font-size-subheading-2, 20px);
  line-height: 26px;
  color: var(--text-color, #ffffff);
}

.weather-label {
  font-weight: var(--font-weight-normal, 400);
}

.weather-temp {
  font-weight: var(--font-weight-medium, 500);
}

@container (max-width: 115px) {
  .weather-icon-wrap,
  .weather-icon {
    width: 28px;
    height: 28px;
  }
}
</style>
