<script setup lang="ts">
import { computed, provide, ref, watch } from 'vue'
import { SHOWCASE_ITEMS, type BoardId } from '@/registry/components'
import SidebarNav from '@/workbench/SidebarNav.vue'
import Toolbar from '@/workbench/Toolbar.vue'
import ResizableStage from '@/workbench/ResizableStage.vue'
import { STRESS_MODE_KEY, type ThemeId } from '@/workbench/context'

const activeBoard = ref<BoardId>('common')
const selectedId = ref<string>(SHOWCASE_ITEMS[0]?.id ?? '')
const viewMode = ref<'stage' | 'grid'>('stage')
const fillStage = ref(false)
const theme = ref<ThemeId>('yiwang')
const stressMode = ref(false)

provide(STRESS_MODE_KEY, stressMode)

const currentItem = computed(
  () => SHOWCASE_ITEMS.find((i) => i.id === selectedId.value) ?? SHOWCASE_ITEMS[0]
)

const stageWidth = ref(currentItem.value?.defaultWidth ?? 600)
const stageHeight = ref(currentItem.value?.defaultHeight ?? 300)

watch(
  currentItem,
  (next) => {
    if (!next) return
    stageWidth.value = next.defaultWidth
    stageHeight.value = next.defaultHeight
    fillStage.value = false
  },
  { immediate: true }
)

watch(theme, (val) => {
  if (val === 'yiwang') {
    document.documentElement.removeAttribute('data-theme')
  } else {
    document.documentElement.setAttribute('data-theme', val)
  }
})

watch(activeBoard, (nextBoard) => {
  const first = SHOWCASE_ITEMS.find((i) => i.board === nextBoard)
  if (first) {
    selectedId.value = first.id
    stageWidth.value = first.defaultWidth
    stageHeight.value = first.defaultHeight
    fillStage.value = false
  }
})

function handleSelect(id: string) {
  selectedId.value = id
  viewMode.value = 'stage'
  const target = SHOWCASE_ITEMS.find((i) => i.id === id)
  if (target) {
    stageWidth.value = target.defaultWidth
    stageHeight.value = target.defaultHeight
    fillStage.value = false
  }
}

function applyPreset(preset: 'original' | 'narrow' | 'wide' | 'fill') {
  if (!currentItem.value) return
  if (preset === 'fill') {
    fillStage.value = true
    return
  }
  fillStage.value = false
  if (preset === 'original') {
    stageWidth.value = currentItem.value.defaultWidth
    stageHeight.value = currentItem.value.defaultHeight
  } else if (preset === 'narrow') {
    stageWidth.value = Math.max(1, Math.round(currentItem.value.defaultWidth * 0.75))
    stageHeight.value = currentItem.value.defaultHeight
  } else if (preset === 'wide') {
    stageWidth.value = Math.round(currentItem.value.defaultWidth * 1.35)
    stageHeight.value = currentItem.value.defaultHeight
  }
}

const boardItems = computed(() => SHOWCASE_ITEMS.filter((i) => i.board === activeBoard.value))
</script>

<template>
  <div class="app-shell">
    <SidebarNav
      :active-board="activeBoard"
      :selected-id="selectedId"
      :items="SHOWCASE_ITEMS"
      @update:active-board="activeBoard = $event"
      @select="handleSelect"
    />

    <main class="main-area">
      <Toolbar
        v-model:view-mode="viewMode"
        v-model:width="stageWidth"
        v-model:height="stageHeight"
        v-model:fill-stage="fillStage"
        v-model:theme="theme"
        v-model:stress-mode="stressMode"
        :default-width="currentItem?.defaultWidth ?? 600"
        :default-height="currentItem?.defaultHeight ?? 300"
        @apply-preset="applyPreset"
      />

      <ResizableStage
        v-if="viewMode === 'stage' && currentItem"
        v-model:width="stageWidth"
        v-model:height="stageHeight"
        :item="currentItem"
        :fill-stage="fillStage"
        @exit-fill="fillStage = false"
      />

      <div v-else-if="viewMode === 'grid'" class="grid-overview">
        <div
          v-for="item in boardItems"
          :key="item.id"
          class="grid-card"
          @click="handleSelect(item.id)"
        >
          <div class="grid-card-header">
            <span>{{ item.section }} · {{ item.name }}</span>
            <span class="grid-card-dim">{{ item.defaultWidth }}×{{ item.defaultHeight }}</span>
          </div>
          <div class="grid-card-preview">
            <div
              class="grid-widget-box"
              :style="{ width: `${item.defaultWidth}px`, height: `${item.defaultHeight}px` }"
            >
              <component :is="item.component" />
            </div>
          </div>
        </div>
      </div>

      <div v-else class="empty-stage">正在加载组件列表...</div>
    </main>
  </div>
</template>

<style scoped lang="less">
.app-shell {
  width: 100%;
  height: 100%;
  display: flex;
  overflow: hidden;
}

.main-area {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.grid-overview {
  flex: 1;
  overflow: auto;
  padding: 20px;
  display: flex;
  flex-wrap: wrap;
  align-content: flex-start;
  gap: 20px;
  background: #050a14;
}

.grid-card {
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 8px;
  background: rgba(11, 21, 40, 0.72);
  padding: 12px;
  cursor: pointer;
  transition: border-color 0.15s;

  &:hover {
    border-color: #38bdf8;
  }
}

.grid-card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 10px;
  font-size: 12px;
  color: rgba(255, 255, 255, 0.85);
}

.grid-card-dim {
  font-size: 11px;
  color: rgba(255, 255, 255, 0.45);
  font-variant-numeric: tabular-nums;
}

.grid-card-preview {
  overflow: auto;
  max-width: 100%;
}

.grid-widget-box {
  container-type: size;
}

.empty-stage {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  color: rgba(255, 255, 255, 0.5);
  font-size: 14px;
}
</style>
