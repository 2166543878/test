import { ref, computed } from 'vue';

/**
 * 食谱筛选 Composable
 */
export function useRecipeFilter(recipes) {
  const filters = ref({
    search: '',
    cuisine: '',
    difficulty: '',
    sortBy: 'newest',
  });

  // 筛选后的食谱列表
  const filteredRecipes = computed(() => {
    let result = [...recipes.value];

    // 搜索过滤
    if (filters.value.search) {
      const searchLower = filters.value.search.toLowerCase();
      result = result.filter(recipe =>
        recipe.name.toLowerCase().includes(searchLower) ||
        recipe.description?.toLowerCase().includes(searchLower)
      );
    }

    // 菜系过滤
    if (filters.value.cuisine) {
      result = result.filter(recipe => recipe.cuisine === filters.value.cuisine);
    }

    // 难度过滤
    if (filters.value.difficulty) {
      result = result.filter(recipe => recipe.difficulty === filters.value.difficulty);
    }

    // 排序
    switch (filters.value.sortBy) {
      case 'newest':
        result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        break;
      case 'oldest':
        result.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
        break;
      case 'name':
        result.sort((a, b) => a.name.localeCompare(b.name, 'zh-CN'));
        break;
      case 'cookTime':
        result.sort((a, b) => (a.cookTime || 0) - (b.cookTime || 0));
        break;
    }

    return result;
  });

  // 更新筛选条件
  const updateFilters = (newFilters) => {
    filters.value = { ...filters.value, ...newFilters };
  };

  // 重置筛选
  const resetFilters = () => {
    filters.value = {
      search: '',
      cuisine: '',
      difficulty: '',
      sortBy: 'newest',
    };
  };

  return {
    filters,
    filteredRecipes,
    updateFilters,
    resetFilters,
  };
}
