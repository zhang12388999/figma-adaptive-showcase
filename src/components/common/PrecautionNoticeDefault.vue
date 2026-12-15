<script setup lang="ts">
import { computed } from 'vue'
import noticeBell from '@/assets/figma/batch1a/notice-bell.svg'
import { useStressMode } from '@/workbench/context'

const stressMode = useStressMode()
const message = computed(() =>
  stressMode?.value
    ? '11月15日起，管网温度将会大幅升高至95℃，请各热力站与一线巡检人员密切关注管网相关动态，及时做好安全防护与应急调度准备！'
    : '11月15日起，管网温度将会升高，请大家密切关注管网相关动态，及时做好安全…'
)
</script>

<template>
  <div class="precaution-notice">
    <img :src="noticeBell" alt="" class="notice-icon" width="22" height="22" />
    <span class="notice-label">注意事项:</span>
    <span class="notice-text" :title="message">{{ message }}</span>
  </div>
</template>

<style scoped lang="less">
.precaution-notice {
  width: 100%;
  height: 46px;
  display: flex;
  align-items: center;
  gap: var(--spacing-gap-xxs, 6px);
  padding: var(--spacing-padding-base, 12px) var(--spacing-padding-md, 24px) var(--spacing-padding-base, 12px) var(--spacing-padding-base, 12px);
  background: var(--surface-fill-50, rgba(28, 70, 146, 0.5));
  border-bottom: var(--card-border-width, 2px) solid var(--content-border-color, rgba(0, 170, 255, 0.5));
  border-bottom-right-radius: var(--radius-full, 9999px);
  overflow: hidden;
  container-type: inline-size;
}

.notice-icon {
  width: 22px;
  height: 22px;
  flex-shrink: 0;
  display: block;
}

.notice-label {
  flex-shrink: 0;
  font-size: var(--font-size-lg, 18px);
  font-weight: var(--font-weight-medium, 500);
  line-height: 1;
  color: var(--text-secondary-color, rgba(255, 255, 255, 0.88));
  white-space: nowrap;
}

.notice-text {
  flex: 1;
  min-width: 0;
  font-size: var(--font-size-lg, 18px);
  font-weight: var(--font-weight-medium, 500);
  line-height: 1.2;
  color: var(--text-color, #ffffff);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

@container (max-width: 320px) {
  .notice-label {
    display: none;
  }
}
</style>
