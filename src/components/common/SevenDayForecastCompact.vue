<script setup lang="ts">
import ModuleHeader from '@/components/foundation/ModuleHeader.vue'
import SevenDayTempChart from '@/components/foundation/SevenDayTempChart.vue'
</script>

<template>
  <div class="forecast-compact">
    <ModuleHeader title="未来七天天气预报" />
    <div class="card-body">
      <SevenDayTempChart />
    </div>
  </div>
</template>

<style scoped lang="less">
.forecast-compact {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.card-body {
  flex: 1;
  min-height: 0;
  padding: var(--spacing-padding-base, 12px);
  background: var(--card-background, rgba(10, 24, 51, 0.8));
}
</style>
