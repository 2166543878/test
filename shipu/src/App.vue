<template>
  <div id="app">
    <!-- 导航栏 -->
    <nav class="navbar navbar-dark bg-primary shadow-sm">
      <div class="container-fluid">
        <span class="navbar-brand mb-0 h1">
          <i class="bi bi-magic"></i> AI 食谱生成器
        </span>
        <span class="text-white small">
          <i class="bi bi-robot"></i> Powered by DeepSeek
        </span>
      </div>
    </nav>

    <!-- 主内容 -->
    <Home />

    <!-- 页脚 -->
    <footer class="bg-light text-center py-3 mt-5">
      <div class="container">
        <p class="text-muted small mb-0">
          © 2026 AI 食谱生成器 | 使用 Vue 3 + Vite + Bootstrap 构建
        </p>
      </div>
    </footer>
  </div>
</template>

<script setup>
import Home from './views/Home.vue';
</script>

<style>
#app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

main {
  flex: 1;
}
</style>
