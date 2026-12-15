<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import type { ShowcaseItem } from '@/registry/components'

const props = defineProps<{
  item: ShowcaseItem
  width: number
  height: number
  fillStage: boolean
}>()

const emit = defineEmits<{
  'update:width': [value: number]
  'update:height': [value: number]
  'exit-fill': []
}>()

const stageWrapRef = ref<HTMLElement | null>(null)
const componentContainerRef = ref<HTMLElement | null>(null)
const specExpanded = ref(true)
const draggingAxis = ref<'x' | 'y' | 'xy' | null>(null)

interface OverlayBar {
  el: HTMLElement
  top: number
  right: number
  trackHeight: number
  thumbTop: number
  thumbHeight: number
}

const overlayBars = ref<OverlayBar[]>([])
const draggingBarEl = ref<HTMLElement | null>(null)

let startX = 0
let startY = 0
let startW = 0
let startH = 0

let thumbDragBar: OverlayBar | null = null
let thumbStartY = 0
let thumbStartScrollTop = 0
let thumbRatio = 1

let syncRafId = 0
let containerResizeObserver: ResizeObserver | null = null
let containerMutationObserver: MutationObserver | null = null

function syncScrollbars() {
  syncRafId = 0
  const container = componentContainerRef.value
  if (!container) {
    overlayBars.value = []
    return
  }

  const containerRect = container.getBoundingClientRect()
  if (containerRect.width <= 0 || containerRect.height <= 0) {
    overlayBars.value = []
    return
  }

  const nextBars: OverlayBar[] = []
  const elements = container.querySelectorAll<HTMLElement>('*')
  for (const el of elements) {
    if (el.scrollHeight <= el.clientHeight + 1 || el.clientHeight <= 0) continue
    const overflowY = getComputedStyle(el).overflowY
    if (overflowY !== 'auto' && overflowY !== 'scroll') continue

    const elRect = el.getBoundingClientRect()
    if (elRect.width <= 0 || elRect.height <= 0) continue

    const trackHeight = Math.max(0, elRect.height - 4)
    if (trackHeight < 12) continue

    const maxScroll = el.scrollHeight - el.clientHeight
    const thumbHeight = Math.min(
      trackHeight,
      Math.max(24, (el.clientHeight / el.scrollHeight) * trackHeight)
    )
    const maxThumbTop = Math.max(0, trackHeight - thumbHeight)
    const thumbTop = maxScroll > 0 ? (el.scrollTop / maxScroll) * maxThumbTop : 0

    const rightOffset = containerRect.right - elRect.right
    nextBars.push({
      el,
      top: elRect.top - containerRect.top + 2,
      right: rightOffset <= 24 ? 2 : rightOffset + 2,
      trackHeight,
      thumbTop,
      thumbHeight
    })
  }

  overlayBars.value = nextBars
}

function scheduleSyncScrollbars() {
  if (syncRafId) return
  syncRafId = window.requestAnimationFrame(syncScrollbars)
}

function startThumbDrag(bar: OverlayBar, e: PointerEvent) {
  thumbDragBar = bar
  draggingBarEl.value = bar.el
  thumbStartY = e.clientY
  thumbStartScrollTop = bar.el.scrollTop
  const maxScroll = Math.max(0, bar.el.scrollHeight - bar.el.clientHeight)
  const maxTrackMove = Math.max(1, bar.trackHeight - bar.thumbHeight)
  thumbRatio = maxScroll / maxTrackMove
  window.addEventListener('pointermove', onThumbPointerMove)
  window.addEventListener('pointerup', onThumbPointerUp)
}

function onThumbPointerMove(e: PointerEvent) {
  if (!thumbDragBar) return
  const dy = e.clientY - thumbStartY
  thumbDragBar.el.scrollTop = thumbStartScrollTop + dy * thumbRatio
}

function onThumbPointerUp() {
  thumbDragBar = null
  draggingBarEl.value = null
  window.removeEventListener('pointermove', onThumbPointerMove)
  window.removeEventListener('pointerup', onThumbPointerUp)
}

const scaleRatio = computed(() => {
  const wPct = Math.round((props.width / props.item.defaultWidth) * 100)
  const hPct = Math.round((props.height / props.item.defaultHeight) * 100)
  return { wPct, hPct }
})

const stageBoxStyle = computed(() => {
  if (props.fillStage) {
    return {
      width: '100%',
      height: '100%'
    }
  }
  return {
    width: `${props.width}px`,
    height: `${props.height}px`
  }
})

