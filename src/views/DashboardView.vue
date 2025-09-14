<template>
  <div class="dashboard-container">
    <div class="kpi-cards">
      <div class="kpi-card kpi-card-gray">
        <span class="kpi-value">66</span>
        <span class="kpi-label">总分析项目数</span>
      </div>
      <div class="kpi-card kpi-card-red">
        <span class="kpi-value">20</span>
        <span class="kpi-label">灾难级风险</span>
      </div>
      <div class="kpi-card kpi-card-yellow">
        <span class="kpi-value">26</span>
        <span class="kpi-label">危险级风险</span>
      </div>
    </div>

    <div class="main-content-flex">
      <div class="chart-container">
        <h3 class="section-title">风险分布旭日图</h3>
        <svg viewBox="0 0 100 100" class="sunburst-svg">
          <path d="M 50 0 A 50 50 0 0 1 93.3 25 L 76.65 30 A 30 30 0 0 0 50 20 Z" fill="#6f42c1"/>
          <path d="M 93.3 25 A 50 50 0 0 1 93.3 75 L 76.65 70 A 30 30 0 0 0 76.65 30 Z" fill="#dc3545"/>
          <path d="M 93.3 75 A 50 50 0 0 1 50 100 L 50 80 A 30 30 0 0 0 76.65 70 Z" fill="#fd7e14"/>
          <path d="M 50 100 A 50 50 0 0 1 6.7 75 L 23.35 70 A 30 30 0 0 0 50 80 Z" fill="#ffc107"/>
          <path d="M 6.7 75 A 50 50 0 0 1 6.7 25 L 23.35 30 A 30 30 0 0 0 23.35 70 Z" fill="#20c997"/>
          <path d="M 6.7 25 A 50 50 0 0 1 50 0 L 50 20 A 30 30 0 0 0 23.35 30 Z" fill="#17a2b8"/>
          <circle cx="50" cy="50" r="20" fill="#fff" />
        </svg>
      </div>
      <div class="legend-container">
        <h3 class="section-title">图例统计</h3>
        <div class="legend-section">
          <p class="legend-title">功能分类 (风险数)</p>
          <ul class="legend-list">
            <li><span class="dot" style="background-color: #6f42c1;"></span>传感器: 9</li>
            <li><span class="dot" style="background-color: #dc3545;"></span>执行机构: 9</li>
            <li><span class="dot" style="background-color: #fd7e14;"></span>飞行系统: 8</li>
            <li><span class="dot" style="background-color: #ffc107;"></span>电源系统: 7</li>
            <li><span class="dot" style="background-color: #20c997;"></span>数据传输: 6</li>
            <li><span class="dot" style="background-color: #17a2b8;"></span>导航: 6</li>
            <li><span class="dot" style="background-color: #6610f2;"></span>任务载荷: 5</li>
            <li><span class="dot" style="background-color: #007bff;"></span>软件系统: 5</li>
            <li><span class="dot" style="background-color: #6c757d;"></span>其他: 10</li>
          </ul>
        </div>
        <div class="legend-section">
          <p class="legend-title">危害性等级 (总计)</p>
          <ul class="legend-list">
            <li><span class="dot" style="background-color: #fff3cd;"></span>危险的 (Hazardous): 26</li>
            <li><span class="dot" style="background-color: #f8d7da;"></span>灾难的 (Catastrophic): 20</li>
            <li><span class="dot" style="background-color: #e9ecef;"></span>严重的 (Major): 13</li>
          </ul>
        </div>
        <div class="analysis-box">
          <h4>智能分析与建议</h4>
          <p>当前共识别出46项高风险条目 (灾害级或危险级)。风险主要集中在 “**执行机构**” 系统中...</p>
        </div>
      </div>
    </div>

    <el-divider style="margin: 30px 0;" />

    <div class="matrix-section">
      <h3 class="section-title">功能/危害 交叉分析矩阵</h3>
      <el-table :data="crossData" border size="small" stripe>
        <el-table-column prop="function" label="一级功能" width="180" fixed />
        <el-table-column prop="catastrophic" label="灾难的" align="center" />
        <el-table-column prop="hazardous" label="危险的" align="center" />
        <el-table-column prop="major" label="严重的" align="center" />
        <el-table-column prop="minor" label="轻微的" align="center" />
      </el-table>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const crossData = ref([
  { function: '导航系统', catastrophic: 2, hazardous: 3, major: 5, minor: 10 },
  { function: '电源系统', catastrophic: 4, hazardous: 4, major: 2, minor: 1 },
  { function: '通信系统', catastrophic: 1, hazardous: 2, major: 6, minor: 8 },
  { function: '执行机构', catastrophic: 6, hazardous: 2, major: 5, minor: 2 },
  { function: '传感器', catastrophic: 3, hazardous: 8, major: 1, minor: 4 },
  { function: '软件系统', catastrophic: 4, hazardous: 7, major: 0, minor: 1 },
]);
</script>

<style scoped>
/* 样式与之前版本相同，但现在整合了所有功能 */
.dashboard-container { display: flex; flex-direction: column; }
.kpi-cards { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; margin-bottom: 20px; }
.kpi-card { padding: 20px; border-radius: 6px; display: flex; flex-direction: column; align-items: center; justify-content: center; color: #495057; border: none; }
.kpi-card-gray { background-color: #e9ecef; }
.kpi-card-red { background-color: #f8d7da; color: #721c24; }
.kpi-card-yellow { background-color: #fff3cd; color: #856404; }
.kpi-value { font-size: 32px; font-weight: 600; }
.kpi-label { font-size: 14px; margin-top: 5px; }
.main-content-flex { display: flex; gap: 30px; }
.chart-container { flex: 3; display: flex; flex-direction: column; align-items: center; }
.section-title { text-align: center; margin-top: 0; margin-bottom: 20px; color: var(--el-text-color-primary); font-weight: 600; }
.sunburst-svg { width: 90%; max-width: 400px; aspect-ratio: 1 / 1; }
.legend-container { flex: 2; border-left: 1px solid var(--el-border-color); padding-left: 30px; }
.legend-section { margin-bottom: 25px; }
.legend-title { font-weight: bold; margin-bottom: 10px; font-size: 14px; }
.legend-list { list-style: none; padding: 0; margin: 0; font-size: 13px; color: var(--el-text-color-secondary); }
.legend-list li { margin-bottom: 8px; display: flex; align-items: center; }
.dot { display: inline-block; width: 10px; height: 10px; border-radius: 50%; margin-right: 8px; }
.analysis-box { background-color: var(--el-fill-color-lighter); padding: 15px; border-radius: 4px; font-size: 13px; line-height: 1.6; }
.analysis-box h4 { margin-top: 0; margin-bottom: 10px; }
.analysis-box p { margin: 0 0 5px 0; }
</style>