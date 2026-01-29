<template>
  <div class="card shadow-sm h-100">
    <div class="card-body">
      <div class="d-flex justify-content-between align-items-start mb-3">
        <h5 class="card-title mb-0">{{ recipe.name }}</h5>
        <button
          class="btn btn-sm"
          :class="recipe.isFavorite ? 'btn-danger' : 'btn-outline-danger'"
          @click="toggleFavorite"
        >
          <i class="bi" :class="recipe.isFavorite ? 'bi-heart-fill' : 'bi-heart'"></i>
        </button>
      </div>

      <p class="text-muted small">{{ recipe.description }}</p>

      <!-- 基本信息 -->
      <div class="row g-2 mb-3">
        <div class="col-6">
          <span class="badge bg-info">{{ recipe.cuisine }}</span>
        </div>
        <div class="col-6">
          <span class="badge" :class="getDifficultyClass(recipe.difficulty)">
            {{ recipe.difficulty }}
          </span>
        </div>
        <div class="col-6">
          <small><i class="bi bi-clock"></i> 准备: {{ recipe.prepTime }}分钟</small>
        </div>
        <div class="col-6">
          <small><i class="bi bi-fire"></i> 烹饪: {{ recipe.cookTime }}分钟</small>
        </div>
        <div class="col-12">
          <small><i class="bi bi-people"></i> {{ recipe.servings }}人份</small>
        </div>
      </div>

      <!-- 食材列表 -->
      <div class="mb-3">
        <h6 class="fw-bold">食材：</h6>
        <ul class="list-unstyled small">
          <li v-for="(ingredient, index) in recipe.ingredients" :key="index">
            <i class="bi bi-check2 text-success"></i>
            {{ ingredient.name }} - {{ ingredient.amount }}
          </li>
        </ul>
      </div>

      <!-- 步骤 -->
      <div class="mb-3">
        <h6 class="fw-bold">步骤：</h6>
        <ol class="small">
          <li v-for="(step, index) in recipe.steps" :key="index" class="mb-2">
            {{ step }}
          </li>
        </ol>
      </div>

      <!-- 小贴士 -->
      <div v-if="recipe.tips && recipe.tips.length > 0" class="mb-3">
        <h6 class="fw-bold">小贴士：</h6>
        <ul class="list-unstyled small">
          <li v-for="(tip, index) in recipe.tips" :key="index" class="mb-1">
            <i class="bi bi-lightbulb text-warning"></i> {{ tip }}
          </li>
        </ul>
      </div>

      <!-- 营养信息 -->
      <div v-if="recipe.nutrition" class="alert alert-light small mb-0">
        <h6 class="fw-bold mb-2">营养信息：</h6>
        <div class="row g-2">
          <div class="col-6">热量: {{ recipe.nutrition.calories }}</div>
          <div class="col-6">蛋白质: {{ recipe.nutrition.protein }}</div>
          <div class="col-6">碳水: {{ recipe.nutrition.carbs }}</div>
          <div class="col-6">脂肪: {{ recipe.nutrition.fat }}</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  recipe: {
    type: Object,
    required: true,
  },
});

const emit = defineEmits(['toggleFavorite']);

function toggleFavorite() {
  emit('toggleFavorite', props.recipe);
}

function getDifficultyClass(difficulty) {
  const map = {
    '简单': 'bg-success',
    '中等': 'bg-warning',
    '困难': 'bg-danger',
  };
  return map[difficulty] || 'bg-secondary';
}
</script>

<style scoped>
.card {
  transition: transform 0.2s;
}

.card:hover {
  transform: translateY(-5px);
}
</style>
