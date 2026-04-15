import React, { useState, useEffect, useRef } from "react";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Image from "@tiptap/extension-image";
import Mention from "@tiptap/extension-mention";
import Placeholder from "@tiptap/extension-placeholder";
import { Toolbar } from "./components/Toolbar";
import { TemplateModal } from "./components/TemplateModal";
import { TemplatePlaceholder } from "./extensions/TemplatePlaceholder";
import { TabNavigation } from "./extensions/TabNavigation";
import suggestion from "./extensions/suggestion";

const STORAGE_KEY = "rich_editor_content";

export default function RichTextEditor() {
  const [isTemplateModalOpen, setIsTemplateModalOpen] = useState(false);
  const [saveStatus, setSaveStatus] = useState("已保存");
  const saveTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const editor = useEditor({
    extensions: [
      StarterKit,
      Placeholder.configure({
        placeholder: '输入正文，或者输入 "@" 提及他人...',
      }),
      Mention.configure({
        HTMLAttributes: {
          class: "bg-blue-100 text-blue-800 rounded px-1.5 py-0.5 font-medium",
        },
        suggestion,
      }),
      Image.configure({
        inline: true,
        allowBase64: true,
      }),
      TemplatePlaceholder,
      TabNavigation,
    ],
    content: "",
    editorProps: {
      attributes: {
        class:
          "prose prose-sm sm:prose-base max-w-none focus:outline-none min-h-[400px] p-6",
      },
    },
    onUpdate: ({ editor }) => {
      setSaveStatus("保存中...");

      if (saveTimeoutRef.current) {
        clearTimeout(saveTimeoutRef.current);
      }

      saveTimeoutRef.current = setTimeout(() => {
        const json = editor.getJSON();
        localStorage.setItem(STORAGE_KEY, JSON.stringify(json));
        setSaveStatus("已保存");
      }, 1000);
    },
  });

  useEffect(() => {
    if (editor) {
      const savedContent = localStorage.getItem(STORAGE_KEY);
      if (savedContent) {
        try {
          editor.commands.setContent(JSON.parse(savedContent));
        } catch (e) {
          console.error("Failed to parse saved content", e);
        }
      }
    }
  }, [editor]);

  const handleInsertTemplate = (template: any) => {
    if (editor) {
      const from = editor.state.selection.from;
      editor.chain().focus().insertContent(template.content).run();

      // Auto-focus on first placeholder in the inserted template
      setTimeout(() => {
        const state = editor.state;
        let firstPlaceholderPos = -1;
        state.doc.nodesBetween(from, state.doc.content.size, (node, pos) => {
          if (
            node.type.name === "templatePlaceholder" &&
            firstPlaceholderPos === -1
          ) {
            firstPlaceholderPos = pos;
            return false;
          }
        });

        if (firstPlaceholderPos !== -1) {
          editor.commands.setNodeSelection(firstPlaceholderPos);
        }
      }, 50);
    }
  };

  const handleExport = () => {
    if (editor) {
      const html = editor.getHTML();
      const blob = new Blob([html], { type: "text/html" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "document.html";
      a.click();
      URL.revokeObjectURL(url);
    }
  };

  if (!editor) {
    return null;
  }

  return (
    <div className="flex flex-col h-full bg-gray-50 p-4 sm:p-8">
      <div className="max-w-4xl w-full mx-auto bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden flex flex-col">
        <Toolbar
          editor={editor}
          onOpenTemplateModal={() => setIsTemplateModalOpen(true)}
        />

        <div className="flex-grow overflow-y-auto">
          <EditorContent editor={editor} />
        </div>

        <div className="bg-gray-50 border-t border-gray-200 px-4 py-2 flex items-center justify-between text-xs text-gray-500">
          <div className="flex items-center gap-4">
            <span>{saveStatus}</span>
            <span>
              字数:{" "}
              {editor.storage.characterCount?.characters() ||
                editor.getText().length}
            </span>
          </div>

          <div className="flex items-center gap-4">
            <span className="hidden sm:inline">
              提示: 输入 @ 提及他人，按 Tab 切换占位符
            </span>
            <button
              onClick={handleExport}
              className="text-blue-600 hover:text-blue-800 transition-colors font-medium"
            >
              导出 HTML
            </button>
          </div>
        </div>
      </div>

      <TemplateModal
        isOpen={isTemplateModalOpen}
        onClose={() => setIsTemplateModalOpen(false)}
        onSelect={handleInsertTemplate}
      />
    </div>
  );
}
