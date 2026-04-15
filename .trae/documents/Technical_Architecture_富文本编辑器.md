# 富文本编辑器技术架构文档

## 1. 架构设计

```mermaid
graph TD
    A[User Browser] --> B[React Frontend Application]
    B --> C[Tiptap Editor Core]
    C --> D[ProseMirror]
    B --> E[Local Storage]
    
    subgraph "Frontend Layer"
        B
        C
        D
    end
    
    subgraph "Storage Layer"
        E
    end
```

## 2. 技术描述

- **Frontend**: React@18 + TypeScript + TailwindCSS@3 + Vite
- **Editor Core**: Tiptap@2 + ProseMirror
- **Extensions**: 
  - @tiptap/extension-mention（@提及功能）
  - @tiptap/extension-placeholder（占位符功能）
  - @tiptap/starter-kit（基础编辑功能）
- **UI Components**: Headless UI + Lucide React
- **State Management**: React Hooks (useState, useCallback, useRef)
- **Initialization Tool**: vite-init
- **Backend**: None（纯前端实现，数据存储于LocalStorage）

## 3. 路由定义

| Route | Purpose |
|-------|---------|
| / | 编辑器主页面，包含完整的富文本编辑功能 |

## 4. 核心类型定义

### 4.1 提及用户类型

```typescript
interface MentionUser {
  id: string;
  name: string;
  avatar?: string;
}
```

### 4.2 模板类型

```typescript
interface Template {
  id: string;
  title: string;
  content: string;
  placeholders: Placeholder[];
}

interface Placeholder {
  id: string;
  name: string;
  defaultValue?: string;
}
```

### 4.3 编辑器状态类型

```typescript
interface EditorState {
  content: string;
  lastSaved: Date | null;
}
```

## 5. 组件架构图

```mermaid
graph TD
    A[App] --> B[RichTextEditor]
    B --> C[Toolbar]
    B --> D[EditorContent]
    B --> E[MentionPopup]
    B --> F[TemplateModal]
    B --> G[PlaceholderManager]
    
    C --> C1[FormatButtons]
    C --> C2[TemplateButton]
    
    D --> D1[TiptapEditor]
    
    E --> E1[UserList]
    E --> E2[SearchInput]
    
    F --> F1[TemplateList]
    F --> F2[TemplatePreview]
    
    G --> G1[PlaceholderNode]
    G --> G2[TabNavigation]
```

## 6. 数据模型

### 6.1 本地存储结构

```typescript
// LocalStorage Keys
const STORAGE_KEYS = {
  EDITOR_CONTENT: 'rich_editor_content',
  CUSTOM_TEMPLATES: 'rich_editor_templates',
};
```

### 6.2 编辑器文档结构（JSON）

```json
{
  "type": "doc",
  "content": [
    {
      "type": "paragraph",
      "content": [
        {
          "type": "text",
          "text": "这是一段普通文本"
        },
        {
          "type": "mention",
          "attrs": {
            "id": "user-1",
            "label": "张三"
          }
        },
        {
          "type": "text",
          "text": " 继续编辑"
        }
      ]
    },
    {
      "type": "paragraph",
      "content": [
        {
          "type": "text",
          "text": "模板内容："
        },
        {
          "type": "placeholder",
          "attrs": {
            "id": "placeholder-1",
            "name": "姓名"
          }
        },
        {
          "type": "text",
          "text": " 于 "
        },
        {
          "type": "placeholder",
          "attrs": {
            "id": "placeholder-2",
            "name": "日期"
          }
        }
      ]
    }
  ]
}
```

## 7. 核心功能实现要点

### 7.1 @提及功能

- 使用 Tiptap 的 Mention 扩展
- 自定义 suggestion 配置，监听 "@" 字符触发
- 使用 tippy.js 渲染提及选择弹窗
- 支持键盘导航（上下箭头选择，回车确认）

### 7.2 模板与占位符功能

- 自定义 Placeholder 节点扩展
- 占位符渲染为可交互的 span 元素
- 实现 TabNavigation 插件管理光标跳转
- 占位符填充后自动转换为普通文本

### 7.3 键盘交互

- Tab: 跳转到下一个占位符
- Shift+Tab: 跳转到上一个占位符
- ESC: 关闭弹窗
- Enter: 确认选择

## 8. 依赖列表

```json
{
  "dependencies": {
    "@tiptap/core": "^2.0.0",
    "@tiptap/react": "^2.0.0",
    "@tiptap/starter-kit": "^2.0.0",
    "@tiptap/extension-mention": "^2.0.0",
    "@tiptap/suggestion": "^2.0.0",
    "tippy.js": "^6.3.7",
    "lucide-react": "latest",
    "@headlessui/react": "^1.7.0"
  }
}
```

