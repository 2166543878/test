# AI 食谱生成器 - 架构设计文档

## 项目概述

本项目是一个纯前端的 AI 食谱生成器，使用 DeepSeek API 生成食谱。采用现代化的前端技术栈，提供流畅的用户体验。

## 技术架构

### 核心技术

- **Vue 3**: 使用 Composition API 构建响应式界面
- **Vite**: 快速的开发服务器和构建工具
- **Bootstrap 5**: 响应式 UI 框架
- **Axios**: HTTP 客户端，用于 API 调用
- **LocalStorage**: 本地数据持久化

### 架构模式

采用经典的前端分层架构：

```
┌─────────────────────────────────────┐
│         Presentation Layer          │
│     (Views & Components)            │
├─────────────────────────────────────┤
│       Business Logic Layer          │
│        (Composables)                │
├─────────────────────────────────────┤
│         Service Layer               │
│    (API & Utils & Storage)          │
└─────────────────────────────────────┘
```

## 目录结构说明

### 1. API 层 (`src/api/`)

**职责**: 封装所有外部 API 调用

- `deepseek.js`: DeepSeek API 集成
  - `generateRecipe()`: 生成食谱的核心方法
  - `buildPrompt()`: 构建 AI 提示词
  - `parseRecipeResponse()`: 解析 API 响应
  - `handleApiError()`: 统一错误处理

**设计原则**:
- 单一职责：每个 API 文件对应一个服务
- 错误处理：统一的错误处理和转换
- 类型安全：明确的参数和返回值结构

### 2. 组件层 (`src/components/`)

**职责**: 可复用的 UI 组件

#### Ingredients (食材相关)
- `IngredientInput.vue`: 食材输入组件
  - 手动输入食材
  - 快捷选择常用食材
  - 生成选项配置
  - 触发食谱生成

#### Recipe (食谱相关)
- `RecipeCard.vue`: 食谱展示卡片
  - 展示完整食谱信息
  - 收藏功能
  - 响应式布局

#### Filters (筛选相关)
- `RecipeFilter.vue`: 食谱筛选组件
  - 搜索功能
  - 多维度筛选
  - 排序功能

**设计原则**:
- 组件化：高内聚、低耦合
- Props/Emit：父子组件通信
- Scoped CSS：避免样式污染

### 3. 组合式函数层 (`src/composables/`)

**职责**: 封装可复用的业务逻辑

- `useRecipeGenerator.js`: 食谱生成逻辑
  - 管理加载状态
  - 错误处理
  - 历史记录

- `useFavorites.js`: 收藏管理逻辑
  - 添加/删除收藏
  - 同步本地存储
  - 收藏状态管理

- `useRecipeFilter.js`: 筛选逻辑
  - 多条件筛选
  - 排序算法
  - 响应式计算

**设计原则**:
- 逻辑复用：提取可复用的业务逻辑
- 响应式：使用 Vue 3 响应式 API
- 独立性：不依赖特定组件

### 4. 工具层 (`src/utils/`)

**职责**: 提供通用工具函数和常量

- `storage.js`: 本地存储管理
  - API Key 管理
  - 收藏数据管理
  - 历史记录管理

- `constants.js`: 常量配置
  - 菜系选项
  - 难度选项
  - 烹饪时间选项
  - 饮食限制选项

**设计原则**:
- 纯函数：无副作用
- 单一职责：每个函数做一件事
- 易测试：便于单元测试

### 5. 视图层 (`src/views/`)

**职责**: 页面级组件，组合多个组件

- `Home.vue`: 主页视图
  - 整合食材输入、食谱展示、筛选等功能
  - 管理页面级状态
  - 协调组件间交互

**设计原则**:
- 组合优于继承：组合多个小组件
- 状态管理：管理页面级状态
- 业务协调：协调各组件的交互

## 数据流

### 1. 食谱生成流程

```
用户输入食材
    ↓
点击生成按钮
    ↓
IngredientInput 触发 @generate 事件
    ↓
Home.vue 调用 useRecipeGenerator.generate()
    ↓
调用 DeepSeek API
    ↓
解析响应数据
    ↓
添加到历史记录
    ↓
更新视图显示
```

### 2. 收藏流程

```
用户点击收藏按钮
    ↓
RecipeCard 触发 @toggleFavorite 事件
    ↓
Home.vue 调用 useFavorites.toggleFavorite()
    ↓
更新 LocalStorage
    ↓
更新组件状态
    ↓
刷新收藏列表
```

### 3. 筛选流程

```
用户修改筛选条件
    ↓
RecipeFilter 触发 @filterChange 事件
    ↓
Home.vue 调用 useRecipeFilter.updateFilters()
    ↓
响应式计算 filteredRecipes
    ↓
自动更新视图
```

## 状态管理

