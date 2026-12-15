<script setup lang="ts">
import ModuleHeader from '@/components/foundation/ModuleHeader.vue'
import LoadForecastChart from '@/components/foundation/LoadForecastChart.vue'
</script>

<template>
  <div class="load-compact-card">
    <ModuleHeader title="负荷预测与实际供热" />
    <div class="card-body">
      <LoadForecastChart />
    </div>
  </div>
</template>

<style scoped lang="less">
.load-compact-card {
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
  background: var(--content-background, #0a1833);
}
</style>
