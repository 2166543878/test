<template>
  <div class="container-fluid py-4">
    <div class="row">
      <!-- 左侧：食材输入 -->
      <div class="col-lg-4 mb-4">
        <IngredientInput
          :loading="loading"
          @generate="handleGenerate"
        />

        <!-- API Key 设置 -->
        <div class="card shadow-sm mt-3">
          <div class="card-body">
            <h6 class="card-title">
              <i class="bi bi-key"></i> API Key 设置
            </h6>
            <div class="input-group input-group-sm">
              <input
                v-model="apiKey"
                :type="showApiKey ? 'text' : 'password'"
                class="form-control"
                placeholder="输入 DeepSeek API Key (sk-...)"
              />
              <button
                class="btn btn-outline-secondary"
                type="button"
                @click="showApiKey = !showApiKey"
              >
                <i class="bi" :class="showApiKey ? 'bi-eye-slash' : 'bi-eye'"></i>
              </button>
              <button
                class="btn btn-primary"
                type="button"
                @click="saveApiKeySetting"
              >
                保存
              </button>
            </div>
            <small class="text-muted d-block mt-2">
              在 <a href="https://platform.deepseek.com" target="_blank">DeepSeek 平台</a> 获取 API Key
            </small>
          </div>
        </div>

        <!-- API Key 测试工具 -->
        <ApiKeyTester class="mt-3" />
      </div>

      <!-- 右侧：食谱展示 -->
      <div class="col-lg-8">
        <!-- 标签页 -->
        <ul class="nav nav-tabs mb-3">
          <li class="nav-item">
            <button
              class="nav-link"
              :class="{ active: activeTab === 'generated' }"
              @click="activeTab = 'generated'"
            >
              <i class="bi bi-magic"></i> 生成的食谱
              <span v-if="generatedRecipes.length > 0" class="badge bg-primary ms-1">
                {{ generatedRecipes.length }}
              </span>
            </button>
          </li>
          <li class="nav-item">
            <button
              class="nav-link"
              :class="{ active: activeTab === 'favorites' }"
              @click="switchToFavorites"
            >
              <i class="bi bi-heart-fill"></i> 我的收藏
              <span v-if="favoritesCount > 0" class="badge bg-danger ms-1">
                {{ favoritesCount }}
              </span>
            </button>
          </li>
        </ul>

        <!-- 筛选器 -->
        <RecipeFilter
          v-if="currentRecipes.length > 0"
          @filterChange="handleFilterChange"
        />

        <!-- 错误提示 -->
        <div v-if="error" class="alert alert-danger alert-dismissible fade show" role="alert">
          <i class="bi bi-exclamation-triangle"></i> {{ error }}
          <button type="button" class="btn-close" @click="clearError"></button>
        </div>

        <!-- 食谱列表 -->
        <div v-if="filteredRecipes.length > 0" class="row g-3">
          <div
            v-for="recipe in filteredRecipes"
            :key="recipe.id"
            class="col-md-6 col-xl-4"
          >
            <RecipeCard
              :recipe="recipe"
              @toggleFavorite="handleToggleFavorite"
            />
          </div>
        </div>

        <!-- 空状态 -->
        <div v-else-if="!loading" class="text-center py-5">
          <i class="bi bi-inbox display-1 text-muted"></i>
          <p class="text-muted mt-3">
            {{ emptyMessage }}
          </p>
        </div>

        <!-- 加载状态 -->
        <div v-if="loading" class="text-center py-5">
          <div class="spinner-border text-primary" role="status">
            <span class="visually-hidden">加载中...</span>
          </div>
          <p class="text-muted mt-3">AI 正在为您生成美味食谱...</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import IngredientInput from '../components/Ingredients/IngredientInput.vue';
import RecipeCard from '../components/Recipe/RecipeCard.vue';
import RecipeFilter from '../components/Filters/RecipeFilter.vue';
import ApiKeyTester from '../components/ApiKeyTester.vue';
import { useRecipeGenerator } from '../composables/useRecipeGenerator';
import { useFavorites } from '../composables/useFavorites';
import { useRecipeFilter } from '../composables/useRecipeFilter';
import { getApiKey, saveApiKey } from '../utils/storage';
import { isFavorite } from '../utils/storage';

// API Key 管理
const apiKey = ref(getApiKey());
const showApiKey = ref(false);

// 标签页
const activeTab = ref('generated');

// 食谱生成
const { loading, error, generate, clearError } = useRecipeGenerator();

// 收藏管理
const { favorites, toggleFavorite, refreshFavorites, favoritesCount } = useFavorites();

// 生成的食谱列表
const generatedRecipes = ref([]);

// 当前显示的食谱列表
const currentRecipes = computed(() => {
  return activeTab.value === 'generated' ? generatedRecipes.value : favorites.value;
});

// 筛选
const { filteredRecipes, updateFilters } = useRecipeFilter(currentRecipes);

// 空状态消息
const emptyMessage = computed(() => {
  if (activeTab.value === 'generated') {
    return '还没有生成食谱，请在左侧输入食材开始生成';
  }
  return '还没有收藏的食谱';
});

// 保存 API Key
function saveApiKeySetting() {
  saveApiKey(apiKey.value);
  alert('API Key 已保存');
}

// 生成食谱
async function handleGenerate({ ingredients, options }) {
  try {
    const recipe = await generate(ingredients, options);

    // 检查是否已收藏
    recipe.isFavorite = isFavorite(recipe.id);

    // 添加到列表顶部
    generatedRecipes.value.unshift(recipe);

    // 切换到生成的食谱标签
    activeTab.value = 'generated';
  } catch (err) {
    console.error('生成食谱失败:', err);
  }
}

// 切换收藏
function handleToggleFavorite(recipe) {
  const isFav = toggleFavorite(recipe);

  // 如果在收藏页面取消收藏，刷新列表
  if (activeTab.value === 'favorites' && !isFav) {
    refreshFavorites();
  }
}

// 切换到收藏标签
function switchToFavorites() {
  activeTab.value = 'favorites';
  refreshFavorites();
}

// 处理筛选变化
function handleFilterChange(newFilters) {
  updateFilters(newFilters);
}
</script>

<style scoped>
.nav-link {
  cursor: pointer;
}
</style>
