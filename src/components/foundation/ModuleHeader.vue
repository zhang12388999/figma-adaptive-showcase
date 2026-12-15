<script setup lang="ts">
import defaultIcon from '@/assets/figma/batch1a/alert-header-icon.svg'
import { useStressMode } from '@/workbench/context'
import { computed } from 'vue'

const props = withDefaults(
  defineProps<{
    title: string
    iconSrc?: string
  }>(),
  {
    iconSrc: undefined
  }
)

const stressMode = useStressMode()
const displayTitle = computed(() =>
  stressMode?.value ? `${props.title}（超长自适应压力测试标题文本）` : props.title
)
</script>

<template>
  <header class="module-header">
    <div class="header-bg-fixed">
      <div class="header-accent-bar" />
    </div>
    <div class="header-bg-stretch" />
    <div class="header-content">
      <div class="header-left">
        <img class="header-icon" :src="iconSrc || defaultIcon" alt="" width="18.4" height="18.4" />
        <h3 class="header-title" :title="displayTitle">{{ displayTitle }}</h3>
      </div>
      <div v-if="$slots.right" class="header-right">
        <slot name="right" />
      </div>
    </div>
  </header>
</template>

<style scoped lang="less">
.module-header {
  position: relative;
  width: 100%;
  height: 46px;
  flex-shrink: 0;
  overflow: hidden;
  container-type: inline-size;
}

.header-bg-fixed {
  position: absolute;
  left: 0;
  top: 0;
  width: min(322px, 65%);
  height: 46px;
  border-top: 2px solid var(--primary-25, rgba(0, 170, 255, 0.25));
  border-bottom: 2px solid var(--primary-25, rgba(0, 170, 255, 0.25));
  background-image:
    linear-gradient(90deg, var(--secondary-25, rgba(0, 80, 201, 0.25)) 0%, var(--secondary-25, rgba(0, 80, 201, 0.25)) 100%),
    linear-gradient(90deg, var(--primary-50, rgba(0, 170, 255, 0.5)) 0%, var(--secondary-0, rgba(0, 80, 201, 0)) 100%),
    linear-gradient(90deg, var(--surface-decoration-background, rgb(10, 24, 51)) 0%, var(--surface-decoration-background, rgb(10, 24, 51)) 100%);
  overflow: hidden;
}

.header-accent-bar {
  position: absolute;
  left: 0;
  top: 50%;
  transform: translateY(-50%);
  width: 3.68px;
  height: 46px;
  background: var(--primary-100, #00aaff);
}

.header-bg-stretch {
  position: absolute;
  left: min(322px, 65%);
  right: 0;
  top: 0;
  height: 46px;
  border-top: 2px solid var(--primary-25, rgba(0, 170, 255, 0.25));
  border-bottom: 2px solid var(--primary-25, rgba(0, 170, 255, 0.25));
  border-right: 2px solid var(--primary-25, rgba(0, 170, 255, 0.25));
  background-image:
    linear-gradient(90deg, var(--secondary-25, rgba(0, 80, 201, 0.25)) 0%, var(--secondary-25, rgba(0, 80, 201, 0.25)) 100%),
    linear-gradient(90deg, var(--surface-decoration-background, rgb(10, 24, 51)) 0%, var(--surface-decoration-background, rgb(10, 24, 51)) 100%);
}

.header-content {
  position: relative;
  z-index: 1;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 0 9px 0 12.88px;
}

.header-left {
  flex: 1;
  min-width: 0;
  display: flex;
  align-items: center;
  gap: 6px;
}

.header-icon {
  flex-shrink: 0;
  width: 18.4px;
  height: 18.4px;
  display: block;
}

.header-title {
  margin: 0;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 22px;
  font-weight: var(--font-weight-semibold, 600);
  line-height: 1;
  letter-spacing: 1.1px;
  color: var(--text-color, #ffffff);
}

.header-right {
  flex-shrink: 0;
  display: flex;
  align-items: center;
  gap: 6px;
}
</style>
