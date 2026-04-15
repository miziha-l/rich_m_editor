# React 丝滑富文本编辑器 (Tiptap based)

这是一个基于 [React](https://reactjs.org/) 和 [Tiptap](https://tiptap.dev/) 构建的高级富文本编辑器项目。它不仅仅提供基础的文字排版功能，还深度定制了一些高阶交互体验，如 **@提及唤起**、**结构化模板插入** 以及 **类似表单填空的占位符 Tab 切换**。

## 🌟 核心特性

- **基础富文本编辑**：支持加粗、斜体、删除线、各种层级标题、无序/有序列表、引用块等。
- **@提及功能 (Mention)**：
  - 在编辑器中输入 `@` 即可唤起用户选择弹窗。
  - 支持键盘（上下键）导航与回车选中。
  - 已完美解决与中文输入法（IME）的按键冲突问题。
- **模板与占位符系统 (Templates & Placeholders)**：
  - 一键插入内置结构化模板（如会议纪要、项目周报等）。
  - 模板中包含特殊的“占位符节点”（如 `{{会议主题}}`）。
  - **极致填空体验**：占位符被渲染为高亮的原子节点。用户可通过按 `Tab` 或 `Shift+Tab` 键，在各个占位符之间快速跳跃光标，并可直接输入文字（支持中文输入法）替换占位符。
- **本地图片插入**：支持通过文件选择器插入本地图片并在编辑器内即时预览（Base64 编码）。
- **自动保存**：编辑内容防丢失，实时同步到 LocalStorage。
- **HTML 导出**：一键将富文本内容导出为干净的 `.html` 文件。

## 🛠 技术栈

- **前端框架**: React 18
- **语言**: TypeScript
- **富文本内核**: Tiptap 2 + ProseMirror
  - `@tiptap/starter-kit`
  - `@tiptap/extension-mention`
  - `@tiptap/extension-placeholder`
  - `@tiptap/extension-image`
- **样式 & UI**: Tailwind CSS 3, Headless UI
- **图标**: Lucide React
- **弹窗引擎**: Tippy.js (用于 @提及列表)

## 🏗 核心架构与原理解析

### 1. 占位符与 Tab 切换 (`TemplatePlaceholder` & `TabNavigation`)
为了实现“按 Tab 键在占位符间跳转”的需求，我们开发了两个紧密配合的自定义 Tiptap 扩展：
- **`TemplatePlaceholder`**: 这是一个自定义的 `Node` 扩展，配置为 `atom: true`（不可分割的原子节点）。它通过 `parseHTML` 识别带有 `data-type="template-placeholder"` 的标签，并使用 `ReactNodeViewRenderer` 将其渲染为带有黄色高亮和蓝框状态的 React 组件。
- **`TabNavigation`**: 这是一个拦截全局键盘事件的扩展。当用户按下 `Tab` 时，它会调用 `doc.nodesBetween` 遍历整个 ProseMirror 文档树 (AST)，找到下一个类型为 `templatePlaceholder` 的节点，并使用 `NodeSelection` 将其整体选中。
- **输入法冲突处理**: 为了在 `NodeSelection` 状态下能顺畅使用中文输入法覆盖占位符，我们在扩展中注入了 ProseMirror 底层的 `Plugin`，专门监听 `isComposing` 和 `Process` 键盘事件，在输入法起效瞬间自动删除占位符节点，腾出空间。

### 2. 模板插入机制
模板的本质是一段包含特殊 HTML 标记的字符串。
当我们调用 `editor.commands.insertContent(template.content)` 时，Tiptap 会充当“解析器”，自动将 HTML 字符串转换为底层的 JSON 树，并根据扩展的 `parseHTML` 规则将特殊的 `<span>` 标签转换为我们的 `TemplatePlaceholder` 节点，最终渲染出丰富的 UI。

## 🚀 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 启动开发服务器

```bash
npm run dev
```

### 3. 构建生产版本

```bash
npm run build
```

## 📁 目录结构摘要

```text
src/
├── components/
│   └── editor/
│       ├── components/           # 编辑器 UI 组件
│       │   ├── MentionList.tsx   # @提及下拉列表
│       │   ├── PlaceholderComponent.tsx # 占位符 React 渲染器
│       │   ├── TemplateModal.tsx # 模板选择弹窗
│       │   └── Toolbar.tsx       # 顶部工具栏
│       ├── extensions/           # Tiptap 自定义扩展
│       │   ├── TabNavigation.ts  # Tab 寻路逻辑
│       │   ├── TemplatePlaceholder.ts # 占位符节点定义与键盘拦截
│       │   └── suggestion.ts     # @提及触发逻辑与输入法兼容处理
│       └── RichTextEditor.tsx    # 编辑器主入口文件
├── App.tsx                       # 应用根组件
└── main.tsx
```