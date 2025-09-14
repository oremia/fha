<template>
  <el-card shadow="never" class="table-card-container">
    <div class="action-bar">
      <div>
        <el-button type="primary" :icon="Plus" @click="projectWizardVisible = true">新增条目</el-button>
        <el-button
          type="success"
          :icon="MagicStick"
          :disabled="selectedRows.length === 0"
          @click="analysisWizardVisible = true"
        >
          引导式分析 ({{ selectedRows.length }})
        </el-button>
        <el-button
          type="danger"
          :icon="Delete"
          :disabled="selectedRows.length === 0"
          @click="handleBatchDelete"
        >
          批量删除 ({{ selectedRows.length }})
        </el-button>
      </div>
      <div class="toolbar">
        <el-input v-model="searchQuery" placeholder="在表格中搜索..." :prefix-icon="Search" style="width: 200px; margin-right: 10px;" clearable />
        <el-button :icon="Upload">导入</el-button>
        <el-button :icon="Download">导出</el-button>
      </div>
    </div>

    <div class="table-wrapper">
      <el-table
        :data="tableData"
        border
        stripe
        height="100%"
        @selection-change="handleSelectionChange"
        ref="tableRef"
      >
        <el-table-column type="selection" width="55" align="center" fixed />
        <el-table-column prop="id" label="编号" width="110" sortable fixed />
        <el-table-column prop="func1" label="一级功能" width="150" show-overflow-tooltip />
        <el-table-column prop="func2" label="二级功能" width="150" show-overflow-tooltip />
        <el-table-column prop="flightPhase" label="飞行阶段" width="120" />
        <el-table-column prop="failureState" label="失效状态" width="180" show-overflow-tooltip />
        <el-table-column prop="aircraftEffect" label="对飞行器的影响" min-width="250" show-overflow-tooltip />
        <el-table-column prop="hazardCategory" label="危害性分类" width="180" sortable>
          <template #default="scope">
            <el-tag v-if="scope.row.hazardCategory" :type="getTagType(scope.row.hazardCategory)">
              {{ scope.row.hazardCategory }}
            </el-tag>
            <span v-else>-- 未分析 --</span>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="100" fixed="right" align="center">
          <template #default>
            <el-button link type="primary" size="small">编辑</el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>

    <div class="pagination-container">
      <el-pagination
        background
        layout="total, sizes, prev, pager, next, jumper"
        :total="tableData.length"
        :page-sizes="[10, 20, 50, 100]"
        v-model:current-page="currentPage"
        v-model:page-size="pageSize"
      />
    </div>
  </el-card>

  <NewProjectWizard
    v-model="projectWizardVisible"
    @confirm="handleProjectWizardConfirm"
  />
  <GuidedAnalysisWizard
    v-model="analysisWizardVisible"
    :items-to-analyze="selectedRows"
    @confirm="handleAnalysisWizardConfirm"
  />
</template>

<script setup>
import { ref } from 'vue';
import { Search, Plus, Download, Upload, MagicStick, Delete } from '@element-plus/icons-vue';
import { ElMessage, ElMessageBox } from 'element-plus';
import NewProjectWizard from '@/components/NewProjectWizard.vue';
import GuidedAnalysisWizard from '@/components/GuidedAnalysisWizard.vue';

const searchQuery = ref('');
const selectedRows = ref([]);
const tableRef = ref(null);
const projectWizardVisible = ref(false);
const analysisWizardVisible = ref(false);

const currentPage = ref(1);
const pageSize = ref(20);

