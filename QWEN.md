# Qwen Code 上下文：AI 简历生成器

## 项目概述

这是一个基于 Vue3 + Vite + ElementUI Plus 的 AI 简历生成器，支持表单填写、AI 优化、实时预览和多格式导出功能。

### 核心特性

- 📝 **表单化简历编辑** - 支持个人信息、教育经历、工作经历等字段填写
- 🎲 **随机示例数据** - 一键填充示例数据，快速体验功能
- 👁️ **实时预览** - 左侧编辑，右侧实时显示简历效果
- 🤖 **AI 智能优化** - 集成 OpenAI 兼容 API，AI 优化简历内容和格式
- 📄 **多格式导出** - 支持 PDF 和 HTML 格式导出（计划支持 DOCX）
- 📱 **响应式设计** - 适配不同屏幕尺寸

### 技术栈

- **前端框架**: Vue 3 (Composition API)
- **构建工具**: Vite
- **UI 组件库**: ElementUI Plus
- **开发语言**: TypeScript
- **样式**: CSS3 + Scoped Styles
- **AI 集成**: OpenAI Compatible API
- **导出功能**: html2canvas + jsPDF

## 项目结构

```
resume-generator/
├── src/
│   ├── components/
│   │   └── ResumeGenerator.vue    # 主要组件
│   ├── services/
│   │   ├── aiService.ts          # AI 服务接口
│   │   └── exportService.ts      # 导出功能服务
│   ├── App.vue                   # 根组件
│   └── main.ts                   # 应用入口
├── public/                       # 静态资源
└── package.json                  # 依赖配置
```

## 开发环境配置

### 环境要求

- Node.js 20.19+ 或 22.12+ (当前使用 20.18.3 有警告但可运行)
- npm 或 yarn 包管理器

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

访问 http://localhost:5173 查看应用

### 生产构建

```bash
npm run build
```

### 代码检查

```bash
npm run lint
```

## 核心功能实现

### 1. 简历表单编辑 (ResumeGenerator.vue)

- 使用 Element Plus 组件构建响应式表单
- 支持动态添加/删除教育经历和工作经历
- 照片上传与预览功能
- 表单数据使用 Vue 3 的 `reactive` 进行状态管理

### 2. 实时预览

- 使用 Vue 3 的 `computed` 属性动态生成简历 HTML
- 左右分栏布局，实时同步显示表单内容

### 3. AI 优化功能

- 通过 `aiService.ts` 与 OpenAI 兼容 API 交互
- 支持自定义 AI 提示词配置（API地址、密钥、模型）
- 支持简历风格和主题颜色定制
- AI 生成的 HTML 内容会显示在预览区域

### 4. 导出功能

- 使用 `exportService.ts` 实现 PDF 和 HTML 导出
- PDF 导出基于 html2canvas + jsPDF
- HTML 导出生成完整的 HTML 页面文件

## API 配置说明

项目支持所有 OpenAI 兼容的 API 接口，包括：

- OpenAI 官方 API
- Azure OpenAI
- 其他兼容 OpenAI 格式的 API 服务

配置格式：

- **baseURL**: API 基础地址
- **apiKey**: API 密钥
- **model**: 使用的模型名称

## 开发约定

- 使用 TypeScript 进行类型安全开发
- 使用 Vue 3 Composition API
- 遵循 Element Plus 组件库的样式规范
- 使用 ESLint 进行代码风格检查
- 组件化开发，保持代码结构清晰
- 简历样式优化使用 scoped CSS 防止样式污染