### 组件级状态

使用 Vue 3 的 `ref` 和 `reactive` 管理组件内部状态。

### 跨组件状态

使用 Composables 封装共享逻辑，通过依赖注入或 Props 传递。

### 持久化状态

使用 LocalStorage 保存：
- API Key
- 收藏列表
- 历史记录

## API 集成

### DeepSeek API

**端点**: `https://api.deepseek.com/v1/chat/completions`

**请求格式**:
```json
{
  "model": "deepseek-chat",
  "messages": [
    {
      "role": "system",
      "content": "系统提示词"
    },
    {
      "role": "user",
      "content": "用户输入"
    }
  ],
  "temperature": 0.7,
  "max_tokens": 2000
}
```

**响应处理**:
1. 提取 AI 返回的内容
2. 解析 JSON 格式的食谱数据
3. 添加唯一 ID 和时间戳
4. 检查收藏状态

**错误处理**:
- 401: API Key 无效
- 429: 请求过于频繁
- 500: 服务器错误
- 网络错误: 连接失败

## 数据模型

### Recipe (食谱)

```javascript
{
  id: string,              // 唯一标识
  name: string,            // 菜品名称
  description: string,     // 简短描述
  cuisine: string,         // 菜系
  difficulty: string,      // 难度（简单/中等/困难）
  prepTime: number,        // 准备时间（分钟）
  cookTime: number,        // 烹饪时间（分钟）
  servings: number,        // 份数
  ingredients: [           // 食材列表
    {
      name: string,        // 食材名
      amount: string       // 用量
    }
  ],
  steps: string[],         // 步骤列表
  tips: string[],          // 小贴士
  nutrition: {             // 营养信息
    calories: string,      // 卡路里
    protein: string,       // 蛋白质
    carbs: string,         // 碳水化合物
    fat: string            // 脂肪
  },
  createdAt: string,       // 创建时间（ISO 8601）
  isFavorite: boolean      // 是否收藏
}
```

## 性能优化

### 1. 代码分割

使用 Vite 的动态导入实现路由级代码分割。

### 2. 组件懒加载

按需加载非关键组件。

### 3. 响应式计算

使用 `computed` 缓存计算结果，避免重复计算。

### 4. 防抖/节流

对频繁触发的事件（如搜索）应用防抖。

### 5. 虚拟滚动

如果食谱列表很长，可以考虑实现虚拟滚动。

## 安全考虑

### 1. API Key 安全

- 不在代码中硬编码 API Key
- 使用 LocalStorage 存储（仅限个人使用）
- 提醒用户不要在公共设备使用

### 2. XSS 防护

- Vue 3 默认转义 HTML
- 避免使用 `v-html`

### 3. 数据验证

- 验证用户输入
- 验证 API 响应格式

## 未来扩展

### 短期

1. 添加食谱分享功能
2. 支持自定义食谱
3. 添加营养分析图表
4. 支持多语言

### 中期

1. 用户账号系统（需要后端）
2. 云端同步收藏
3. 社区评论功能
4. 食谱评分系统

### 长期

1. 移动 App（使用 Capacitor）
2. 智能推荐算法
3. 图片识别食材
4. 语音输入支持

## 开发规范

### 命名规范

- 组件：PascalCase（如 `RecipeCard.vue`）
- 函数：camelCase（如 `generateRecipe`）
- 常量：UPPER_SNAKE_CASE（如 `API_KEY`）
- 文件夹：kebab-case（如 `recipe-card`）

### 代码风格

- 使用 ESLint 和 Prettier
- 遵循 Vue 3 风格指南
- 添加必要的注释

### Git 提交规范

使用约定式提交（Conventional Commits）：
- `feat`: 新功能
- `fix`: 修复 bug
- `docs`: 文档更新
- `style`: 代码格式调整
- `refactor`: 代码重构
- `test`: 测试相关
- `chore`: 构建/工具链更新

## 测试策略

### 单元测试

- 使用 Vitest
- 测试工具函数
- 测试 Composables

### 组件测试

- 使用 Vue Test Utils
- 测试组件渲染
- 测试用户交互

### E2E 测试

- 使用 Playwright
- 测试关键用户流程

## 部署

### 静态托管

推荐平台：
- Vercel
- Netlify
- GitHub Pages
- Cloudflare Pages

### 构建命令

```bash
npm run build
```

### 环境变量

生产环境需要配置：
- VITE_DEEPSEEK_API_KEY（可选，建议用户自行输入）

## 维护指南

### 更新依赖

```bash
npm update
```

### 检查安全漏洞

```bash
npm audit
```

### 性能分析

使用 Vue DevTools 和 Chrome DevTools 分析性能。

---

**文档版本**: 1.0
**最后更新**: 2026-01-29
**维护者**: 项目团队
