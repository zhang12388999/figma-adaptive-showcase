<script setup lang="ts">
import statBg from '@/assets/figma/batch2a/stat-bg.svg'

defineProps<{
  icon: string
  value: string
  label: string
}>()
</script>

<template>
  <div class="stat-item">
    <div class="stat-icon-box">
      <img :src="statBg" alt="" class="stat-icon-bg" />
      <img :src="icon" alt="" class="stat-icon-fg" />
    </div>
    <div class="stat-text">
      <div class="stat-value tabular-nums" :title="value">{{ value }}</div>
      <div class="stat-label" :title="label">{{ label }}</div>
    </div>
  </div>
</template>

<style scoped lang="less">
.stat-item {
  width: 100%;
  height: 100%;
  min-width: 0;
  display: flex;
  align-items: center;
  gap: var(--spacing-gap-sm, 10px);
  padding: var(--spacing-padding-base, 12px) var(--spacing-padding-xxs, 6px);
}

.stat-icon-box {
  position: relative;
  width: 52px;
  height: 52px;
  flex-shrink: 0;
}

.stat-icon-bg {
  width: 52px;
  height: 52px;
  display: block;
}

.stat-icon-fg {
  position: absolute;
  left: 7px;
  top: 7px;
  width: 38px;
  height: 38px;
  display: block;
}

.stat-text {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.stat-value {
  height: 31px;
  display: flex;
  align-items: center;
  font-size: var(--font-size-heading-3, 26px);
  font-weight: var(--font-weight-medium, 500);
  line-height: 1;
  color: var(--text-color, #ffffff);
  white-space: nowrap;
}

.stat-label {
  opacity: 0.9;
  font-size: var(--font-size-lg, 18px);
  font-weight: var(--font-weight-medium, 500);
  line-height: 1.2;
  color: var(--text-secondary-color, rgba(255, 255, 255, 0.88));
  white-space: nowrap;
}
</style>
