# AI 食谱生成器

一个基于 Vue 3 + Vite + Bootstrap 的纯前端 AI 食谱生成器，使用 DeepSeek API 智能生成美味食谱。

## 功能特性

- 🥗 **食材输入**：支持手动输入和快捷选择常用食材
- 🤖 **AI 智能生成**：基于 DeepSeek AI 生成详细食谱
- 🔍 **筛选功能**：按菜系、难度、烹饪时间等条件筛选
- ❤️ **收藏管理**：收藏喜欢的食谱，本地存储
- 📱 **响应式设计**：支持桌面和移动设备
- 🎨 **美观界面**：使用 Bootstrap 5 构建现代化 UI

## 技术栈

- **前端框架**：Vue 3 (Composition API)
- **构建工具**：Vite
- **UI 框架**：Bootstrap 5
- **图标库**：Bootstrap Icons
- **HTTP 客户端**：Axios
- **AI 服务**：DeepSeek API

## 项目结构

```
shipu/
├── src/
│   ├── api/                    # API 服务
│   │   └── deepseek.js        # DeepSeek API 集成
│   ├── components/             # 组件
│   │   ├── Ingredients/       # 食材相关组件
│   │   │   └── IngredientInput.vue
│   │   ├── Recipe/            # 食谱相关组件
│   │   │   └── RecipeCard.vue
│   │   └── Filters/           # 筛选相关组件
│   │       └── RecipeFilter.vue
│   ├── composables/           # 组合式函数
│   │   ├── useRecipeGenerator.js
│   │   ├── useFavorites.js
│   │   └── useRecipeFilter.js
│   ├── utils/                 # 工具函数
│   │   ├── constants.js       # 常量配置
│   │   └── storage.js         # 本地存储管理
│   ├── views/                 # 页面视图
│   │   └── Home.vue           # 主页
│   ├── App.vue                # 根组件
│   ├── main.js                # 入口文件
│   └── style.css              # 全局样式
├── public/                    # 静态资源
├── index.html                 # HTML 模板
├── vite.config.js            # Vite 配置
└── package.json              # 项目依赖
```

## 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 获取 DeepSeek API Key

1. 访问 [DeepSeek 平台](https://platform.deepseek.com)
2. 注册并登录账号
3. 在控制台创建 API Key

### 3. 启动开发服务器

```bash
npm run dev
```

### 4. 配置 API Key

在应用界面左侧的 "API Key 设置" 区域输入你的 DeepSeek API Key 并保存。

## 使用说明

### 生成食谱

1. 在左侧输入框添加食材（可手动输入或点击常用食材快捷添加）
2. 选择可选的生成选项（菜系、难度、烹饪时间、饮食限制）
3. 点击"生成食谱"按钮
4. 等待 AI 生成完整的食谱信息

### 筛选食谱

1. 使用搜索框按名称搜索食谱
2. 使用下拉菜单按菜系、难度筛选
3. 选择排序方式（最新、最早、名称、烹饪时间）

### 收藏管理

1. 点击食谱卡片右上角的心形图标收藏/取消收藏
2. 切换到"我的收藏"标签查看所有收藏的食谱
3. 收藏数据保存在浏览器本地存储中

## 构建生产版本

```bash
npm run build
```

构建后的文件将输出到 `dist` 目录。

## 预览生产版本

```bash
npm run preview
```

## 核心功能说明

### API 集成 ([src/api/deepseek.js](src/api/deepseek.js))

- 封装了 DeepSeek API 调用逻辑
- 支持自定义生成选项（菜系、难度等）
- 完善的错误处理和响应解析

### 本地存储 ([src/utils/storage.js](src/utils/storage.js))

- API Key 管理
- 收藏食谱管理
- 历史记录管理

### 组合式函数 (Composables)

- `useRecipeGenerator`：食谱生成逻辑
- `useFavorites`：收藏管理逻辑
- `useRecipeFilter`：筛选和排序逻辑

## 注意事项

1. **API Key 安全**：API Key 存储在浏览器本地存储中，请勿在公共设备上使用
2. **API 费用**：DeepSeek API 可能产生费用，请注意使用量
3. **网络要求**：需要稳定的网络连接访问 DeepSeek API
4. **浏览器兼容**：建议使用现代浏览器（Chrome、Firefox、Safari、Edge）

## 开发建议

### 添加新功能

1. 在 `src/components` 创建新组件
2. 在 `src/composables` 添加业务逻辑
3. 在 `src/utils` 添加工具函数
4. 在 `src/views` 集成到页面

### 自定义样式

修改 [src/style.css](src/style.css) 或在组件中使用 scoped 样式。

## 许可证

MIT License

## 贡献

欢迎提交 Issue 和 Pull Request！
