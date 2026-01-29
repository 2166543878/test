import { ref } from 'vue';
import { generateRecipe } from '../api/deepseek';
import { getApiKey } from '../utils/storage';
import { addToHistory } from '../utils/storage';

/**
 * 食谱生成 Composable
 */
export function useRecipeGenerator() {
  const loading = ref(false);
  const error = ref(null);
  const currentRecipe = ref(null);

  // 生成食谱
  const generate = async (ingredients, options = {}) => {
    loading.value = true;
    error.value = null;
    currentRecipe.value = null;

    try {
      const apiKey = getApiKey();
      if (!apiKey) {
        throw new Error('请先在设置中配置 DeepSeek API Key');
      }

      const recipe = await generateRecipe(ingredients, apiKey, options);
      currentRecipe.value = recipe;

      // 添加到历史记录
      addToHistory(recipe);

      return recipe;
    } catch (err) {
      error.value = err.message || '生成食谱失败';
      throw err;
    } finally {
      loading.value = false;
    }
  };

  // 清除错误
  const clearError = () => {
    error.value = null;
  };

  return {
    loading,
    error,
    currentRecipe,
    generate,
    clearError,
  };
}
