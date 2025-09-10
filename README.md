# AI 简历生成器 | Resume Generator

这是一个基于 Vue3 + Vite + ElementUI Plus 的 AI 简历生成器，支持表单填写、AI 优化、实时预览和多格式导出功能。

## 主要功能

### ✨ 核心特性
- 📝 **表单化简历编辑** - 支持个人信息、教育经历、工作经历等字段填写
- 🎲 **随机示例数据** - 一键填充示例数据，快速体验功能
- 👁️ **实时预览** - 左侧编辑，右侧实时显示简历效果
- 🤖 **AI 智能优化** - 集成 OpenAI 兼容 API，AI 优化简历内容和格式
- 📄 **多格式导出** - 支持 PDF 和 DOCX 格式导出
- 📱 **响应式设计** - 适配不同屏幕尺寸

### 🛠️ 技术栈
- **前端框架**: Vue 3 (Composition API)
- **构建工具**: Vite
- **UI 组件库**: ElementUI Plus
- **开发语言**: TypeScript
- **样式**: CSS3 + Scoped Styles
- **AI 集成**: OpenAI Compatible API
- **导出功能**: html2canvas + jsPDF

## 快速开始

### 环境要求
- Node.js 20.19+ 或 22.12+ (当前使用 20.18.3 有警告但可运行)
- npm 或 yarn 包管理器

### 项目安装

```sh
# 安装依赖
npm install
```

### 开发环境

```sh
# 启动开发服务器
npm run dev
```
访问 http://localhost:5173 查看应用

### 生产构建

```sh
# 类型检查、编译和压缩
npm run build
```

### 代码检查

```sh
# ESLint 检查
npm run lint
```

## 开发环境配置

### 推荐 IDE 设置
[VSCode](https://code.visualstudio.com/) + [Volar](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (请禁用 Vetur)

### TypeScript 支持
TypeScript 默认无法处理 `.vue` 导入的类型信息，我们使用 `vue-tsc` 替代 `tsc` 进行类型检查。在编辑器中需要 [Volar](https://marketplace.visualstudio.com/items?itemName=Vue.volar) 来让 TypeScript 语言服务识别 `.vue` 类型。

### 自定义配置
参考 [Vite 配置文档](https://vite.dev/config/)

## 详细使用指南

### 1. 基本信息填写
在左侧表单中依次填写：
- **个人信息**: 姓名、出生日期、联系方式、地址
- **照片上传**: 支持图片文件上传（限制2MB以内）
- **教育经历**: 可添加多条教育记录
- **工作经历**: 可添加多条工作经验
- **自我评价**: 个人技能和优势描述

### 2. 随机示例数据
点击「随机填充示例」按钮可以快速填入示例数据，便于测试和体验功能。

### 3. AI 智能优化
1. 填写基本简历信息后，点击「AI 优化简历」
2. 输入 API 配置信息，格式：`baseURL,apiKey,model`
   ```
   示例：https://api.openai.com/v1,your-api-key,gpt-3.5-turbo
   ```
3. 等待 AI 生成优化后的简历
4. 在右侧预览区可切换查看「表单预览」和「AI优化版」

### 4. 导出功能
- **导出 PDF**: 使用 html2canvas + jsPDF 将预览内容转换为 PDF
- **导出 DOCX**: 将 HTML 内容转换为 Word 文档格式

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

## API 配置说明

### OpenAI 兼容 API
项目支持所有 OpenAI 兼容的 API 接口，包括：
- OpenAI 官方 API
- Azure OpenAI
- 其他兼容 OpenAI 格式的 API 服务

配置格式：
- **baseURL**: API 基础地址
- **apiKey**: API 密钥
- **model**: 使用的模型名称

### 示例配置
```javascript
// OpenAI 官方
baseURL: "https://api.openai.com/v1"
apiKey: "your-openai-api-key"
model: "gpt-3.5-turbo"

// 其他兼容服务
baseURL: "https://your-api-service.com/v1"
apiKey: "your-api-key"
model: "your-model-name"
```

## 注意事项

### 🔐 安全提醒
- API 密钥通过前端输入，请注意保护隐私
- 建议在生产环境中将 API 配置移至服务端
- 不要在代码中硬编码真实的 API 密钥

### 🛠️ 开发建议
- 目前使用客户端方案进行 PDF 导出，样式复原度较高
- DOCX 导出功能有限，建议先导出 PDF 再转换
- AI 功能需要有效的 API 配置才能使用

### ⚠️ 已知问题
- Node.js 版本警告（20.18.3 < 20.19+）但不影响功能
- 构建后 chunk 较大，可考虑代码分割优化
- PDF 导出依赖客户端截图，复杂布局可能有细微差异

## 功能扩展建议

### 🚀 后续优化方向
1. **服务端集成**: 将 AI 和导出功能移至服务端
2. **模板系统**: 支持多种简历模板选择
3. **数据存储**: 添加本地存储或云端保存功能
4. **批量导出**: 支持批量生成多份简历
5. **国际化**: 支持多语言切换
6. **打印优化**: 改进打印样式和分页逻辑

### 🔧 技术优化
1. **代码分割**: 减少首次加载资源大小
2. **PWA 支持**: 离线使用能力
3. **性能优化**: 大文件处理和内存管理
4. **测试覆盖**: 添加单元测试和集成测试

## 贡献指南

欢迎提交 Issue 和 Pull Request 来改进项目！

## 许可证

MIT License
