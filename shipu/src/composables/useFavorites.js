import { ref, computed } from 'vue';
import {
  getFavoriteRecipes,
  addToFavorites,
  removeFromFavorites,
  isFavorite as checkIsFavorite,
} from '../utils/storage';

/**
 * 收藏管理 Composable
 */
export function useFavorites() {
  const favorites = ref(getFavoriteRecipes());

  // 切换收藏状态
  const toggleFavorite = (recipe) => {
    if (checkIsFavorite(recipe.id)) {
      // 取消收藏
      favorites.value = removeFromFavorites(recipe.id);
      recipe.isFavorite = false;
      return false;
    } else {
      // 添加收藏
      const success = addToFavorites(recipe);
      if (success) {
        favorites.value = getFavoriteRecipes();
        recipe.isFavorite = true;
      }
      return true;
    }
  };

  // 刷新收藏列表
  const refreshFavorites = () => {
    favorites.value = getFavoriteRecipes();
  };

  // 收藏数量
  const favoritesCount = computed(() => favorites.value.length);

  return {
    favorites,
    toggleFavorite,
    refreshFavorites,
    favoritesCount,
  };
}
