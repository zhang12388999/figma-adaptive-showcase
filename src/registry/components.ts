import type { Component } from 'vue'
import ClockWidget from '@/components/common/ClockWidget.vue'
import WeatherWidgetCompact from '@/components/common/WeatherWidgetCompact.vue'
import WeatherWidgetInline from '@/components/common/WeatherWidgetInline.vue'
import WeatherWidgetDetailed from '@/components/common/WeatherWidgetDetailed.vue'
import PrecautionNoticeDefault from '@/components/common/PrecautionNoticeDefault.vue'
import AlertInformationDefault from '@/components/common/AlertInformationDefault.vue'
import SevenDayForecastDefault from '@/components/common/SevenDayForecastDefault.vue'
import SevenDayForecastWide from '@/components/common/SevenDayForecastWide.vue'
import SevenDayForecastCompact from '@/components/common/SevenDayForecastCompact.vue'
import SevenDayForecastCard from '@/components/common/SevenDayForecastCard.vue'
import LiveForecastDefault from '@/components/common/LiveForecastDefault.vue'
import FutureForecastCompact from '@/components/common/FutureForecastCompact.vue'
import IndustrialMetricsBar from '@/components/industrial/IndustrialMetricsBar.vue'
import HeatSourceSupplyDefault from '@/components/industrial/HeatSourceSupplyDefault.vue'
import KeyUsersDefault from '@/components/industrial/KeyUsersDefault.vue'
import HeatSourceOverviewDefault from '@/components/industrial/HeatSourceOverviewDefault.vue'
import HeatSourceMonitorByType from '@/components/industrial/HeatSourceMonitorByType.vue'
import AreaTempCardDefault from '@/components/industrial/AreaTempCardDefault.vue'
import SupplySaleLossDefault from '@/components/industrial/SupplySaleLossDefault.vue'
import SupplySaleLossWide from '@/components/industrial/SupplySaleLossWide.vue'
import NetworkMonitorDefault from '@/components/industrial/NetworkMonitorDefault.vue'
import IndustryHeatDefault from '@/components/industrial/IndustryHeatDefault.vue'
import HeatingComparisonDefault from '@/components/industrial/HeatingComparisonDefault.vue'
import CumulativeHeatSaleDefault from '@/components/industrial/CumulativeHeatSaleDefault.vue'
import CumulativeHeatSaleCompact from '@/components/industrial/CumulativeHeatSaleCompact.vue'
import NetworkFlowDefault from '@/components/industrial/NetworkFlowDefault.vue'
import LoadForecastDefault from '@/components/industrial/LoadForecastDefault.vue'
import LoadForecastWide from '@/components/industrial/LoadForecastWide.vue'
import LoadForecastCompact from '@/components/industrial/LoadForecastCompact.vue'
import MonthlyHeatSaleAnalysisDefault from '@/components/industrial/MonthlyHeatSaleAnalysisDefault.vue'
import HeatSalePlanDefault from '@/components/industrial/HeatSalePlanDefault.vue'
import MeterStatsDefault from '@/components/industrial/MeterStatsDefault.vue'
import CivilStatItem from '@/components/civil/CivilStatItem.vue'
import NetworkAreaDefault from '@/components/civil/NetworkAreaDefault.vue'
import NetworkAreaWide from '@/components/civil/NetworkAreaWide.vue'
import CivilHeatOverviewDefault from '@/components/civil/CivilHeatOverviewDefault.vue'
import PowerPlantCard from '@/components/civil/PowerPlantCard.vue'
import CivilHeatOverviewWide from '@/components/civil/CivilHeatOverviewWide.vue'
import CivilHeatOverviewCompact from '@/components/civil/CivilHeatOverviewCompact.vue'
import MeterMonitorCompact from '@/components/civil/MeterMonitorCompact.vue'
import CivilHeatMonitorDefault from '@/components/civil/CivilHeatMonitorDefault.vue'
import CivilHeatMonitorCompact from '@/components/civil/CivilHeatMonitorCompact.vue'
import NetworkStatsDefaultMulti from '@/components/civil/NetworkStatsDefaultMulti.vue'
import NetworkStatsDefaultFew from '@/components/civil/NetworkStatsDefaultFew.vue'
import NetworkStatsWide from '@/components/civil/NetworkStatsWide.vue'
import NetworkStatsCompact from '@/components/civil/NetworkStatsCompact.vue'
import RegionTempDefaultMulti from '@/components/civil/RegionTempDefaultMulti.vue'
import RegionTempDefaultFew from '@/components/civil/RegionTempDefaultFew.vue'
import RegionTempWide from '@/components/civil/RegionTempWide.vue'
import RegionTempCompact from '@/components/civil/RegionTempCompact.vue'
import StationTempDefault from '@/components/civil/StationTempDefault.vue'
import RoomTempStatsDefault from '@/components/civil/RoomTempStatsDefault.vue'
import BillingStatsDefault from '@/components/civil/BillingStatsDefault.vue'
import RoomTempStatsWide from '@/components/civil/RoomTempStatsWide.vue'
import BillingRateTrendDefault from '@/components/civil/BillingRateTrendDefault.vue'
import KeyCheckpointsDefault from '@/components/civil/KeyCheckpointsDefault.vue'
import MakeupWaterMonitorDefault from '@/components/civil/MakeupWaterMonitorDefault.vue'
import NetworkHeatSupplyDefault from '@/components/civil/NetworkHeatSupplyDefault.vue'
import EnergyRankingDefault from '@/components/civil/EnergyRankingDefault.vue'
import PowerPlantMonitorDefault from '@/components/civil/PowerPlantMonitorDefault.vue'
import ServiceOrdersDefault from '@/components/civil/ServiceOrdersDefault.vue'
import ServiceOrdersWide from '@/components/civil/ServiceOrdersWide.vue'

