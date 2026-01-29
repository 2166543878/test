<template>
  <div class="card shadow-sm">
    <div class="card-body">
      <h5 class="card-title mb-3">
        <i class="bi bi-basket"></i> 食材输入
      </h5>

      <!-- 食材输入框 -->
      <div class="mb-3">
        <div class="input-group">
          <input
            v-model="currentIngredient"
            type="text"
            class="form-control"
            placeholder="输入食材名称，如：鸡蛋、西红柿"
            @keyup.enter="addIngredient"
          />
          <button
            class="btn btn-primary"
            type="button"
            @click="addIngredient"
            :disabled="!currentIngredient.trim()"
          >
            <i class="bi bi-plus-lg"></i> 添加
          </button>
        </div>
      </div>

      <!-- 已添加的食材列表 -->
      <div v-if="ingredients.length > 0" class="mb-3">
        <div class="d-flex flex-wrap gap-2">
          <span
            v-for="(ingredient, index) in ingredients"
            :key="index"
            class="badge bg-success d-flex align-items-center gap-1"
            style="font-size: 0.9rem; padding: 0.5rem 0.75rem;"
          >
            {{ ingredient }}
            <button
              type="button"
              class="btn-close btn-close-white"
              style="font-size: 0.6rem;"
              @click="removeIngredient(index)"
              aria-label="删除"
            ></button>
          </span>
        </div>
      </div>

      <!-- 常用食材快捷选择 -->
      <div class="mb-3">
        <label class="form-label text-muted small">常用食材快捷选择：</label>
        <div class="d-flex flex-wrap gap-2">
          <button
            v-for="item in commonIngredients"
            :key="item"
            type="button"
            class="btn btn-sm btn-outline-secondary"
            @click="quickAddIngredient(item)"
            :disabled="ingredients.includes(item)"
          >
            {{ item }}
          </button>
        </div>
      </div>

      <!-- 生成选项 -->
      <div class="row g-2 mb-3">
        <div class="col-md-6">
          <label class="form-label small">菜系</label>
          <select v-model="options.cuisine" class="form-select form-select-sm">
            <option v-for="c in cuisines" :key="c.value" :value="c.value">
              {{ c.label }}
            </option>
          </select>
        </div>
        <div class="col-md-6">
          <label class="form-label small">难度</label>
          <select v-model="options.difficulty" class="form-select form-select-sm">
            <option v-for="d in difficulties" :key="d.value" :value="d.value">
              {{ d.label }}
            </option>
          </select>
        </div>
        <div class="col-md-6">
          <label class="form-label small">烹饪时间</label>
          <select v-model="options.cookingTime" class="form-select form-select-sm">
            <option v-for="t in cookingTimes" :key="t.value" :value="t.value">
              {{ t.label }}
            </option>
          </select>
        </div>
        <div class="col-md-6">
          <label class="form-label small">饮食限制</label>
          <select v-model="options.dietaryRestrictions" class="form-select form-select-sm">
            <option v-for="r in dietaryRestrictions" :key="r.value" :value="r.value">
              {{ r.label }}
            </option>
          </select>
        </div>
      </div>

      <!-- 生成按钮 -->
      <div class="d-grid gap-2">
        <button
          class="btn btn-lg btn-primary"
          @click="handleGenerate"
          :disabled="ingredients.length === 0 || loading"
        >
          <span v-if="loading">
            <span class="spinner-border spinner-border-sm me-2" role="status"></span>
            AI 正在生成食谱...
          </span>
          <span v-else>
            <i class="bi bi-magic"></i> 生成食谱
          </span>
        </button>
        <button
          v-if="ingredients.length > 0"
          class="btn btn-sm btn-outline-secondary"
          @click="clearAll"
        >
          <i class="bi bi-trash"></i> 清空所有
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue';
import {
  COMMON_INGREDIENTS,
  CUISINES,
  DIFFICULTIES,
  COOKING_TIMES,
  DIETARY_RESTRICTIONS,
} from '../../utils/constants';

const props = defineProps({
  loading: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits(['generate']);

const currentIngredient = ref('');
const ingredients = ref([]);
const commonIngredients = ref(COMMON_INGREDIENTS);
const cuisines = ref(CUISINES);
const difficulties = ref(DIFFICULTIES);
const cookingTimes = ref(COOKING_TIMES);
const dietaryRestrictions = ref(DIETARY_RESTRICTIONS);

const options = reactive({
  cuisine: '',
  difficulty: '',
  cookingTime: '',
  dietaryRestrictions: '',
});

// 添加食材
function addIngredient() {
  const ingredient = currentIngredient.value.trim();
  if (ingredient && !ingredients.value.includes(ingredient)) {
    ingredients.value.push(ingredient);
    currentIngredient.value = '';
  }
}

// 快速添加食材
function quickAddIngredient(ingredient) {
  if (!ingredients.value.includes(ingredient)) {
    ingredients.value.push(ingredient);
  }
}

// 移除食材
function removeIngredient(index) {
  ingredients.value.splice(index, 1);
}

// 清空所有
function clearAll() {
  ingredients.value = [];
  currentIngredient.value = '';
  options.cuisine = '';
  options.difficulty = '';
  options.cookingTime = '';
  options.dietaryRestrictions = '';
}

// 生成食谱
function handleGenerate() {
  emit('generate', {
    ingredients: ingredients.value,
    options: { ...options },
  });
}
</script>

<style scoped>
.badge {
  cursor: default;
}

.btn-close-white {
  cursor: pointer;
}
</style>
