<template>
  <el-dialog
    v-model="dialogVisible"
    title="引导式失效分析向导"
    width="50%"
    @close="$emit('update:modelValue', false)"
  >
    <el-steps :active="activeStep" finish-status="success" simple>
      <el-step title="选择失效模式" />
      <el-step title="分析影响" />
      <el-step title="评估危害" />
    </el-steps>

    <div style="margin-top: 20px; min-height: 350px;">
      <div v-if="activeStep === 0">
        <h4>第一步: 为功能 <el-tag>{{ currentItem.func1 }} / {{ currentItem.func2 }}</el-tag> 选择一个或多个可能的失效模式。</h4>
        <el-checkbox-group v-model="analysisData.selectedFailures">
          <el-checkbox v-for="mode in failureModes" :key="mode" :label="mode" border style="margin: 5px;" />
        </el-checkbox-group>
      </div>

      <div v-if="activeStep === 1">
        <h4>第二步: 分析影响 ({{ currentFailureIndex + 1 }} / {{ analysisData.selectedFailures.length }})</h4>
        <p>当前分析的失效模式: <strong>{{ analysisData.results[currentFailureIndex].失效状态 }}</strong></p>
        <el-form label-position="top">
          <el-form-item label="对于飞行器的影响:">
            <el-input type="textarea" :rows="3" v-model="analysisData.results[currentFailureIndex].对于飞行器的影响"></el-input>
          </el-form-item>
          <el-form-item label="对于地面/空域的影响:">
            <el-input type="textarea" :rows="3" v-model="analysisData.results[currentFailureIndex].对于地面_空域的影响"></el-input>
          </el-form-item>
          <el-form-item label="对于地面控制组的影响:">
            <el-input type="textarea" :rows="3" v-model="analysisData.results[currentFailureIndex].对于地面控制组的影响"></el-input>
          </el-form-item>
        </el-form>
      </div>

      <div v-if="activeStep === 2">
        <h4>第三步: 评估危害等级 ({{ currentFailureIndex + 1 }} / {{ analysisData.selectedFailures.length }})</h4>
        <p>当前评估的失效模式: <strong>{{ analysisData.results[currentFailureIndex].失效状态 }}</strong></p>
        <el-descriptions border :column="1" size="small">
          <el-descriptions-item label="对飞行器">{{ analysisData.results[currentFailureIndex].对于飞行器的影响 || '无' }}</el-descriptions-item>
          <el-descriptions-item label="对空域">{{ analysisData.results[currentFailureIndex].对于地面_空域的影响 || '无' }}</el-descriptions-item>
          <el-descriptions-item label="对控制组">{{ analysisData.results[currentFailureIndex].对于地面控制组的影响 || '无' }}</el-descriptions-item>
        </el-descriptions>
        <el-form label-position="top" style="margin-top: 15px;">
          <el-form-item label="最终危害性分类:" required>
            <el-select v-model="analysisData.results[currentFailureIndex].危害性分类" placeholder="请选择危害等级" style="width: 100%;">
              <el-option label="灾难的 (Catastrophic)" value="灾难的 (Catastrophic)"></el-option>
              <el-option label="危险的 (Hazardous)" value="危险的 (Hazardous)"></el-option>
              <el-option label="严重的 (Major)" value="严重的 (Major)"></el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="理由/备注:">
            <el-input type="textarea" :rows="3" v-model="analysisData.results[currentFailureIndex].理由_备注"></el-input>
          </el-form-item>
        </el-form>
      </div>
    </div>

    <template #footer>
      <el-button @click="prevStep" :disabled="activeStep === 0 && currentFailureIndex === 0">上一步</el-button>
      <el-button v-if="activeStep < 2" type="primary" @click="nextStep">下一步</el-button>
      <el-button v-else type="success" @click="finishAnalysis">完成分析</el-button>
    </template>
  </el-dialog>
</template>

<script setup>
import { ref, watch, reactive } from 'vue';
import { ElMessage } from 'element-plus';

const props = defineProps({
  modelValue: Boolean,
  itemsToAnalyze: { type: Array, default: () => [] }
});
const emit = defineEmits(['update:modelValue', 'confirm']);

const dialogVisible = ref(props.modelValue);
const activeStep = ref(0);
const currentFailureIndex = ref(0);
const currentItem = ref({});
const failureModes = ref(["供电中断", "功能完全丧失", "功能性能下降", "功能间歇性工作", "功能非预期启动", "电压/电流异常"]);

let analysisData = reactive({
  selectedFailures: [],
  results: []
});

watch(() => props.modelValue, (val) => {
  dialogVisible.value = val;
  if (val && props.itemsToAnalyze.length > 0) {
    // 初始化向导
    currentItem.value = props.itemsToAnalyze[0]; // 简化为只分析第一个选中项
    activeStep.value = 0;
    currentFailureIndex.value = 0;
    analysisData.selectedFailures = [];
    analysisData.results = [];
  }
});

const nextStep = () => {
  if (activeStep.value === 0) {
    if (analysisData.selectedFailures.length === 0) {
      ElMessage.warning('请至少选择一个失效模式');
      return;
    }
    // 基于选择的失效模式，初始化 results 数组
    analysisData.results = analysisData.selectedFailures.map(failure => ({
      失效状态: failure, 对于飞行器的影响: '', 对于地面_空域的影响: '', 对于地面控制组的影响: '', 危害性分类: '', 理由_备注: ''
    }));
    activeStep.value++;
  } else if (activeStep.value >= 1) {
    // 在 "分析影响" 或 "评估危害" 步骤中，切换到下一个失效模式
    if (currentFailureIndex.value < analysisData.selectedFailures.length - 1) {
      currentFailureIndex.value++;
    } else { // 如果已是最后一个失效模式，则进入下一步骤
      activeStep.value++;
      currentFailureIndex.value = 0; // 重置索引以便在新步骤中从头开始
    }
  }
};

const prevStep = () => {
  if (currentFailureIndex.value > 0) {
    currentFailureIndex.value--;
  } else {
    activeStep.value--;
    // 如果返回到第二步，索引应设为最后一个
    if(activeStep.value === 1) {
      currentFailureIndex.value = analysisData.selectedFailures.length - 1;
    }
  }
};

const finishAnalysis = () => {
  // 校验数据
  for (const result of analysisData.results) {
    if (!result.危害性分类) {
      ElMessage.warning(`请为失效模式 "${result.失效状态}" 选择危害等级`);
      return;
    }
  }
  console.log('引导式分析完成，提交数据:', analysisData.results);
  emit('confirm', analysisData.results);
  emit('update:modelValue', false);
};
</script>