function startDrag(axis: 'x' | 'y' | 'xy', e: PointerEvent) {
  e.preventDefault()
  if (props.fillStage) {
    emit('exit-fill')
  }
  draggingAxis.value = axis
  startX = e.clientX
  startY = e.clientY
  startW = props.width
  startH = props.height
  window.addEventListener('pointermove', onPointerMove)
  window.addEventListener('pointerup', onPointerUp)
}

function onPointerMove(e: PointerEvent) {
  if (!draggingAxis.value) return
  const dx = e.clientX - startX
  const dy = e.clientY - startY

  if (draggingAxis.value === 'x' || draggingAxis.value === 'xy') {
    const nextW = Math.round(Math.max(1, startW + dx))
    emit('update:width', nextW)
  }
  if (draggingAxis.value === 'y' || draggingAxis.value === 'xy') {
    const nextH = Math.round(Math.max(1, startH + dy))
    emit('update:height', nextH)
  }
}

function onPointerUp() {
  draggingAxis.value = null
  window.removeEventListener('pointermove', onPointerMove)
  window.removeEventListener('pointerup', onPointerUp)
}

onMounted(() => {
  const container = componentContainerRef.value
  if (container) {
    container.addEventListener('scroll', scheduleSyncScrollbars, true)
    containerResizeObserver = new ResizeObserver(scheduleSyncScrollbars)
    containerResizeObserver.observe(container)
    containerMutationObserver = new MutationObserver(scheduleSyncScrollbars)
    containerMutationObserver.observe(container, { childList: true, subtree: true })
  }
  nextTick(scheduleSyncScrollbars)
})

watch(
  [() => props.item.id, () => props.width, () => props.height, () => props.fillStage],
  () => {
    nextTick(scheduleSyncScrollbars)
  }
)

onBeforeUnmount(() => {
  window.removeEventListener('pointermove', onPointerMove)
  window.removeEventListener('pointerup', onPointerUp)
  window.removeEventListener('pointermove', onThumbPointerMove)
  window.removeEventListener('pointerup', onThumbPointerUp)
  componentContainerRef.value?.removeEventListener('scroll', scheduleSyncScrollbars, true)
  containerResizeObserver?.disconnect()
  containerMutationObserver?.disconnect()
  if (syncRafId) {
    window.cancelAnimationFrame(syncRafId)
  }
})
</script>

<template>
  <div class="stage-workspace">
    <div ref="stageWrapRef" class="stage-canvas">
      <div class="ruler-bar">
        <span class="ruler-badge">
          <template v-if="fillStage">自适应填满容器</template>
          <template v-else>
            {{ width }} × {{ height }} px
            <span class="ruler-diff">
              (原稿 {{ item.defaultWidth }}×{{ item.defaultHeight }} · W:{{ scaleRatio.wPct }}% / H:{{ scaleRatio.hPct }}%)
            </span>
          </template>
        </span>
        <span class="ruler-node">Figma Node: {{ item.figmaNodeId }}</span>
      </div>

      <div class="stage-center">
        <div
          class="resizable-frame"
          :class="{ 'is-dragging': draggingAxis !== null }"
          :style="stageBoxStyle"
        >
          <div ref="componentContainerRef" class="component-container">
            <component :is="item.component" />
          </div>

          <div
            v-for="(bar, idx) in overlayBars"
            :key="idx"
            class="overlay-scrollbar-track"
            :style="{
              top: `${bar.top}px`,
              right: `${bar.right}px`,
              height: `${bar.trackHeight}px`
            }"
          >
            <div
              class="overlay-scrollbar-thumb"
              :class="{ 'is-dragging': draggingBarEl === bar.el }"
              :style="{
                transform: `translateY(${bar.thumbTop}px)`,
                height: `${bar.thumbHeight}px`
              }"
              @pointerdown.stop.prevent="startThumbDrag(bar, $event)"
            />
          </div>

          <div
            class="handle handle-right"
            title="左右拖拽调整宽度"
            @pointerdown="startDrag('x', $event)"
          >
            <span class="handle-grip" />
          </div>

          <div
            class="handle handle-bottom"
            title="上下拖拽调整高度"
            @pointerdown="startDrag('y', $event)"
          >
            <span class="handle-grip-h" />
          </div>

          <div
            class="handle handle-corner"
            title="同时调整宽高"
            @pointerdown="startDrag('xy', $event)"
          />
        </div>
      </div>
    </div>

    <div class="spec-drawer" :class="{ 'is-collapsed': !specExpanded }">
      <div class="spec-drawer-header" @click="specExpanded = !specExpanded">
        <div class="spec-title-group">
          <span class="spec-tag">自适应规则说明</span>
          <span class="spec-comp-name">{{ item.section }} / {{ item.name }}</span>
        </div>
        <span class="spec-toggle">{{ specExpanded ? '收起' : '展开' }}</span>
      </div>
      <div v-if="specExpanded" class="spec-drawer-body">
        <ul class="rule-list">
          <li v-for="(rule, idx) in item.adaptiveRules" :key="idx">{{ rule }}</li>
        </ul>
      </div>
    </div>
  </div>
