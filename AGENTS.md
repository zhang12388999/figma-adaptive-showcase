# AGENTS.md — AI 协作与开发指引

本文件用于指导同事在使用 AI 编程助手（Antigravity / Cursor / Claude Code / Codex 等）拉取本仓库后，快速理解项目结构、依赖约束、Figma 设计稿映射与自适应红线并直接继续开发。

## 1. 技术栈与具体依赖

- **运行时要求**：`Node.js >= 18.0.0`、`npm >= 9.0.0`
- **生产依赖（`dependencies`）**：
  - `vue` (`^3.5.13`)：核心前端框架（Composition API + `<script setup lang="ts">`）
  - `echarts` (`^5.6.0`)：仪表盘、折线图、柱状图、环形图、堆叠条形图等数据可视化渲染
- **开发依赖（`devDependencies`）**：
  - `vite` (`^6.1.0`) & `@vitejs/plugin-vue` (`^5.2.1`)：本地开发服务器与生产打包
  - `typescript` (`^5.7.3`) & `vue-tsc` (`^2.2.0`)：类型检查
  - `less` (`^4.2.2`)：组件样式与设计 Token 预处理器
- 仓库已提交 `package-lock.json`，建议使用 `npm ci`（或 `npm install`）锁定一致的依赖版本。

## 2. Figma 设计稿来源与内置技能

- **Figma File Key**：`NUzjWCBJ39JCvYN4B0Xaij`
- **3 大画板（`BOARD_LIST`）**：
  - `common`（通用图表组件，12 个变体）：`node-id = 5324:34742`
  - `industrial`（工业图表组件，20 个变体）：`node-id = 5309:7449`
  - `civil`（民用图表组件，30 个变体）：`node-id = 5318:23026`
- **内置布局审计技能**：`.agents/skills/better-layout/`（包含 `SKILL.md`、`grouping-and-alignment.md`、`spacing-and-adaptivity.md`、`reporting.md`）。

## 3. 目录结构

- `src/components/foundation/`：通用基础组件（`ModuleHeader.vue`、`LoadForecastChart.vue`、`SevenDayTempChart.vue`、`StatListItem.vue`、`WeatherConditionIcon.vue`）
- `src/components/common/`：通用画板组件（12 个变体）
- `src/components/industrial/`：工业画板组件（20 个变体）
- `src/components/civil/`：民用画板组件（30 个变体）
- `src/registry/components.ts`：全部 62 个组件变体的注册表、Figma Node ID、默认宽高与自适应规则说明
- `src/styles/tokens/`：Figma 导出的 1K 设计 Token（`--surface-fill-*`、`--content-border-color`、`--spacing-*`、`--font-size-*` 等）
- `src/workbench/`：演示工作台（`SidebarNav.vue`、`Toolbar.vue`、`ResizableStage.vue`、`context.ts`）

## 4. 严格的 UI 与自适应红线（修改组件时务必遵守）

1. **禁止在 `@container` 媒体查询中缩放 `font-size`、`padding` 或 `gap`**：窄容器下仅调整布局结构（如换列、堆叠或隐藏次要列），保持字号与间距忠于设计稿。
2. **Grid 与表格防溢出**：使用 `minmax(0, 1fr)` 防止长文本撑破列宽；表格表头必须与表体共享同一个纵向滚动容器并采用 `position: sticky; top: 0`（配 `scroll-padding-block-start`），防止滚动条导致列错位。
3. **悬浮滚动条**：由 `ResizableStage.vue` + `src/styles/global.less` 统一接管悬浮覆盖式滚动条（不挤压内容区，贴近卡片右边缘 `right: 2px`）。
4. **ECharts 图表顶栏**：单位与图例必须使用 **HTML Flex 顶栏**（置于图表容器上方），确保图例换行时自动挤压下方 ECharts 画布高度，绝不重叠；X 轴启用 `boundaryGap: true` 与 `containLabel: true`，并由 `ResizeObserver` 实时重绘。
5. **画布模式与默认宽高**：
   - 默认且仅使用 **1K 模式**（无 4K 切换）。
   - 舞台**不限制最小/最大宽高**，支持自由拖拽拉伸，超出部分裁剪（`overflow: hidden`）。
   - 除 6 个小组件/指标卡（`clock-widget`、`weather-compact`、`weather-inline`、`weather-detailed`、`ind-metrics-bar`、`civil-stat-item`）保留原设计稿尺寸外，其余 56 个组件的默认演示宽度统一为 `520px`（高度保留各自设计稿高度）。
   - `PrecautionNoticeDefault.vue` 仅响应宽度缩放，高度固定为 `46px`。

## 5. 当前 UI 还原度走查进度

- **第一批（通用图表组件，12/12）**：已完成边距与填充色走查与修复。
- **第二批（工业图表组件，20/20）**：已完成边距与填充色走查与修复。
- **第三批（民用图表组件，30/30）**：待按 Figma 设计稿逐一走查边距（`padding`/`margin`/`gap`）与填充/边框色（`--surface-fill-*`、`border`）。

## 6. 提交前必跑验证

每次修改代码后，必须运行以下命令确认全部通过：

```bash
npm run typecheck
npm run build
```
