# Figma 大屏 UI 自适应组件库演示平台

基于 **Vue 3 + TypeScript + Vite + ECharts** 还原的 Figma 大屏组件库自适应演示平台，覆盖 **通用（12）/ 工业（20）/ 民用（30）** 3 大画板共 **62 个组件变体**，支持自由拖拽舞台宽高、实时验证响应式与容器查询（`@container`）效果。

## 运行环境要求

- **Node.js**：`>= 18.0.0`
- **npm**：`>= 9.0.0`
- **Git**：用于分支管理与协作提交

## 具体依赖清单

仓库根目录已提交 `package.json` 与 `package-lock.json`（确保团队安装版本完全一致）：

### 生产依赖（`dependencies`）

| 包名 | 版本范围 | 用途说明 |
| :--- | :--- | :--- |
| `vue` | `^3.5.13` | 核心前端框架（Composition API + `<script setup lang="ts">`） |
| `echarts` | `^5.6.0` | 仪表盘、折线图、柱状图、环形图、堆叠条形图等图表渲染 |

### 开发依赖（`devDependencies`）

| 包名 | 版本范围 | 用途说明 |
| :--- | :--- | :--- |
| `vite` | `^6.1.0` | 本地开发服务器与生产构建打包 |
| `@vitejs/plugin-vue` | `^5.2.1` | Vite 的 Vue 3 单文件组件编译插件 |
| `typescript` | `^5.7.3` | TypeScript 语言与类型系统 |
| `vue-tsc` | `^2.2.0` | Vue SFC 模板与脚本类型校验 |
| `less` | `^4.2.2` | Less 样式与设计 Token 预处理器 |

## AI 协作与设计稿依赖

同事拉取仓库后，可直接使用 AI 编程助手（Antigravity / Cursor / Claude Code / Codex 等）继续编辑：

- **AI 协作规范**：根目录已内置 [AGENTS.md](./AGENTS.md)，记录了项目架构、已完成的还原度走查进度、自适应红线（`@container` 禁改字号/间距、`minmax(0, 1fr)`、HTML Flex 图例等）及验证命令。
- **内置布局检查技能**：`.agents/skills/better-layout/` 已随仓库提交，可直接用于自适应布局审计。
- **Figma 设计稿引用（可选，需登录 Figma MCP）**：
  - `fileKey`：`NUzjWCBJ39JCvYN4B0Xaij`
  - 通用画板：`5324:34742` ｜ 工业画板：`5309:7449` ｜ 民用画板：`5318:23026`

## 快速开始

```bash
# 1. 按锁文件安装完全一致的依赖（推荐）
npm ci

# 2. 启动本地开发预览（默认端口 5173）
npm run dev

# 3. 类型检查（修改代码后必跑）
npm run typecheck

# 4. 生产构建验证（修改代码后必跑）
npm run build
```

## 同事分支协作流程

1. 克隆仓库并安装依赖：
   ```bash
   git clone https://github.com/zhang12388999/figma-adaptive-showcase.git
   cd figma-adaptive-showcase
   npm ci
   ```
2. 基于 `main` 创建个人开发分支（请勿直接在 `main` 上修改）：
   ```bash
   git checkout main
   git pull origin main
   git checkout -b feat/your-feature-name
   ```
3. 提交并推送分支到远端：
   ```bash
   git add .
   git commit -m "feat: 描述你的修改内容"
   git push -u origin feat/your-feature-name
   ```
4. 在 GitHub 仓库页面发起 **Pull Request（PR）** 合并至 `main`。
