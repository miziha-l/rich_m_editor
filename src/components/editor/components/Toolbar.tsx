import React from "react";
import { Editor } from "@tiptap/react";
import {
  Bold,
  Italic,
  Strikethrough,
  List,
  ListOrdered,
  Quote,
  Heading1,
  Heading2,
  FileText,
  Image as ImageIcon,
} from "lucide-react";

interface ToolbarProps {
  editor: Editor;
  onOpenTemplateModal: () => void;
}

export function Toolbar({ editor, onOpenTemplateModal }: ToolbarProps) {
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  if (!editor) {
    return null;
  }

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        editor.chain().focus().setImage({ src: result }).run();
      };
      reader.readAsDataURL(file);
    }
    // Reset the input so the same file can be selected again if needed
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const triggerImageUpload = () => {
    fileInputRef.current?.click();
  };

  const toggleBold = () => editor.chain().focus().toggleBold().run();
  const toggleItalic = () => editor.chain().focus().toggleItalic().run();
  const toggleStrike = () => editor.chain().focus().toggleStrike().run();
  const toggleHeading1 = () =>
    editor.chain().focus().toggleHeading({ level: 1 }).run();
  const toggleHeading2 = () =>
    editor.chain().focus().toggleHeading({ level: 2 }).run();
  const toggleBulletList = () =>
    editor.chain().focus().toggleBulletList().run();
  const toggleOrderedList = () =>
    editor.chain().focus().toggleOrderedList().run();
  const toggleBlockquote = () =>
    editor.chain().focus().toggleBlockquote().run();

  return (
    <div className="flex flex-wrap items-center gap-1 p-2 bg-white border-b border-gray-200 sticky top-0 z-10">
      <div className="flex items-center gap-1 mr-4 border-r border-gray-200 pr-4">
        <button
          onClick={toggleHeading1}
          className={`p-2 rounded hover:bg-gray-100 transition-colors ${
            editor.isActive("heading", { level: 1 })
              ? "bg-gray-100 text-blue-600"
              : "text-gray-700"
          }`}
          title="标题 1"
        >
          <Heading1 size={18} />
        </button>
        <button
          onClick={toggleHeading2}
          className={`p-2 rounded hover:bg-gray-100 transition-colors ${
            editor.isActive("heading", { level: 2 })
              ? "bg-gray-100 text-blue-600"
              : "text-gray-700"
          }`}
          title="标题 2"
        >
          <Heading2 size={18} />
        </button>
      </div>

      <div className="flex items-center gap-1 mr-4 border-r border-gray-200 pr-4">
        <button
          onClick={toggleBold}
          className={`p-2 rounded hover:bg-gray-100 transition-colors ${
            editor.isActive("bold")
              ? "bg-gray-100 text-blue-600"
              : "text-gray-700"
          }`}
          title="加粗"
        >
          <Bold size={18} />
        </button>
        <button
          onClick={toggleItalic}
          className={`p-2 rounded hover:bg-gray-100 transition-colors ${
            editor.isActive("italic")
              ? "bg-gray-100 text-blue-600"
              : "text-gray-700"
          }`}
          title="斜体"
        >
          <Italic size={18} />
        </button>
        <button
          onClick={toggleStrike}
          className={`p-2 rounded hover:bg-gray-100 transition-colors ${
            editor.isActive("strike")
              ? "bg-gray-100 text-blue-600"
              : "text-gray-700"
          }`}
          title="删除线"
        >
          <Strikethrough size={18} />
        </button>
      </div>

      <div className="flex items-center gap-1 mr-4 border-r border-gray-200 pr-4">
        <button
          onClick={toggleBulletList}
          className={`p-2 rounded hover:bg-gray-100 transition-colors ${
            editor.isActive("bulletList")
              ? "bg-gray-100 text-blue-600"
              : "text-gray-700"
          }`}
          title="无序列表"
        >
          <List size={18} />
        </button>
        <button
          onClick={toggleOrderedList}
          className={`p-2 rounded hover:bg-gray-100 transition-colors ${
            editor.isActive("orderedList")
              ? "bg-gray-100 text-blue-600"
              : "text-gray-700"
          }`}
          title="有序列表"
        >
          <ListOrdered size={18} />
        </button>
        <button
          onClick={toggleBlockquote}
          className={`p-2 rounded hover:bg-gray-100 transition-colors ${
            editor.isActive("blockquote")
              ? "bg-gray-100 text-blue-600"
              : "text-gray-700"
          }`}
          title="引用"
        >
          <Quote size={18} />
        </button>
      </div>

      <div className="flex items-center gap-1 mr-4 border-r border-gray-200 pr-4">
        <button
          onClick={triggerImageUpload}
          className="p-2 rounded hover:bg-gray-100 transition-colors text-gray-700"
          title="插入图片"
        >
          <ImageIcon size={18} />
        </button>
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleImageUpload}
          accept="image/*"
          className="hidden"
          title="选择图片文件"
        />
      </div>

      <div className="flex-grow"></div>

      <button
        onClick={onOpenTemplateModal}
        className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-blue-700 bg-blue-50 rounded-md hover:bg-blue-100 transition-colors"
      >
        <FileText size={16} />
        插入模板
      </button>
    </div>
  );
}
