<script setup lang="ts">
import { computed } from 'vue'
import { BOARD_LIST, type BoardId, type ShowcaseItem } from '@/registry/components'

const props = defineProps<{
  activeBoard: BoardId
  selectedId: string
  items: ShowcaseItem[]
}>()

const emit = defineEmits<{
  'update:activeBoard': [board: BoardId]
  select: [id: string]
}>()

const groupedSections = computed(() => {
  const boardItems = props.items.filter((i) => i.board === props.activeBoard)
  const map = new Map<string, ShowcaseItem[]>()
  for (const item of boardItems) {
    const list = map.get(item.section) ?? []
    list.push(item)
    map.set(item.section, list)
  }
  return Array.from(map.entries()).map(([section, list]) => ({ section, list }))
})
</script>

<template>
  <aside class="sidebar">
    <div class="brand">
      <div class="brand-title">大屏 UI 自适应实验室</div>
      <div class="brand-sub">Figma 1:1 还原 · B 端规则走查</div>
    </div>

    <div class="board-tabs">
      <button
        v-for="b in BOARD_LIST"
        :key="b.id"
        class="board-tab"
        :class="{ active: activeBoard === b.id, disabled: b.statusText === '待接入' }"
        @click="emit('update:activeBoard', b.id)"
      >
        <span>{{ b.label }}</span>
        <span v-if="b.statusText" class="tab-badge">{{ b.statusText }}</span>
      </button>
    </div>

    <div class="nav-scroll">
      <template v-if="groupedSections.length > 0">
        <div v-for="group in groupedSections" :key="group.section" class="nav-group">
          <div class="nav-group-title">{{ group.section }}</div>
          <button
            v-for="item in group.list"
            :key="item.id"
            class="nav-item"
            :class="{ active: selectedId === item.id }"
            @click="emit('select', item.id)"
          >
            <span class="nav-item-name">{{ item.name }}</span>
            <span class="nav-item-size">{{ item.defaultWidth }}×{{ item.defaultHeight }}</span>
          </button>
        </div>
      </template>
      <div v-else class="empty-board">
        当前画板将在下一阶段接入，请先在「通用图表组件」中走查已还原组件。
      </div>
    </div>
  </aside>
</template>

<style scoped lang="less">
.sidebar {
  width: 272px;
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  background: #081020;
  border-right: 1px solid rgba(255, 255, 255, 0.08);
}

.brand {
  padding: 16px 16px 12px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
}

.brand-title {
  font-size: 15px;
  font-weight: 600;
  color: #fff;
}

.brand-sub {
  margin-top: 4px;
  font-size: 12px;
  color: rgba(255, 255, 255, 0.5);
}

.board-tabs {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 10px 12px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
}

.board-tab {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 7px 10px;
  border-radius: 6px;
  border: 1px solid transparent;
  background: transparent;
  color: rgba(255, 255, 255, 0.72);
  font-size: 12px;
  cursor: pointer;
  text-align: left;

  &:hover {
    background: rgba(255, 255, 255, 0.04);
  }

  &.active {
    background: rgba(14, 165, 233, 0.16);
    border-color: rgba(56, 189, 248, 0.4);
    color: #7dd3fc;
    font-weight: 500;
  }

  &.disabled {
    opacity: 0.58;
  }
}

.tab-badge {
  font-size: 10px;
  padding: 1px 6px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.08);
  color: rgba(255, 255, 255, 0.55);
}

.nav-scroll {
  flex: 1;
  overflow-y: auto;
  padding: 12px;
}

.nav-group {
  margin-bottom: 16px;
}

.nav-group-title {
  padding: 0 8px 6px;
  font-size: 11px;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.42);
  letter-spacing: 0.4px;
}

.nav-item {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 8px 10px;
  margin-bottom: 2px;
  border: none;
  border-radius: 6px;
  background: transparent;
  color: rgba(255, 255, 255, 0.82);
  font-size: 12px;
  cursor: pointer;
  text-align: left;

  &:hover {
    background: rgba(255, 255, 255, 0.05);
  }

  &.active {
    background: #0ea5e9;
    color: #ffffff;

    .nav-item-size {
      color: rgba(255, 255, 255, 0.85);
    }
  }
}

.nav-item-name {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.nav-item-size {
  flex-shrink: 0;
  font-size: 11px;
  color: rgba(255, 255, 255, 0.45);
  font-variant-numeric: tabular-nums;
}

.empty-board {
  padding: 24px 12px;
  font-size: 12px;
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.45);
  text-align: center;
}
</style>
