<script setup lang="ts">
import type { ThemeId } from './context'

defineProps<{
  viewMode: 'stage' | 'grid'
  width: number
  height: number
  defaultWidth: number
  defaultHeight: number
  fillStage: boolean
  theme: ThemeId
  stressMode: boolean
}>()

const emit = defineEmits<{
  'update:viewMode': [mode: 'stage' | 'grid']
  'update:width': [w: number]
  'update:height': [h: number]
  'update:fillStage': [fill: boolean]
  'update:theme': [theme: ThemeId]
  'update:stressMode': [val: boolean]
  'apply-preset': [preset: 'original' | 'narrow' | 'wide' | 'fill']
}>()
</script>

<template>
  <header class="toolbar">
    <div class="toolbar-group">
      <div class="segmented">
        <button
          class="seg-btn"
          :class="{ active: viewMode === 'stage' }"
          @click="emit('update:viewMode', 'stage')"
        >
          单组件走查
        </button>
        <button
          class="seg-btn"
          :class="{ active: viewMode === 'grid' }"
          @click="emit('update:viewMode', 'grid')"
        >
          画板总览
        </button>
      </div>
    </div>

    <div v-if="viewMode === 'stage'" class="toolbar-group">
      <span class="group-label">尺寸预设</span>
      <button class="tool-btn" @click="emit('apply-preset', 'original')">
        1:1 原稿 ({{ defaultWidth }}×{{ defaultHeight }})
      </button>
      <button class="tool-btn" @click="emit('apply-preset', 'narrow')">窄态 0.75×</button>
      <button class="tool-btn" @click="emit('apply-preset', 'wide')">宽态 1.35×</button>
      <button
        class="tool-btn"
        :class="{ active: fillStage }"
        @click="emit('apply-preset', 'fill')"
      >
        填满舞台
      </button>

      <div class="dim-inputs">
        <label class="dim-field">
          <span>W</span>
          <input
            type="number"
            :value="width"
            :disabled="fillStage"
            @input="emit('update:width', Number(($event.target as HTMLInputElement).value) || defaultWidth)"
          />
        </label>
        <span class="dim-sep">×</span>
        <label class="dim-field">
          <span>H</span>
          <input
            type="number"
            :value="height"
            :disabled="fillStage"
            @input="emit('update:height', Number(($event.target as HTMLInputElement).value) || defaultHeight)"
          />
        </label>
      </div>
    </div>

    <div class="toolbar-group toolbar-right">
      <label class="select-field">
        <span>主题</span>
        <select :value="theme" @change="emit('update:theme', ($event.target as HTMLSelectElement).value as ThemeId)">
          <option value="yiwang">冀望 (默认)</option>
          <option value="gongye">工业</option>
          <option value="kongzhi">控制</option>
        </select>
      </label>

      <button
        class="tool-btn stress-btn"
        :class="{ active: stressMode }"
        title="拉长文案与极端数字以测试防溢出与省略规则"
        @click="emit('update:stressMode', !stressMode)"
      >
        极端文案压测: {{ stressMode ? '开' : '关' }}
      </button>
    </div>
  </header>
</template>

<style scoped lang="less">
.toolbar {
  height: 52px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 0 18px;
  background: #0a1426;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  overflow-x: auto;
}

.toolbar-group {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}

.toolbar-right {
  margin-left: auto;
}

.group-label {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.5);
  margin-right: 2px;
}

.segmented {
  display: inline-flex;
  padding: 2px;
  border-radius: 6px;
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.08);
}

.seg-btn {
  border: none;
  background: transparent;
  color: rgba(255, 255, 255, 0.65);
  font-size: 12px;
  padding: 5px 10px;
  border-radius: 4px;
  cursor: pointer;

  &.active {
    background: #0ea5e9;
    color: #fff;
    font-weight: 500;
  }
}

.tool-btn {
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: rgba(255, 255, 255, 0.04);
  color: rgba(255, 255, 255, 0.85);
  font-size: 12px;
  padding: 5px 10px;
  border-radius: 5px;
  cursor: pointer;
  white-space: nowrap;

  &:hover {
    border-color: rgba(56, 189, 248, 0.6);
    background: rgba(56, 189, 248, 0.1);
  }

  &.active {
    border-color: #38bdf8;
    background: rgba(56, 189, 248, 0.2);
    color: #7dd3fc;
  }
}

.stress-btn.active {
  border-color: #f59e0b;
  background: rgba(245, 158, 11, 0.18);
  color: #fcd34d;
}

.dim-inputs {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  margin-left: 4px;
}

.dim-field {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  background: rgba(0, 0, 0, 0.35);
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-radius: 5px;
  padding: 3px 6px;
  font-size: 11px;
  color: rgba(255, 255, 255, 0.5);

  input {
    width: 54px;
    border: none;
    outline: none;
    background: transparent;
    color: #fff;
    font-size: 12px;
    font-variant-numeric: tabular-nums;

    &:disabled {
      opacity: 0.45;
    }
  }
}

.dim-sep {
  color: rgba(255, 255, 255, 0.4);
  font-size: 12px;
}

.select-field {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: rgba(255, 255, 255, 0.6);

  select {
    background: #0f1c33;
    border: 1px solid rgba(255, 255, 255, 0.16);
    color: #fff;
    border-radius: 5px;
    padding: 4px 8px;
    font-size: 12px;
    outline: none;
  }
}
</style>