export type BoardId = 'common' | 'industrial' | 'civil'

export interface ShowcaseItem {
  id: string
  board: BoardId
  section: string
  name: string
  figmaNodeId: string
  defaultWidth: number
  defaultHeight: number
  adaptiveRules: string[]
  component: Component
}

export interface BoardMeta {
  id: BoardId
  label: string
  figmaNodeId: string
  statusText?: string
}

export const BOARD_LIST: BoardMeta[] = [
  { id: 'common', label: '通用图表组件', figmaNodeId: '5324:34742' },
  { id: 'industrial', label: '工业图表组件', figmaNodeId: '5309:7449' },
  { id: 'civil', label: '民用图表组件', figmaNodeId: '5318:23026' }
]

export const SHOWCASE_ITEMS: ShowcaseItem[] = [
  {
    id: 'clock-widget',
    board: 'common',
    section: '图标与时钟组',
    name: 'ClockWidget',
    figmaNodeId: '5324:37083',
    defaultWidth: 146,
    defaultHeight: 68,
    adaptiveRules: [
      'Flex 纵向右对齐，数值启用 tabular-nums 防止时间跳动。',
      '保持原字号不变，默认文字完整展示不省略、不裁切。'
    ],
    component: ClockWidget
  },
  {
    id: 'weather-compact',
    board: 'common',
    section: '图标与时钟组',
    name: 'WeatherWidget/Compact',
    figmaNodeId: '5324:37082',
    defaultWidth: 68,
    defaultHeight: 60,
    adaptiveRules: [
      '图标 36×36 固定比例不压缩，保持原字号不变，温度文字居中完整展示不省略。'
    ],
    component: WeatherWidgetCompact
  },
  {
    id: 'weather-inline',
    board: 'common',
    section: '图标与时钟组',
    name: 'WeatherWidget/Inline',
    figmaNodeId: '5324:37081',
    defaultWidth: 139,
    defaultHeight: 68,
    adaptiveRules: [
      '文字区保持内容自适应宽度右对齐（保持原字号不变，完整展示不省略），右侧图标 flex-shrink:0 防挤压。',
      '容器宽度 ≤115px 时图标缩放至 28px。'
    ],
    component: WeatherWidgetInline
  },
  {
    id: 'weather-detailed',
    board: 'common',
    section: '图标与时钟组',
    name: 'WeatherWidget/Detailed',
    figmaNodeId: '5639:10458',
    defaultWidth: 139,
    defaultHeight: 68,
    adaptiveRules: [
      '左侧图标 flex-shrink:0 固定比例，右侧文案区保持内容自适应宽度左对齐（保持原字号不变，完整展示不省略）。',
      '容器宽度 ≤115px 时图标缩放至 28px。'
    ],
    component: WeatherWidgetDetailed
  },
  {
    id: 'precaution-notice',
    board: 'common',
    section: '注意事项通知',
    name: 'precautionNoticeDefault',
    figmaNodeId: '5328:8513',
    defaultWidth: 520,
    defaultHeight: 46,
    adaptiveRules: [
      '仅响应宽度自适应缩放，高度固定为设计稿 46px，拉升容器高度时内容高度与圆角保持不变（低于 46px 时按容器裁剪）。',
      '铃铛图标与「注意事项:」标签 flex-shrink:0 不折行，正文案 flex:1 + min-width:0 单行省略并附带悬停完整 Tooltip。',
      '容器宽度 ≤320px 时自动隐藏「注意事项:」前缀标签，优先保正文可读空间。'
    ],
    component: PrecautionNoticeDefault
  },
  {
    id: 'alert-information',
    board: 'common',
    section: '告警信息',
    name: 'alertInformationDefault',
    figmaNodeId: '5324:37303',
    defaultWidth: 520,
    defaultHeight: 378,
    adaptiveRules: [
      '表头 sticky 吸顶并与表体共享同一纵向滚动容器，彻底消除滚动条引发的列错位。',
      '「告警来源」与「告警内容」权重按 1fr : 1.5fr 分配并统一左对齐，数值与时间列保持 tabular-nums。',
      '采用分级渐进隐藏（保持原字号与间距不变）：≤600px 隐藏序号列，≤500px 隐藏异常数值列，≤420px 隐藏告警时间列。'
    ],
    component: AlertInformationDefault
  },
  {
    id: 'seven-day-default',
    board: 'common',
    section: '七日天气预报',
    name: 'sevenDayForecastDefault',
    figmaNodeId: '5324:37080',
    defaultWidth: 520,
    defaultHeight: 376,
    adaptiveRules: [
      '顶部 3 列指标卡使用 CSS Grid；容器宽度 ≤500px 时「今日预测气温」跨行顶部居中并保持垂直上下布局，下方指标转为 2×2；≤360px 时转为单列堆叠。',
      '底部 ECharts 温度折线启用 boundaryGap:true 与 containLabel:true，确保首尾日期不贴边、不截断，随 ResizeObserver 实时重绘。'
    ],
    component: SevenDayForecastDefault
  },
  {
    id: 'seven-day-wide',
    board: 'common',
    section: '七日天气预报',
    name: 'sevenDayForecastWide',
    figmaNodeId: '5324:36861',
    defaultWidth: 520,
    defaultHeight: 316,
    adaptiveRules: [
      '默认左侧 214px 指标列 + 右侧 ECharts 折线图弹性铺满。',
      '容器宽度 ≤520px 时自动切换为「指标上方 2 列网格 + 下方图表」，其中「今日预测气温」始终保持垂直上下布局。'
    ],
    component: SevenDayForecastWide
  },
  {
    id: 'seven-day-compact',
    board: 'common',
    section: '七日天气预报',
    name: 'sevenDayForecastCompact',
    figmaNodeId: '5324:37079',
    defaultWidth: 520,
    defaultHeight: 286,
    adaptiveRules: [
      'ModuleHeader 固定 46px 高度（保持原字号不变，标题溢出省略），图表区 flex:1 全尺寸自适应。',
      'ECharts 内置 ResizeObserver 随舞台宽高实时重绘。'
    ],
    component: SevenDayForecastCompact
  },
  {
    id: 'seven-day-card',
    board: 'common',
    section: '七日天气预报',
    name: 'liveForecastDefault (7日卡片)',
    figmaNodeId: '11216:5875',
    defaultWidth: 520,
    defaultHeight: 342,
    adaptiveRules: [
      'ModuleHeader 右侧下拉选择框 flex-shrink:0，容器 ≤470px 时宽度由 160px 收敛为 112px，防止挤压标题。',
      '7 天列使用 repeat(7, minmax(0, 1fr)) 等分网格，叠加的 ECharts 折线设为 boundaryGap:true，确保圆点始终严格对齐每列水平中心。',
      '容器 ≤470px 时自动隐藏底部风力与湿度次要行。'
    ],
    component: SevenDayForecastCard
  },
  {
    id: 'live-forecast',
    board: 'common',
    section: '实况与未来天气',
    name: 'liveForecastDefault (实况)',
    figmaNodeId: '7698:23612',
    defaultWidth: 520,
    defaultHeight: 322,
    adaptiveRules: [
      '顶部实况条左中右弹性分布，中间预警条单行省略带 Tooltip 兜底。',
      '容器 ≤480px 时自动隐藏右侧风向湿度与状态徽章，优先保留核心温度与小时预报曲线。',
      '7 个小时列与底部 ECharts 曲线共享等分中心对齐。'
    ],
    component: LiveForecastDefault
  },
  {
    id: 'future-forecast-compact',
    board: 'common',
    section: '实况与未来天气',
    name: '未来天气预报-精简',
    figmaNodeId: '11174:8945',
    defaultWidth: 520,
    defaultHeight: 427,
    adaptiveRules: [
      'ModuleHeader 右侧气象源下拉 + 实况条 + 预警条高度锁定，底部 ECharts 实况/虚线预测图 flex:1 弹性填充剩余高度。',
      '容器 ≤480px 时下拉框收敛至 112px，实况条自动折叠风向湿度与右侧状态徽章。'
    ],
    component: FutureForecastCompact
  },
  {
    id: 'ind-metrics-bar',
    board: 'industrial',
    section: '核心指标卡',
    name: 'StatListItem',
    figmaNodeId: '5309:9811',
    defaultWidth: 226,
    defaultHeight: 78,
    adaptiveRules: [
      '单个指标卡组件（默认 226×78），点击卡片可循环切换 4 种工业图标预设。',
      '左侧 52×52 图标框 flex-shrink:0 不压缩，右侧数值启用 tabular-nums，默认文字完整展示不省略。'
    ],
    component: IndustrialMetricsBar
  },
  {
    id: 'ind-heat-source-supply',
    board: 'industrial',
    section: '热源供热量',
    name: 'HeatSourceSupply/Default',
    figmaNodeId: '5309:10381',
    defaultWidth: 520,
    defaultHeight: 208,
    adaptiveRules: [
      'ModuleHeader 右侧带下拉选择框（≤470px 收敛至 112px 防止挤压标题）。',
      '3 个 ECharts 半圆弧仪表盘默认 3 列等分；≤470px 转 2 列，≤320px 转单列，ResizeObserver 实时重绘。'
    ],
    component: HeatSourceSupplyDefault
  },
  {
    id: 'ind-key-users',
    board: 'industrial',
    section: '重要用户',
    name: 'KeyUsers/Default',
    figmaNodeId: '5312:5316',
    defaultWidth: 520,
    defaultHeight: 286,
    adaptiveRules: [
      '表头 sticky 吸顶并与表体共享同一纵向滚动容器，文本列左对齐、数值列 tabular-nums。',
      '进度条随单元格宽度弹性伸缩；窄容器分级隐藏次要列（≤390px 隐藏温度，≤300px 隐藏压力）。'
    ],
    component: KeyUsersDefault
  },
  {
    id: 'ind-heat-overview-default',
    board: 'industrial',
    section: '热源概览',
    name: 'HeatSourceOverview/Default',
    figmaNodeId: '5312:5315',
    defaultWidth: 520,
    defaultHeight: 228,
    adaptiveRules: [
      '「电厂总表」与「电厂总表旁路」双列等分，内部每行指标自适应分配宽度。',
      '容器 ≤340px 时自动切换为单列堆叠。'
    ],
    component: HeatSourceOverviewDefault
  },
  {
    id: 'ind-heat-monitor-by-type',
    board: 'industrial',
    section: '热源概览',
    name: 'HeatSourceMonitor/ByType',
    figmaNodeId: '7521:20595',
    defaultWidth: 520,
    defaultHeight: 226,
    adaptiveRules: [
      'ModuleHeader 右侧显示「共计10个热源」统计标签不折行，主体双列图标标题 + 3 项指标等分铺满。',
      '容器 ≤340px 时自动切换为单列堆叠。'
    ],
    component: HeatSourceMonitorByType
  },
  {
    id: 'ind-area-temp-card',
    board: 'industrial',
    section: '热源概览',
    name: 'AreaTempCard/Default',
    figmaNodeId: '11182:5934',
    defaultWidth: 520,
    defaultHeight: 188,
    adaptiveRules: [
      '左侧三维区域示意图 + 底部可切换下拉框，右侧 3 行指标弹性分配剩余空间。',
      '容器 ≤340px 时自动转为上下堆叠布局。'
    ],
    component: AreaTempCardDefault
  },
  {
    id: 'ind-supply-sale-loss-default',
    board: 'industrial',
    section: '供售网损',
    name: 'SupplySaleLoss/Default',
    figmaNodeId: '5312:20428',
    defaultWidth: 520,
    defaultHeight: 265,
    adaptiveRules: [
      '单位 (t) 与图例采用 HTML Flex 顶部栏，图例换行时自动挤压下方 ECharts 柱状图高度，绝不重叠。',
      'X 轴启用 boundaryGap:true 与 containLabel:true，ResizeObserver 实时重绘。'
    ],
    component: SupplySaleLossDefault
  },
  {
    id: 'ind-supply-sale-loss-wide',
    board: 'industrial',
    section: '供售网损',
    name: 'SupplySaleLoss/Wide',
    figmaNodeId: '5313:20430',
    defaultWidth: 520,
    defaultHeight: 250,
    adaptiveRules: [
      '3 个日期卡片按 3 列等分，内部带边框图标与数值采用 tabular-nums 对齐。',
      '容器 ≤480px 时自动切换为单列堆叠。'
    ],
    component: SupplySaleLossWide
  },
  {
    id: 'ind-network-monitor',
    board: 'industrial',
    section: '热网监测',
    name: 'NetworkMonitor/Default',
    figmaNodeId: '5313:20446',
    defaultWidth: 520,
    defaultHeight: 265,
    adaptiveRules: [
      'HTML Flex 顶部栏展示 (t/h) 与 3 项实心横条图例，图例折行时自动挤压下方 ECharts 折线图高度。',
      'X 轴启用 boundaryGap:true 与 containLabel:true，ResizeObserver 实时重绘。'
    ],
    component: NetworkMonitorDefault
  },
  {
    id: 'ind-industry-heat',
    board: 'industrial',
    section: '行业用热',
    name: 'IndustryHeat/Default',
    figmaNodeId: '11182:5935',
    defaultWidth: 520,
    defaultHeight: 248,
    adaptiveRules: [
      'ModuleHeader 右侧带 3 态切换 Tab，左侧环形饼图与点阵底座自适应居中。',
      '右侧 4 行行业占比条使用 flex:1 弹性填充；容器 ≤360px 时切换为上下布局。'
    ],
    component: IndustryHeatDefault
  },
  {
    id: 'ind-heating-comparison',
    board: 'industrial',
    section: '供热对比',
    name: 'HeatingComparison/Default',
    figmaNodeId: '5316:20507',
    defaultWidth: 520,
    defaultHeight: 265,
    adaptiveRules: [
      '顶部 HTML Flex 图例栏支持换行挤压下方横向堆叠条形图，绝不重叠。',
      'ECharts containLabel:true 自动适配左侧分类文本宽度与右侧 80(MW) 标签。'
    ],
    component: HeatingComparisonDefault
  },
  {
    id: 'ind-cumulative-heat-sale-default',
    board: 'industrial',
    section: '累计售热量',
    name: 'CumulativeHeatSale/Default',
    figmaNodeId: '7094:17897',
    defaultWidth: 520,
    defaultHeight: 281,
    adaptiveRules: [
      '顶部 HTML Flex 图例栏支持换行挤压下方横向堆叠条形图。',
      'ECharts containLabel:true 保证长站点名称「格林美热源」不被裁切。'
    ],
    component: CumulativeHeatSaleDefault
  },
  {
    id: 'ind-cumulative-heat-sale-compact',
    board: 'industrial',
    section: '累计售热量',
    name: 'CumulativeHeatSale/Compact',
    figmaNodeId: '7094:17974',
    defaultWidth: 520,
    defaultHeight: 265,
    adaptiveRules: [
      'HTML Flex 顶部栏展示 (t) 与实心方块图例，换行时自动挤压下方分组柱状图。',
      '带背景槽的渐变柱状图随容器宽高实时重绘。'
    ],
    component: CumulativeHeatSaleCompact
  },
  {
    id: 'ind-network-flow',
    board: 'industrial',
    section: '热网流量',
    name: 'NetworkFlow/Default',
    figmaNodeId: '5317:20572',
    defaultWidth: 520,
    defaultHeight: 216,
    adaptiveRules: [
      'NO.1~NO.3 等级徽章与右侧数值 flex-shrink:0 固定，中间管线名称单行省略带 Tooltip。',
      '底部带水滴游标的进度条随容器宽度 100% 弹性伸缩。'
    ],
    component: NetworkFlowDefault
  },
  {
    id: 'ind-load-forecast-default',
    board: 'industrial',
    section: '负荷预测',
    name: 'LoadForecast/Default',
    figmaNodeId: '7997:39183',
    defaultWidth: 520,
    defaultHeight: 309,
    adaptiveRules: [
      '顶部 2 列实测/预测指标卡均分宽度；容器 ≤400px 时转为单列堆叠。',
      '下方 ECharts 折线图启用 HTML Flex 顶部栏，图例换行自动挤压画布。'
    ],
    component: LoadForecastDefault
  },
  {
    id: 'ind-load-forecast-wide',
    board: 'industrial',
    section: '负荷预测',
    name: 'LoadForecast/Wide',
    figmaNodeId: '5324:34324',
    defaultWidth: 520,
    defaultHeight: 265,
    adaptiveRules: [
      '左侧 140px 垂直上下指标卡 + 右侧 ECharts 折线图弹性铺满。',
      '容器 ≤460px 时左侧指标转为顶部横排并保持卡片内部垂直上下结构。'
    ],
    component: LoadForecastWide
  },
  {
    id: 'ind-load-forecast-compact',
    board: 'industrial',
    section: '负荷预测',
    name: 'LoadForecast/Compact',
    figmaNodeId: '11182:5936',
    defaultWidth: 520,
    defaultHeight: 265,
    adaptiveRules: [
      '纯图表紧凑态，HTML Flex 顶部栏与 ECharts 折线图自适应铺满容器。'
    ],
    component: LoadForecastCompact
  },
  {
    id: 'ind-monthly-heat-sale',
    board: 'industrial',
    section: '月度售热分析',
    name: 'MonthlyHeatSaleAnalysis/Default',
    figmaNodeId: '5328:8359',
    defaultWidth: 520,
    defaultHeight: 265,
    adaptiveRules: [
      'HTML Flex 顶部栏展示 (万t) 与「本年/去年」图例，换行挤压下方 12 个月分组柱状图。',
      'X 轴 boundaryGap:true + containLabel:true，ResizeObserver 实时重绘。'
    ],
    component: MonthlyHeatSaleAnalysisDefault
  },
  {
    id: 'ind-heat-sale-plan',
    board: 'industrial',
    section: '售热计划',
    name: 'HeatSalePlan/Default',
    figmaNodeId: '11182:5937',
    defaultWidth: 520,
    defaultHeight: 345,
    adaptiveRules: [
      '月度计划与年度计划 2 列等分；容器 ≤400px 时转为单列堆叠。',
      '垂直柱形图 + 右侧垂直上下结构指标卡随容器高度自适应拉伸。'
    ],
    component: HeatSalePlanDefault
  },
  {
    id: 'ind-meter-stats',
    board: 'industrial',
    section: '表计统计',
    name: 'MeterStats/Default',
    figmaNodeId: '5569:30222',
    defaultWidth: 520,
    defaultHeight: 360,
    adaptiveRules: [
      '流量表与温压表两行上下等分，左侧 ECharts 环形进度 + SVG 发光底座居中。',
      '右侧统计卡 2 列等分；容器 ≤360px 时右侧统计卡自动转为单列。'
    ],
    component: MeterStatsDefault
  },
  {
    id: 'civil-stat-item',
    board: 'civil',
    section: '核心指标卡',
    name: 'StatListItem',
    figmaNodeId: '5319:7646',
    defaultWidth: 226,
    defaultHeight: 78,
    adaptiveRules: [
      '单个民用指标卡组件（默认 226×78），点击卡片可循环切换 5 种民用图标预设。',
      '左侧 52×52 图标框 flex-shrink:0 不压缩，数值启用 tabular-nums，默认文字完整展示不省略。'
    ],
    component: CivilStatItem
  },
  {
    id: 'civil-network-area-default',
    board: 'civil',
    section: '热网面积',
    name: 'NetworkArea/Default',
    figmaNodeId: '5320:7217',
    defaultWidth: 520,
    defaultHeight: 248,
    adaptiveRules: [
      '左侧 ECharts 环形图 + 点阵底座居中，右侧 4 行管网面积条弹性填充。',
      '容器 ≤390px 时自动转为上下堆叠，.card-body 支持纵向滚动防裁剪。'
    ],
    component: NetworkAreaDefault
  },
  {
    id: 'civil-network-area-wide',
    board: 'civil',
    section: '热网面积',
    name: 'NetworkArea/Wide',
    figmaNodeId: '5320:9115',
    defaultWidth: 520,
    defaultHeight: 255,
    adaptiveRules: [
      '左侧环形总面积 + 右侧 4 个管网卡片等分；≤680px 卡片转为 2×2，≤500px 环形图与卡片区转为上下堆叠。'
    ],
    component: NetworkAreaWide
  },
  {
    id: 'civil-heat-overview-default',
    board: 'civil',
    section: '热源概览',
    name: 'HeatSourceOverview/Default',
    figmaNodeId: '5321:10189',
    defaultWidth: 520,
    defaultHeight: 228,
    adaptiveRules: [
      '表头 sticky 吸顶并与表体共享同一纵向滚动容器，附带 scroll-padding-block-start 补偿。',
      '≤440px 分级隐藏序号/流量/热量列，≤340px 再隐藏供压/回压列。'
    ],
    component: CivilHeatOverviewDefault
  },
  {
    id: 'civil-power-plant-card',
    board: 'civil',
    section: '热源概览',
    name: 'PowerPlantCard',
    figmaNodeId: '7996:32980',
    defaultWidth: 520,
    defaultHeight: 196,
    adaptiveRules: [
      '左侧区域示意图+下拉选择器，右侧 2 列×3 行指标卡等分。',
      '≤440px 转为上下堆叠，≤340px 指标卡转为单列，.card-body 支持纵向滚动。'
    ],
    component: PowerPlantCard
  },
  {
    id: 'civil-heat-overview-wide',
    board: 'civil',
    section: '热源概览',
    name: 'HeatSourceOverview/Wide',
    figmaNodeId: '5322:10554',
    defaultWidth: 520,
    defaultHeight: 260,
    adaptiveRules: [
      '6 列带炫光底座图标的指标卡等分铺满；≤720px 转 3×2，≤470px 转 2×3 并收敛头部下拉框。'
    ],
    component: CivilHeatOverviewWide
  },
  {
    id: 'civil-heat-overview-compact',
    board: 'civil',
    section: '热源概览',
    name: 'HeatSourceOverview/Compact',
    figmaNodeId: '5322:10606',
    defaultWidth: 520,
    defaultHeight: 146,
    adaptiveRules: [
      '3 列×2 行紧凑指标卡等分；≤480px 转 2 列并收敛头部下拉，≤320px 转单列堆叠。'
    ],
    component: CivilHeatOverviewCompact
  },
  {
    id: 'civil-meter-monitor-compact',
    board: 'civil',
    section: '表计监测',
    name: 'MeterMonitor/Compact',
    figmaNodeId: '11182:5938',
    defaultWidth: 520,
    defaultHeight: 150,
    adaptiveRules: [
      '3 列×2 行表计监测指标等分；≤480px 转 2 列并收敛头部下拉，≤320px 转单列堆叠。'
    ],
    component: MeterMonitorCompact
  },
  {
    id: 'civil-heat-monitor-default',
    board: 'civil',
    section: '热源监测',
    name: 'HeatSourceMonitor/Default',
    figmaNodeId: '5323:13625',
    defaultWidth: 520,
    defaultHeight: 316,
    adaptiveRules: [
      '左侧 6 项指标列 + 右侧可切换 Tab（温度/压力/流量/热量）与 HTML Flex 图例双面积图。',
      '≤470px 左侧指标转为顶部 2 列网格，图例换行时自动挤压图表区不重叠。'
    ],
    component: CivilHeatMonitorDefault
  },
  {
    id: 'civil-heat-monitor-compact',
    board: 'civil',
    section: '热源监测',
    name: 'HeatSourceMonitor/Compact',
    figmaNodeId: '5323:14189',
    defaultWidth: 520,
    defaultHeight: 299,
    adaptiveRules: [
      '顶部可切换复选框 Tab + HTML Flex 顶部栏，图例换行挤压下方 ECharts 面积图高度。'
    ],
    component: CivilHeatMonitorCompact
  },
  {
    id: 'civil-network-stats-default-multi',
    board: 'civil',
    section: '管网统计',
    name: 'NetworkStats/DefaultMulti',
    figmaNodeId: '5323:14524',
    defaultWidth: 520,
    defaultHeight: 228,
    adaptiveRules: [
      '表头 sticky 吸顶并与表体共享同一纵向滚动容器（scroll-padding-block-start: 50px）。',
      '列宽采用 minmax(..., ...fr) 弹性分配，窄容器分级隐藏序号/热单耗/平均流量列。'
    ],
    component: NetworkStatsDefaultMulti
  },
  {
    id: 'civil-network-stats-default-few',
    board: 'civil',
    section: '管网统计',
    name: 'NetworkStats/DefaultFew',
    figmaNodeId: '5324:14631',
    defaultWidth: 520,
    defaultHeight: 251,
    adaptiveRules: [
      '左侧管网区域示意图 + 区域下拉选择器，右侧 4 行指标条弹性铺满并启用 tabular-nums。',
      '容器 ≤390px 时自动转为上下堆叠，.card-body 支持纵向滚动。'
    ],
    component: NetworkStatsDefaultFew
  },
  {
    id: 'civil-network-stats-wide',
    board: 'civil',
    section: '管网统计',
    name: 'NetworkStats/Wide',
    figmaNodeId: '5324:14794',
    defaultWidth: 520,
    defaultHeight: 278,
    adaptiveRules: [
      '4 列炫光六边形底座指标卡均分铺满；≤680px 转 2×2，≤360px 转单列堆叠。',
      '容器 ≤470px 时头部下拉框收敛至 112px，≤360px 隐藏「共计10个热源」防挤压。'
    ],
    component: NetworkStatsWide
  },
  {
    id: 'civil-network-stats-compact',
    board: 'civil',
    section: '管网统计',
    name: 'NetworkStats/Compact',
    figmaNodeId: '5324:14906',
    defaultWidth: 520,
    defaultHeight: 152,
    adaptiveRules: [
      '2 列×2 行紧凑指标卡均分铺满；≤470px 收敛头部下拉，≤380px 转单列堆叠。'
    ],
    component: NetworkStatsCompact
  },
  {
    id: 'civil-region-temp-default-multi',
    board: 'civil',
    section: '区域室温',
    name: 'RegionTemp/DefaultMulti',
    figmaNodeId: '5324:14907',
    defaultWidth: 520,
    defaultHeight: 228,
    adaptiveRules: [
      '表头 sticky 吸顶并与表体共享纵向滚动容器，名称列单行省略带 Tooltip。',
      '列宽采用 minmax(..., ...fr) 弹性分配，≤440px/≤340px 分级隐藏次要列。'
    ],
    component: RegionTempDefaultMulti
  },
  {
    id: 'civil-region-temp-default-few',
    board: 'civil',
    section: '区域室温',
    name: 'RegionTemp/DefaultFew',
    figmaNodeId: '5324:15447',
    defaultWidth: 520,
    defaultHeight: 251,
    adaptiveRules: [
      '左侧建筑蓝图 + 区域下拉选择器，右侧 4 行室温指标条弹性填充。',
      '容器 ≤390px 时自动转为上下堆叠，.card-body 支持纵向滚动。'
    ],
    component: RegionTempDefaultFew
  },
  {
    id: 'civil-region-temp-wide',
    board: 'civil',
    section: '区域室温',
    name: 'RegionTemp/Wide',
    figmaNodeId: '5324:15639',
    defaultWidth: 520,
    defaultHeight: 256,
    adaptiveRules: [
      '4 列环形双圈底座指标卡均分铺满；≤680px 转 2×2，≤360px 转单列堆叠。',
      '容器 ≤470px 时头部下拉框收敛至 112px，≤360px 隐藏「共计30个区域」。'
    ],
    component: RegionTempWide
  },
  {
    id: 'civil-region-temp-compact',
    board: 'civil',
    section: '区域室温',
    name: 'RegionTemp/Compact',
    figmaNodeId: '5324:16380',
    defaultWidth: 520,
    defaultHeight: 152,
    adaptiveRules: [
      '2 列×2 行区域室温紧凑卡均分；≤470px 收敛头部下拉，≤380px 转单列堆叠。'
    ],
    component: RegionTempCompact
  },
  {
    id: 'civil-station-temp-default',
    board: 'civil',
    section: '换热站室温',
    name: 'StationTemp/Default',
    figmaNodeId: '5324:17153',
    defaultWidth: 520,
    defaultHeight: 486,
    adaptiveRules: [
      '上下双分组均包含汇总条与 6 列表格，.card-body 统一纵向滚动防裁切。',
      '列宽采用 minmax(..., ...fr) 弹性分配，≤440px/≤340px 分级隐藏次要列。'
    ],
    component: StationTempDefault
  },
  {
    id: 'civil-room-temp-stats-default',
    board: 'civil',
    section: '换热站室温',
    name: 'RoomTempStats/Default',
    figmaNodeId: '7997:37865',
    defaultWidth: 520,
    defaultHeight: 344,
    adaptiveRules: [
      '顶部 2 张极值卡均分宽度，长小区名自动单行省略带 Tooltip；≤420px 转单列。',
      '底部左侧 ECharts 环形图 + 点阵底座随 ResizeObserver 实时重绘；≤440px 图表与区间列表转为上下堆叠。'
    ],
    component: RoomTempStatsDefault
  },
  {
    id: 'civil-billing-stats-default',
    board: 'civil',
    section: '收费统计',
    name: 'BillingStats/Default',
    figmaNodeId: '11182:5939',
    defaultWidth: 520,
    defaultHeight: 270,
    adaptiveRules: [
      '顶部 2 列指标卡均分铺满（≤360px 转单列），下方排名进度条随容器宽度自适应拉伸。'
    ],
    component: BillingStatsDefault
  },
  {
    id: 'civil-room-temp-stats-wide',
    board: 'civil',
    section: '收费统计',
    name: 'RoomTempStats/Wide',
    figmaNodeId: '8004:51911',
    defaultWidth: 520,
    defaultHeight: 348,
    adaptiveRules: [
      '顶部 2 张极值卡均分宽度，≤420px 转单列堆叠。',
      '左侧 ECharts 环形图随 ResizeObserver 实时重绘，右侧 5 行状态分布条弹性铺满；≤440px 转为上下堆叠。'
    ],
    component: RoomTempStatsWide
  },
  {
    id: 'civil-billing-rate-trend',
    board: 'civil',
    section: '收费统计',
    name: 'BillingRateTrend/Default',
    figmaNodeId: '11182:5940',
    defaultWidth: 520,
    defaultHeight: 265,
    adaptiveRules: [
      'HTML Flex 顶部栏展示 (%) 与图例，换行时自动挤压下方 ECharts 面积图高度，绝不重叠。',
      'X 轴 boundaryGap:true + containLabel:true，ResizeObserver 实时重绘。'
    ],
    component: BillingRateTrendDefault
  },
  {
    id: 'civil-key-checkpoints',
    board: 'civil',
    section: '重点测温点',
    name: 'KeyCheckpoints/Default',
    figmaNodeId: '5324:32910',
    defaultWidth: 520,
    defaultHeight: 319,
    adaptiveRules: [
      'HTML Flex 顶部栏展示 (t) 与双色图例，换行时自动挤压下方 ECharts 分组柱状图。',
      '长企业名称支持多行换行居中展示，containLabel:true 防止边缘裁切。'
    ],
    component: KeyCheckpointsDefault
  },
  {
    id: 'civil-makeup-water-monitor',
    board: 'civil',
    section: '补水监测',
    name: 'MakeupWaterMonitor/Default',
    figmaNodeId: '5324:33067',
    defaultWidth: 520,
    defaultHeight: 200,
    adaptiveRules: [
      'NO.1~NO.4 徽章与右侧数值 flex-shrink:0 固定，中间补水点名称单行省略带 Tooltip。',
      '带水滴游标的渐变进度条随容器宽度 100% 弹性伸缩。'
    ],
    component: MakeupWaterMonitorDefault
  },
  {
    id: 'civil-network-heat-supply',
    board: 'civil',
    section: '热网供热量',
    name: 'NetworkHeatSupply/Default',
    figmaNodeId: '5324:33462',
    defaultWidth: 520,
    defaultHeight: 265,
    adaptiveRules: [
      'HTML Flex 顶部栏展示 (MW) 与图例，换行时自动挤压下方 ECharts 面积图高度。',
      'X 轴 boundaryGap:true + containLabel:true，ResizeObserver 实时重绘。'
    ],
    component: NetworkHeatSupplyDefault
  },
  {
    id: 'civil-energy-ranking',
    board: 'civil',
    section: '能耗排名',
    name: 'EnergyRanking/Default',
    figmaNodeId: '6260:17011',
    defaultWidth: 520,
    defaultHeight: 240,
    adaptiveRules: [
      '顶部「热耗 / 水耗 / 电耗」3 态 Tab 可交互切换；≤320px 自动隐藏左侧计数防止挤压。',
      '带水滴游标的排名进度条随容器宽度弹性伸缩。'
    ],
    component: EnergyRankingDefault
  },
  {
    id: 'civil-power-plant-monitor',
    board: 'civil',
    section: '热源监测',
    name: 'PowerPlantMonitor/Default',
    figmaNodeId: '11182:5941',
    defaultWidth: 520,
    defaultHeight: 278,
    adaptiveRules: [
      '顶部 2 列指标卡均分铺满；≤380px 转单列堆叠。',
      '下方 4 列表格采用 sticky 表头与弹性列宽，≤340px 自动隐藏机组真空列。'
    ],
    component: PowerPlantMonitorDefault
  },
  {
    id: 'civil-service-orders-default',
    board: 'civil',
    section: '客服工单',
    name: 'ServiceOrders/Default',
    figmaNodeId: '11182:5942',
    defaultWidth: 520,
    defaultHeight: 323,
    adaptiveRules: [
      '顶部 2 张工单卡均分宽度；≤360px 转单列。',
      '底部左侧 ECharts 环形图 + 右侧 2 列分类条；≤500px 转为上下堆叠，≤360px 分类转为单列。'
    ],
    component: ServiceOrdersDefault
  },
  {
    id: 'civil-service-orders-wide',
    board: 'civil',
    section: '客服工单',
    name: 'ServiceOrders/Wide',
    figmaNodeId: '11182:5943',
    defaultWidth: 520,
    defaultHeight: 252,
    adaptiveRules: [
      '左侧 220px 工单卡 + 中间环形图 + 右侧 2 列分类条横向排列。',
      '≤640px 左侧工单卡转为顶部横排，≤460px 环形图与分类条再转为上下堆叠。'
    ],
    component: ServiceOrdersWide
  }
]

