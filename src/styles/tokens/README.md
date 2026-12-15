# 大屏设计规范 Design Tokens（Less）

由 Figma 文件 `【长期】定制大屏设计规范`（`fileKey: e1VMiPMdxR9Kz0iSRlkZOa`）全部 6 个本地变量集合导出，共 **336** 个变量，保留原始别名链路与相对透明度计算。

## 文件结构与数量统计

| 文件 | 对应 Figma 集合 | 默认模式 | 变量数 | 说明 |
| --- | --- | --- | ---: | --- |
| `index.less` | 全部集合汇总入口 | `yiwang` + `4k` | 336 | 按依赖顺序 `@import` 全部分层文件 |
| `primitive.less` | `Primitive` | `Value` | 96 | 基础调色板与尺寸阶梯，前缀 `@primitive-*` |
| `seed.less` | `Seed` | `yiwang` | 13 | 主题种子入口（默认引入 `themes/theme-yiwang.less`），前缀 `@seed-*` |
| `themes/theme-yiwang.less` | `Seed` | `yiwang` | 13 | 冀望/默认主题种子 |
| `themes/theme-gongye.less` | `Seed` | `gongye` | 13 | 工业主题种子 |
| `themes/theme-kongzhi.less` | `Seed` | `kongzhi` | 13 | 控制主题种子 |
| `semantic-common.less` | `Semantic Common` | `4k` | 46 | 语义通用变量入口（默认引入 `modes/scale-4k.less`） |
| `modes/scale-4k.less` | `Semantic Common` | `4k` | 46 | 4K 分辨率尺度（字号、间距、圆角、线宽） |
| `modes/scale-1k.less` | `Semantic Common` | `1k` | 46 | 1K 分辨率尺度 |
| `semantic-color.less` | `Semantic Color Scheme` | `Value` | 105 | 语义颜色（含 `fade(@..., N%)` 相对透明度） |
| `component-common.less` | `Component Common` | `Value` | 38 | 组件级通用尺寸与描边变量 |
| `component-color.less` | `Component Color Scheme` | `Value` | 38 | 组件级颜色（含 `fade(@..., N%)` 相对透明度） |
| `css-vars.less` | 运行时 CSS 变量层 | `yiwang` + `4k` | 336 | `:root` 输出全部 CSS 变量，并支持动态切换 |

## 命名规则

- 路径 `/` 转为 `-`，小驼峰转为 kebab-case，全小写：
  - `Primitive`：`blue/500` -> `@primitive-blue-500`、`size/0-5` -> `@primitive-size-0-5`
  - `Seed`：`brand/primary` -> `@seed-brand-primary`、`fontSize` -> `@seed-font-size`
  - `Semantic Common` / `Semantic Color Scheme` / `Component Common` / `Component Color Scheme`：无额外前缀，如 `@font-size-md`、`@text-primary-color`、`@button-border-width`、`@card-primary-background`
- `Primitive` 与 `Seed` 带有前缀，避免 `Seed/font/family/base` 与 `Semantic Common/font/family/base` 命名冲突。

## 使用方式

### 1. 编译期 Less 变量（静态构建）

默认使用 `yiwang` 主题与 `4k` 尺度：

```less
@import "./design-tokens-less/index.less";

.panel-card {
  padding: @card-padding-y @card-padding-x;
  background: @card-primary-background;
  border: @card-border-width solid @border-primary-color;
  border-radius: @radius-md;
  color: @text-primary-color;
  font-family: @font-family-base;
  font-size: @font-size-base;
}
```

利用 Less **后定义覆盖先定义（lazy evaluation）** 特性，在入口之后按需覆写主题或 `1k` 尺度（所有下游语义变量和组件变量会自动联动重算）：

```less
@import "./design-tokens-less/index.less";
@import "./design-tokens-less/themes/theme-gongye.less";
@import "./design-tokens-less/modes/scale-1k.less";
```

### 2. 运行时 CSS 自定义属性（动态换肤 / 动态 4K-1K 切换）

在全局样式中引入 `css-vars.less`（或将其预编译为 CSS）：

```less
@import "./design-tokens-less/css-vars.less";
```

业务组件中使用 `var(--token-name)`：

```less
.panel-card {
  padding: var(--card-padding-y) var(--card-padding-x);
  background: var(--card-primary-background);
  border: var(--card-border-width) solid var(--border-primary-color);
  color: var(--text-primary-color);
}
```

运行时切换主题或分辨率（在 `<html>` 或容器节点设置属性即可，`gongye` 覆写 70 项、`kongzhi` 覆写 82 项、`1k` 覆写 72 项）：

```js
document.documentElement.setAttribute('data-theme', 'gongye'); // 'gongye' | 'kongzhi'，移除恢复 'yiwang'
document.documentElement.setAttribute('data-scale', '1k');     // '1k'，移除恢复 '4k'
```
