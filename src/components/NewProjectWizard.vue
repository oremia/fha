<template>
  <el-dialog
    v-model="dialogVisible"
    title="新建FHA项目 · 功能架构与任务剖析向导"
    width="60%"
    @close="$emit('update:modelValue', false)"
  >
    <el-form :model="form" label-position="top">
      <el-form-item label="项目名称" required>
        <el-input v-model="form.projectName" placeholder="例如：XX无人机飞控系统 FHA"></el-input>
      </el-form-item>
    </el-form>

    <el-container style="height: 400px; border: 1px solid var(--el-border-color)">
      <el-aside width="300px" style="padding: 15px; border-right: 1px solid var(--el-border-color)">
        <div style="margin-bottom: 10px;">
          <el-button @click="addTopLevelFunction" size="small">添加顶层功能</el-button>
          <el-button @click="addSubFunction" size="small" :disabled="!selectedFunction">添加子功能</el-button>
          <el-button @click="removeFunction" type="danger" size="small" :disabled="!selectedFunction">删除选中</el-button>
        </div>
        <el-tree
          :data="form.functionTree"
          :props="{ label: 'name' }"
          highlight-current
          @node-click="(data) => selectedFunction = data"
          default-expand-all
          :expand-on-click-node="false"
        >
          <template #default="{ node, data }">
            <span class="custom-tree-node">
              <span>{{ node.label }} ({{ data.type }})</span>
            </span>
          </template>
        </el-tree>
      </el-aside>

      <el-main style="padding: 15px;">
        <p>为每个底层功能选择适用的飞行阶段：</p>
        <el-table :data="leafFunctions" border size="small">
          <el-table-column prop="name" label="功能路径" />
          <el-table-column
            v-for="phase in form.flightPhases"
            :key="phase"
            :label="phase"
            align="center"
            width="80"
          >
            <template #default="scope">
              <el-checkbox v-model="scope.row.phases[phase]"></el-checkbox>
            </template>
          </el-table-column>
        </el-table>
      </el-main>
    </el-container>

    <template #footer>
      <el-button @click="$emit('update:modelValue', false)">取消</el-button>
      <el-button type="primary" @click="handleConfirm">确定创建</el-button>
    </template>
  </el-dialog>
</template>

<script setup>
import { ref, computed, watch } from 'vue';
import { ElMessage, ElMessageBox } from 'element-plus';

const props = defineProps({ modelValue: Boolean });
const emit = defineEmits(['update:modelValue', 'confirm']);

const dialogVisible = ref(props.modelValue);
watch(() => props.modelValue, (val) => dialogVisible.value = val);

const form = ref({
  projectName: '',
  functionTree: [
    { id: 1, name: '电源系统', type: '电源', children: [{ id: 2, name: '主配电', type: '电源' }] }
  ],
  flightPhases: ["地面检查", "启动", "初始爬升", "巡航", "返航", "着陆"],
});
const selectedFunction = ref(null);

// 递归查找叶子节点
const getLeafFunctions = (nodes, path = '') => {
  let leaves = [];
  for (const node of nodes) {
    const currentPath = path ? `${path} / ${node.name}` : node.name;
    if (!node.children || node.children.length === 0) {
      leaves.push({ ...node, name: currentPath, phases: {} });
    } else {
      leaves = leaves.concat(getLeafFunctions(node.children, currentPath));
    }
  }
  return leaves;
};
const leafFunctions = computed(() => getLeafFunctions(form.value.functionTree));

const addTopLevelFunction = () => { /* ... 省略具体实现 ... */ ElMessage.info('功能待实现'); };
const addSubFunction = () => { /* ... 省略具体实现 ... */ ElMessage.info('功能待实现'); };
const removeFunction = () => { /* ... 省略具体实现 ... */ ElMessage.info('功能待实现'); };

const handleConfirm = () => {
  if (!form.value.projectName) {
    ElMessage.warning('请输入项目名称');
    return;
  }
  // 在这里可以处理和提交向导数据
  console.log('向导完成，提交数据:', form.value);
  emit('confirm', form.value);
  emit('update:modelValue', false);
};
</script>