// 【核心修改】: 在数组末尾增加了5条新的模拟数据
const tableData = ref([
    { id: 'FHA-001', func1: '导航系统', func2: 'GPS接收机', flightPhase: '巡航', failureState: '定位精度下降', aircraftEffect: '偏离预定航线，可能进入危险区域。', hazardCategory: '危险的 (Hazardous)' },
    { id: 'FHA-002', func1: '电源系统', func2: '主配电单元', flightPhase: '所有阶段', failureState: '供电完全中断', aircraftEffect: '所有机载设备断电，失去控制，导致坠机。', hazardCategory: '灾难的 (Catastrophic)' },
    { id: 'FHA-003', func1: '通信系统', func2: '数据链', flightPhase: '返航', failureState: '通信中断', aircraftEffect: '无法接收地面指令，进入自主返航模式。', hazardCategory: '严重的 (Major)' },
    { id: 'FHA-004', func1: '飞控算法', func2: '姿态解算', flightPhase: '机动飞行', failureState: '算法发散', aircraftEffect: '飞行器姿态失控，动作剧烈。', hazardCategory: '灾难的 (Catastrophic)' },
    { id: 'FHA-005', func1: '任务载荷', func2: '吊舱相机', flightPhase: '悬停作业', failureState: '图像数据冻结', aircraftEffect: '无法获取实时图像，任务失败。', hazardCategory: '轻微的 (Minor)' },
    { id: 'FHA-006', func1: '传感器', func2: '空速管', flightPhase: '初始爬升', failureState: '数据冻结', aircraftEffect: '自动驾驶仪无法维持稳定爬升率。', hazardCategory: '危险的 (Hazardous)' },
    { id: 'FHA-007', func1: '执行机构', func2: '舵机', flightPhase: '着陆', failureState: '响应延迟', aircraftEffect: '着陆姿态调整不及时，可能导致重着陆。', hazardCategory: '严重的 (Major)' },
    { id: 'FHA-008', func1: '电源系统', func2: '备用电池', flightPhase: '所有阶段', failureState: '备用电源未激活', aircraftEffect: '主电源失效后，无法切换至备用电源，导致坠机。', hazardCategory: '灾难的 (Catastrophic)' },
    { id: 'FHA-009', func1: '传感器', func2: '惯性测量单元(IMU)', flightPhase: '悬停作业', failureState: '数据漂移过大', aircraftEffect: '飞行器位置保持不稳定，逐渐偏离作业点。', hazardCategory: '严重的 (Major)' },
    { id: 'FHA-010', func1: '通信系统', func2: '遥控链路', flightPhase: '进近', failureState: '', aircraftEffect: '', hazardCategory: '' },
    { id: 'FHA-011', func1: '执行机构', func2: '电机', flightPhase: '巡航', failureState: '单个电机停转', aircraftEffect: '多旋翼飞行器姿态可控，但机动性下降，需立即返航。', hazardCategory: '危险的 (Hazardous)' },
    { id: 'FHA-012', func1: '软件系统', func2: '操作系统', flightPhase: '所有阶段', failureState: '进程无响应', aircraftEffect: '核心进程卡死，飞控系统重启，空中姿态短暂失控。', hazardCategory: '灾难的 (Catastrophic)' },
    { id: 'FHA-013', func1: '导航系统', func2: '磁罗盘', flightPhase: '巡航', failureState: '数据受干扰', aircraftEffect: '航向信息错误，依赖GPS进行修正。', hazardCategory: '轻微的 (Minor)' },
    { id: 'FHA-014', func1: '其他', func2: '散热风扇', flightPhase: '悬停作业', failureState: '风扇停转', aircraftEffect: '飞控计算机过热，可能导致性能下降或重启。', hazardCategory: '严重的 (Major)' },
    { id: 'FHA-015', func1: '执行机构', func2: '起落架', flightPhase: '着陆', failureState: '', aircraftEffect: '', hazardCategory: '' },
    // --- 新增数据开始 ---
    { id: 'FHA-016', func1: '软件系统', func2: '日志记录模块', flightPhase: '所有阶段', failureState: '日志写入失败', aircraftEffect: '无法记录关键飞行数据，影响事故后的故障排查。', hazardCategory: '严重的 (Major)' },
    { id: 'FHA-017', func1: '任务载荷', func2: '云台', flightPhase: '悬停作业', failureState: '云台卡死', aircraftEffect: '相机视角固定，无法执行侦察或监控任务。', hazardCategory: '轻微的 (Minor)' },
    { id: 'FHA-018', func1: '传感器', func2: '超声波高度计', flightPhase: '着陆', failureState: '高度读数错误', aircraftEffect: '自动着陆时可能发生重着陆或触地前拉起。', hazardCategory: '危险的 (Hazardous)' },
    { id: 'FHA-019', func1: '电源系统', func2: '充电管理', flightPhase: '地面检查', failureState: '无法充满电', aircraftEffect: '续航时间显著缩短，无法完成预定航程。', hazardCategory: '严重的 (Major)' },
    { id: 'FHA-020', func1: '飞控算法', func2: '避障算法', flightPhase: '巡航', failureState: '', aircraftEffect: '', hazardCategory: '' },
    // --- 新增数据结束 ---
]);

const handleSelectionChange = (selection) => {
  selectedRows.value = selection;
};

const handleBatchDelete = () => {
  if (selectedRows.value.length === 0) {
    ElMessage.warning('请至少选择一个条目进行删除');
    return;
  }

  ElMessageBox.confirm(
    `您确定要删除选中的 ${selectedRows.value.length} 个条目吗？此操作不可恢复。`,
    '警告',
    {
      confirmButtonText: '确定删除',
      cancelButtonText: '取消',
      type: 'warning',
    }
  ).then(() => {
    const idsToDelete = new Set(selectedRows.value.map(row => row.id));
    tableData.value = tableData.value.filter(row => !idsToDelete.has(row.id));
    ElMessage.success('选中的条目已成功删除');
    if (tableRef.value) {
      tableRef.value.clearSelection();
    }
  }).catch(() => {
    ElMessage.info('已取消删除操作');
  });
};

const handleProjectWizardConfirm = (formData) => {
  console.log('接收到【新增条目】的框架数据:', formData);
  ElMessage.success(`项目 "${formData.projectName}" 的新框架已生成！`);
  projectWizardVisible.value = false;
};

const handleAnalysisWizardConfirm = (results) => {
  console.log('接收到【分析】结果:', results);
  ElMessage.success('分析结果已成功模拟保存！');
  analysisWizardVisible.value = false;
  if (tableRef.value) {
    tableRef.value.clearSelection();
  }
};

const getTagType = (category) => {
  if (!category) return 'info';
  if (category.includes('Catastrophic')) return 'danger';
  if (category.includes('Hazardous')) return 'error';
  if (category.includes('Major')) return 'warning';
  if (category.includes('Minor')) return 'primary';
  return 'info';
};
</script>

<style scoped>
.table-card-container {
  height: 100%;
  display: flex;
  flex-direction: column;
}
:deep(.el-card__body) {
  height: 100%;
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
}
.action-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
  flex-shrink: 0;
}
.toolbar {
  display: flex;
  align-items: center;
}
.table-wrapper {
  flex-grow: 1;
  min-height: 0;
}
.pagination-container {
  display: flex;
  justify-content: flex-end;
  padding-top: 15px;
  flex-shrink: 0;
}
</style>