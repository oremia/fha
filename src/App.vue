<template>
  <el-container class="main-container">
    <el-aside width="220px" class="main-aside">
      <div class="aside-header">
        <el-icon :size="32" class="logo"><Cpu /></el-icon>
        <span class="title">故障分析工具</span>
      </div>
      <el-menu :default-active="$route.path.split('/')[1] || 'fha'" router class="main-menu">
        <el-menu-item index="fta"><el-icon><Share /></el-icon><span>故障树分析 (FTA)</span></el-menu-item>
        <el-menu-item index="fha"><el-icon><DataAnalysis /></el-icon><span>功能危险性分析 (FHA)</span></el-menu-item>
        <el-menu-item index="risk-matrix"><el-icon><Grid /></el-icon><span>风险矩阵</span></el-menu-item>
      </el-menu>
    </el-aside>
    <el-container>
      <el-header class="main-header">
        <div />
        <div class="header-right">
          <el-button type="primary" :icon="Plus">新建项目</el-button>
          <el-divider direction="vertical" />
          <el-avatar> User </el-avatar>
        </div>
      </el-header>
      <el-main class="main-content">
        <router-view />
      </el-main>
    </el-container>
  </el-container>
</template>

<script setup>
// Script部分无需修改
import { Cpu, Share, DataAnalysis, Grid, Plus } from '@element-plus/icons-vue';
</script>

<style scoped>
.main-container { height: 100vh; }

/* 【核心修改】: 调整侧边栏和顶栏以匹配深色主题 */
.main-aside {
  background-color: #2b3a54; /* 侧边栏使用稍亮的深色 */
  color: #e2e8f0;
  border-right: 1px solid #3c4d69;
}
.aside-header {
  display: flex;
  align-items: center;
  padding: 0 20px;
  height: 60px;
}
.logo { color: #5cb8e6; margin-right: 10px; }
.title { font-size: 20px; font-weight: bold; color: #fff;}
.main-menu {
  background-color: transparent;
  border-right: none;
}
.main-menu .el-menu-item { color: #a8b3c3; }
.main-menu .el-menu-item:hover { background-color: #3c4d69; }
.main-menu .el-menu-item.is-active { color: #ffffff; background-color: #5cb8e6; }

.main-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background-color: #fff; /* Header 使用白色以突出内容区 */
  border-bottom: 1px solid #dcdfe6;
}
.header-right { display: flex; align-items: center; padding-right: 20px; }
.el-divider--vertical { height: 24px; margin: 0 15px; }

.main-content {
  padding: 20px;
  background-color: transparent; /* 让body的深色背景透出来 */
}
</style>