</template>

<style scoped lang="less">
.stage-workspace {
  flex: 1;
  min-width: 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
  background: radial-gradient(circle at 50% 25%, #0c1931 0%, #050a14 75%);
}

.stage-canvas {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  padding: 16px 24px 20px;
  overflow: auto;
  background-image:
    linear-gradient(rgba(56, 189, 248, 0.04) 1px, transparent 1px),
    linear-gradient(90deg, rgba(56, 189, 248, 0.04) 1px, transparent 1px);
  background-size: 24px 24px;
}

.ruler-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 16px;
  flex-shrink: 0;
}

.ruler-badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 5px 12px;
  border-radius: 6px;
  background: rgba(15, 29, 54, 0.85);
  border: 1px solid rgba(56, 189, 248, 0.25);
  font-size: 12px;
  font-weight: 600;
  color: #7dd3fc;
  font-variant-numeric: tabular-nums;
}

.ruler-diff {
  font-weight: 400;
  color: rgba(255, 255, 255, 0.58);
}

.ruler-node {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.45);
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
}

.stage-center {
  flex: 1;
  min-height: 0;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding: 8px 16px 24px;
}

.resizable-frame {
  position: relative;
  flex-shrink: 0;
  outline: 1px dashed rgba(56, 189, 248, 0.4);
  background: rgba(7, 15, 30, 0.55);
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.45);
  transition: outline-color 0.15s ease;

  &.is-dragging {
    outline-color: #38bdf8;
    user-select: none;
  }
}

.component-container {
  width: 100%;
  height: 100%;
  container-type: size;
  container-name: widget-stage;
  overflow: hidden;
}

.overlay-scrollbar-track {
  position: absolute;
  width: 6px;
  pointer-events: none;
  z-index: 15;
}

.overlay-scrollbar-thumb {
  width: 5px;
  margin-left: auto;
  border-radius: 3px;
  background: rgba(148, 163, 184, 0.38);
  pointer-events: auto;
  cursor: grab;
  transition: background 0.15s ease;

  &:hover,
  &.is-dragging {
    background: rgba(0, 170, 255, 0.78);
    cursor: grabbing;
  }
}

.handle {
  position: absolute;
  z-index: 20;
}

.handle-right {
  top: 0;
  right: -12px;
  width: 12px;
  height: 100%;
  cursor: ew-resize;
  display: flex;
  align-items: center;
  justify-content: center;

  &:hover .handle-grip {
    background: #38bdf8;
  }
}

.handle-grip {
  width: 4px;
  height: 36px;
  border-radius: 2px;
  background: rgba(125, 211, 252, 0.45);
  transition: background 0.15s;
}

.handle-bottom {
  left: 0;
  bottom: -12px;
  width: 100%;
  height: 12px;
  cursor: ns-resize;
  display: flex;
  align-items: center;
  justify-content: center;

  &:hover .handle-grip-h {
    background: #38bdf8;
  }
}

.handle-grip-h {
  width: 36px;
  height: 4px;
  border-radius: 2px;
  background: rgba(125, 211, 252, 0.45);
  transition: background 0.15s;
}

.handle-corner {
  right: -10px;
  bottom: -10px;
  width: 16px;
  height: 16px;
  cursor: nwse-resize;
  border-radius: 3px;
  background: rgba(56, 189, 248, 0.25);
  border: 1px solid rgba(56, 189, 248, 0.7);

  &:hover {
    background: #38bdf8;
  }
}

.spec-drawer {
  flex-shrink: 0;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  background: #091223;
}

.spec-drawer-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 20px;
  cursor: pointer;
  user-select: none;

  &:hover {
    background: rgba(255, 255, 255, 0.03);
  }
}

.spec-title-group {
  display: flex;
  align-items: center;
  gap: 10px;
}

.spec-tag {
  font-size: 11px;
  padding: 2px 8px;
  border-radius: 4px;
  background: rgba(14, 165, 233, 0.18);
  color: #38bdf8;
  border: 1px solid rgba(56, 189, 248, 0.3);
}

.spec-comp-name {
  font-size: 13px;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.88);
}

.spec-toggle {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.55);
}

.spec-drawer-body {
  padding: 0 20px 14px;
}

.rule-list {
  margin: 0;
  padding-left: 18px;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 6px 24px;
  font-size: 12px;
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.72);
}
</style>
