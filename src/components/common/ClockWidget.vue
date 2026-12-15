<script setup lang="ts">
import { computed } from 'vue'
import { useStressMode } from '@/workbench/context'

const stressMode = useStressMode()
const timeText = computed(() => (stressMode?.value ? '23:59:59' : '15:02:67'))
const dateText = computed(() => (stressMode?.value ? '2026年12月31日 星期四' : '2022年5月24日'))
</script>

<template>
  <div class="clock-widget">
    <div class="clock-time tabular-nums" :title="timeText">{{ timeText }}</div>
    <div class="clock-date tabular-nums" :title="dateText">{{ dateText }}</div>
  </div>
</template>

<style scoped lang="less">
.clock-widget {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  justify-content: center;
  gap: var(--spacing-gap-xxxs, 4px);
  text-align: right;
  container-type: inline-size;
}

.clock-time {
  width: 100%;
  font-size: var(--font-size-heading-3, 26px);
  font-weight: var(--font-weight-bold, 700);
  line-height: 1.38;
  color: var(--text-color, #ffffff);
  white-space: nowrap;
}

.clock-date {
  width: 100%;
  opacity: 0.9;
  font-size: var(--font-size-subheading-2, 20px);
  font-weight: var(--font-weight-normal, 400);
  line-height: 1.3;
  color: var(--text-secondary-color, rgba(255, 255, 255, 0.88));
  white-space: nowrap;
}
</style>
