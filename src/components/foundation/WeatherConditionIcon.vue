<script setup lang="ts">
import sunSvg from '@/assets/figma/batch1c/sun.svg'
import partlySunSvg from '@/assets/figma/batch1c/partly-sun.svg'
import partlyCloudSvg from '@/assets/figma/batch1c/partly-cloud.svg'
import liveSunCoreSvg from '@/assets/figma/batch1c/live-sun-core.svg'
import liveCloudSvg from '@/assets/figma/batch1c/live-cloud.svg'
import rainDropsSvg from '@/assets/figma/batch1c/rain-drops.svg'

withDefaults(
  defineProps<{
    type: 'sunny' | 'partly-cloudy' | 'light-rain'
    size?: number
  }>(),
  {
    size: 32
  }
)
</script>

<template>
  <span class="wx-icon" :style="{ width: `${size}px`, height: `${size}px` }">
    <template v-if="type === 'sunny'">
      <img :src="sunSvg" alt="" class="layer-sun" />
    </template>
    <template v-else-if="type === 'partly-cloudy'">
      <img :src="partlySunSvg" alt="" class="layer-partly-sun" />
      <img :src="partlyCloudSvg" alt="" class="layer-partly-cloud" />
    </template>
    <template v-else>
      <img :src="liveSunCoreSvg" alt="" class="layer-rain-sun-core" />
      <img :src="liveCloudSvg" alt="" class="layer-rain-cloud" />
      <img :src="rainDropsSvg" alt="" class="layer-rain-drops" />
    </template>
  </span>
</template>

<style scoped lang="less">
.wx-icon {
  position: relative;
  display: inline-block;
  flex-shrink: 0;
}

.layer-sun {
  position: absolute;
  inset: 6%;
  width: 88%;
  height: 88%;
}

.layer-partly-sun {
  position: absolute;
  left: 12%;
  top: 12%;
  width: 36%;
  height: 36%;
}

.layer-partly-cloud {
  position: absolute;
  left: 14%;
  top: 22%;
  width: 74%;
  height: 56%;
}

.layer-rain-sun-core {
  position: absolute;
  left: 10%;
  top: 8%;
  width: 36%;
  height: 36%;
}

.layer-rain-cloud {
  position: absolute;
  left: 14%;
  top: 18%;
  width: 74%;
  height: 54%;
}

.layer-rain-drops {
  position: absolute;
  left: 34%;
  top: 76%;
  width: 32%;
  height: 16%;
}
</style>
