/**
 * 本地存储工具类
 * 用于管理食谱收藏和 API Key
 */

const STORAGE_KEYS = {
  API_KEY: 'deepseek_api_key',
  FAVORITES: 'favorite_recipes',
  RECIPE_HISTORY: 'recipe_history',
};

/**
 * 保存 API Key
 */
export function saveApiKey(apiKey) {
  localStorage.setItem(STORAGE_KEYS.API_KEY, apiKey);
}

/**
 * 获取 API Key
 */
export function getApiKey() {
  return localStorage.getItem(STORAGE_KEYS.API_KEY) || '';
}

/**
 * 删除 API Key
 */
export function removeApiKey() {
  localStorage.removeItem(STORAGE_KEYS.API_KEY);
}

/**
 * 获取所有收藏的食谱
 */
export function getFavoriteRecipes() {
  const data = localStorage.getItem(STORAGE_KEYS.FAVORITES);
  return data ? JSON.parse(data) : [];
}

/**
 * 保存收藏的食谱
 */
export function saveFavoriteRecipes(recipes) {
  localStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify(recipes));
}

/**
 * 添加到收藏
 */
export function addToFavorites(recipe) {
  const favorites = getFavoriteRecipes();
  const exists = favorites.find(r => r.id === recipe.id);

  if (!exists) {
    recipe.isFavorite = true;
    favorites.unshift(recipe);
    saveFavoriteRecipes(favorites);
    return true;
  }

  return false;
}

/**
 * 从收藏中移除
 */
export function removeFromFavorites(recipeId) {
  const favorites = getFavoriteRecipes();
  const filtered = favorites.filter(r => r.id !== recipeId);
  saveFavoriteRecipes(filtered);
  return filtered;
}

/**
 * 检查是否已收藏
 */
export function isFavorite(recipeId) {
  const favorites = getFavoriteRecipes();
  return favorites.some(r => r.id === recipeId);
}

/**
 * 获取食谱历史记录
 */
export function getRecipeHistory() {
  const data = localStorage.getItem(STORAGE_KEYS.RECIPE_HISTORY);
  return data ? JSON.parse(data) : [];
}

/**
 * 添加到历史记录
 */
export function addToHistory(recipe) {
  const history = getRecipeHistory();
  // 避免重复，如果已存在则移到最前面
  const filtered = history.filter(r => r.id !== recipe.id);
  filtered.unshift(recipe);

  // 只保留最近 50 条
  const limited = filtered.slice(0, 50);
  localStorage.setItem(STORAGE_KEYS.RECIPE_HISTORY, JSON.stringify(limited));
}

/**
 * 清除历史记录
 */
export function clearHistory() {
  localStorage.removeItem(STORAGE_KEYS.RECIPE_HISTORY);
}
