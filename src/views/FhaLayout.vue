<template>
  <div class="fha-layout-container">
    <el-tabs v-model="activeTab" @tab-change="handleTabChange" type="card">
      <el-tab-pane label="数据总览" name="/fha/dashboard"></el-tab-pane>
      <el-tab-pane label="FHA 总表" name="/fha/table"></el-tab-pane>
    </el-tabs>

    <div class="fha-content">
      <router-view v-slot="{ Component }">
        <keep-alive><component :is="Component" /></keep-alive>
      </router-view>
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
const route = useRoute();
const router = useRouter();
const activeTab = ref(route.path);
watch(() => route.path, (newPath) => {
  if (newPath.startsWith('/fha/')) activeTab.value = newPath;
});
const handleTabChange = (tabName) => { router.push(tabName); };
</script>

<style scoped>
.fha-layout-container {
  display: flex;
  flex-direction: column;
  height: 100%;
}
.fha-content {
  background-color: var(--el-bg-color);
  padding: 20px;
  height: calc(100% - 41px);
  border-radius: 4px;
  border: 1px solid var(--el-border-color);
  border-top: none;
  box-sizing: border-box;
  overflow-y: auto;
}
:deep(.el-tabs__content) { display: none; }
</style>