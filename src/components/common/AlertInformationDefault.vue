<script setup lang="ts">
import { computed } from 'vue'
import ModuleHeader from '@/components/foundation/ModuleHeader.vue'
import { useStressMode } from '@/workbench/context'

interface AlertRow {
  index: number
  source: string
  time: string
  level: 'critical' | 'warning' | 'normal'
  levelLabel: string
  value: string
  content: string
}

const stressMode = useStressMode()

const rows = computed<AlertRow[]>(() => {
  const longSuffix = stressMode?.value ? '（超长节点名称及详细故障定位说明文本溢出验证）' : ''
  return [
    {
      index: 1,
      source: `告警来源告警来源告警来源${longSuffix}`,
      time: '88.7',
      level: 'critical',
      levelLabel: '非常紧急',
      value: '2548',
      content: `数据通讯异常数据通讯异常数据通讯异常${longSuffix}`
    },
    {
      index: 2,
      source: `告警来源告警来源告警来源${longSuffix}`,
      time: '88.7',
      level: 'warning',
      levelLabel: '紧急',
      value: '2548',
      content: `数据通讯异常数据通讯异常数据通讯异常${longSuffix}`
    },
    {
      index: 1,
      source: `告警来源告警来源告警来源${longSuffix}`,
      time: '88.7',
      level: 'critical',
      levelLabel: '非常紧急',
      value: '2548',
      content: `数据通讯异常数据通讯异常数据通讯异常…${longSuffix}`
    },
    {
      index: 2,
      source: `告警来源告警来源告警来源${longSuffix}`,
      time: '88.7',
      level: 'normal',
      levelLabel: '一般',
      value: '2548',
      content: `数据通讯异常数据通讯异常数据通讯异常${longSuffix}`
    },
    {
      index: 1,
      source: `告警来源告警来源告警来源${longSuffix}`,
      time: '88.7',
      level: 'normal',
      levelLabel: '一般',
      value: '2548',
      content: `数据通讯异常数据通讯异常数据通讯异常…${longSuffix}`
    },
    {
      index: 2,
      source: `告警来源告警来源告警来源${longSuffix}`,
      time: '88.7',
      level: 'warning',
      levelLabel: '紧急',
      value: '2548',
      content: `数据通讯异常数据通讯异常数据通讯异常…${longSuffix}`
    }
  ]
})
</script>

<template>
  <div class="alert-card">
    <ModuleHeader title="告警信息" />

    <div class="alert-body">
      <div class="alert-table-scroll">
        <div class="alert-table-header">
          <div class="col-idx" />
          <div class="col-source">告警来源</div>
          <div class="col-time">告警时间</div>
          <div class="col-level">告警等级</div>
          <div class="col-value">异常数值</div>
          <div class="col-content">告警内容</div>
        </div>

        <div
          v-for="(row, idx) in rows"
          :key="idx"
          class="alert-row"
          :class="idx % 2 === 0 ? 'row-odd' : 'row-even'"
        >
          <div class="col-idx tabular-nums">{{ row.index }}</div>
          <div class="col-source" :title="row.source">{{ row.source }}</div>
          <div class="col-time tabular-nums">{{ row.time }}</div>
          <div class="col-level">
            <span class="level-badge" :class="`level-${row.level}`">{{ row.levelLabel }}</span>
          </div>
          <div class="col-value tabular-nums">{{ row.value }}</div>
          <div class="col-content" :title="row.content">{{ row.content }}</div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="less">
.alert-card {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  container-type: inline-size;
}

.alert-body {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  padding: var(--spacing-padding-base, 12px);
  background: var(--card-background, rgba(10, 24, 51, 0.8));
}

.alert-table-scroll {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  scroll-padding-block-start: 48px;
  display: flex;
  flex-direction: column;
}

.alert-table-header {
  position: sticky;
  top: 0;
  z-index: 2;
  min-height: 42px;
  margin-bottom: var(--spacing-gap-xxs, 6px);
  flex-shrink: 0;
  display: grid;
  grid-template-columns: 32px minmax(110px, 1.4fr) minmax(80px, 0.8fr) minmax(92px, 0.9fr) minmax(80px, 0.8fr) minmax(140px, 2fr);
  align-items: center;
  background:
    linear-gradient(
      var(--surface-fill-50, rgba(28, 70, 146, 0.5)),
      var(--surface-fill-50, rgba(28, 70, 146, 0.5))
    ),
    #0a1833;
  font-size: var(--font-size-base, 16px);
  font-weight: var(--font-weight-medium, 500);
  color: var(--text-secondary-color, rgba(255, 255, 255, 0.88));
}

.alert-row {
  min-height: 36px;
  flex-shrink: 0;
  display: grid;
  grid-template-columns: 32px minmax(110px, 1.4fr) minmax(80px, 0.8fr) minmax(92px, 0.9fr) minmax(80px, 0.8fr) minmax(140px, 2fr);
  align-items: center;
  font-size: var(--font-size-base, 16px);
  font-weight: var(--font-weight-normal, 400);
  color: var(--text-color, #ffffff);

  &.row-odd {
    background: var(--surface-fill-25, rgba(28, 70, 146, 0.25));
  }
  &.row-even {
    background: transparent;
  }
}

.col-idx,
.col-source,
.col-time,
.col-level,
.col-value,
.col-content {
  min-width: 0;
  padding: 0 6px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.col-idx,
.col-time,
.col-level,
.col-value {
  text-align: center;
}

.col-source,
.col-content {
  text-align: left;
}

.col-level {
  display: flex;
  align-items: center;
  justify-content: center;
}

.level-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 80px;
  padding: var(--spacing-padding-xxxs, 4px) var(--spacing-padding-xxs, 6px);
  font-size: var(--font-size-base, 16px);
  line-height: 1;
  border-style: solid;
  border-width: var(--border-width-lg, 2px);
  white-space: nowrap;

  &.level-critical {
    background: var(--status-error-background, rgba(122, 20, 25, 0.5));
    border-color: var(--status-error-border-color, rgba(244, 51, 63, 0.5));
    color: var(--status-error-color, #f4333f);
  }

  &.level-warning {
    background: var(--status-warning-background, rgba(85, 63, 1, 0.5));
    border-color: var(--status-warning-border-color, rgba(240, 192, 20, 0.5));
    color: var(--status-warning-color, #f0c014);
  }

  &.level-normal {
    background: var(--status-success-background, rgba(1, 80, 55, 0.5));
    border-color: var(--status-success-border-color, rgba(33, 231, 181, 0.5));
    color: var(--status-success-color, #21e7b5);
  }
}

@container (max-width: 600px) {
  .alert-table-header,
  .alert-row {
    grid-template-columns: minmax(96px, 1.4fr) minmax(80px, 0.8fr) minmax(92px, 0.9fr) minmax(80px, 0.8fr) minmax(140px, 2fr);
  }
  .col-idx {
    display: none;
  }
}

@container (max-width: 500px) {
  .alert-table-header,
  .alert-row {
    grid-template-columns: minmax(90px, 1.4fr) minmax(80px, 0.8fr) minmax(92px, 0.9fr) minmax(120px, 2fr);
  }
  .col-value {
    display: none;
  }
}

@container (max-width: 420px) {
  .alert-table-header,
  .alert-row {
    grid-template-columns: minmax(80px, 1.4fr) minmax(92px, 0.9fr) minmax(100px, 2fr);
  }
  .col-time {
    display: none;
  }
}
</style>
