<template>
  <div class="card shadow-sm mb-3">
    <div class="card-body">
      <h6 class="card-title mb-3">
        <i class="bi bi-funnel"></i> 筛选与排序
      </h6>

      <div class="row g-2">
        <!-- 搜索 -->
        <div class="col-12">
          <input
            v-model="filters.search"
            type="text"
            class="form-control form-control-sm"
            placeholder="搜索食谱名称..."
            @input="handleFilterChange"
          />
        </div>

        <!-- 菜系筛选 -->
        <div class="col-md-4">
          <select
            v-model="filters.cuisine"
            class="form-select form-select-sm"
            @change="handleFilterChange"
          >
            <option value="">所有菜系</option>
            <option v-for="c in cuisines" :key="c.value" :value="c.value">
              {{ c.label }}
            </option>
          </select>
        </div>

        <!-- 难度筛选 -->
        <div class="col-md-4">
          <select
            v-model="filters.difficulty"
            class="form-select form-select-sm"
            @change="handleFilterChange"
          >
            <option value="">所有难度</option>
            <option v-for="d in difficulties" :key="d.value" :value="d.value">
              {{ d.label }}
            </option>
          </select>
        </div>

        <!-- 排序 -->
        <div class="col-md-4">
          <select
            v-model="filters.sortBy"
            class="form-select form-select-sm"
            @change="handleFilterChange"
          >
            <option value="newest">最新优先</option>
            <option value="oldest">最早优先</option>
            <option value="name">名称排序</option>
            <option value="cookTime">烹饪时间</option>
          </select>
        </div>

        <!-- 重置按钮 -->
        <div class="col-12">
          <button
            class="btn btn-sm btn-outline-secondary w-100"
            @click="resetFilters"
          >
            <i class="bi bi-arrow-clockwise"></i> 重置筛选
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive } from 'vue';
import { CUISINES, DIFFICULTIES } from '../../utils/constants';

const emit = defineEmits(['filterChange']);

const cuisines = CUISINES.filter(c => c.value !== '');
const difficulties = DIFFICULTIES.filter(d => d.value !== '');

const filters = reactive({
  search: '',
  cuisine: '',
  difficulty: '',
  sortBy: 'newest',
});

function handleFilterChange() {
  emit('filterChange', { ...filters });
}

function resetFilters() {
  filters.search = '';
  filters.cuisine = '';
  filters.difficulty = '';
  filters.sortBy = 'newest';
  handleFilterChange();
}
</script>
