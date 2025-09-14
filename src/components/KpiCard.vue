<template>
  <el-card shadow="never">
    <div class="kpi-item">
      <el-icon :size="40" :color="color" class="kpi-icon"><component :is="icon" /></el-icon>
      <div class="kpi-text">
        <div class="kpi-value">{{ value }}</div>
        <div class="kpi-label">{{ label }}</div>
      </div>
    </div>
  </el-card>
</template>

<script setup>
defineProps({
  value: { type: String, required: true },
  label: { type: String, required: true },
  icon: { type: String, required: true },
  color: { type: String, default: '#409eff' },
});
</script>

<style scoped>
.kpi-item {
  display: flex;
  align-items: center;
}
.kpi-icon {
  margin-right: 15px;
}
.kpi-text {
  display: flex;
  flex-direction: column;
}
.kpi-value {
  font-size: 24px;
  font-weight: bold;
}
.kpi-label {
  color: #909399;
  font-size: 14px;
}
</style>