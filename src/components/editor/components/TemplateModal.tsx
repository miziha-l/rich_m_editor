import React from 'react'
import { Dialog } from '@headlessui/react'
import { X } from 'lucide-react'

interface TemplateModalProps {
  isOpen: boolean
  onClose: () => void
  onSelect: (template: any) => void
}

const TEMPLATES = [
  {
    id: '1',
    title: '会议纪要',
    content: '<p>会议主题：<span data-type="template-placeholder" data-id="p1" data-name="会议主题"></span></p><p>参会人员：<span data-type="template-placeholder" data-id="p2" data-name="参会人员"></span></p><p>会议时间：<span data-type="template-placeholder" data-id="p3" data-name="会议时间"></span></p><p>会议地点：<span data-type="template-placeholder" data-id="p4" data-name="会议地点"></span></p><h3>会议内容</h3><p><span data-type="template-placeholder" data-id="p5" data-name="会议内容"></span></p><h3>待办事项</h3><ul><li><p><span data-type="template-placeholder" data-id="p6" data-name="待办事项1"></span></p></li></ul>',
    preview: '包含主题、人员、时间、地点、内容和待办事项的会议纪要模板。',
  },
  {
    id: '2',
    title: '项目周报',
    content: '<h3>本周工作总结</h3><p><span data-type="template-placeholder" data-id="w1" data-name="工作总结"></span></p><h3>下周工作计划</h3><p><span data-type="template-placeholder" data-id="w2" data-name="工作计划"></span></p><h3>遇到的问题</h3><p><span data-type="template-placeholder" data-id="w3" data-name="遇到的问题"></span></p>',
    preview: '标准的项目周报模板，包含本周总结、下周计划和问题反馈。',
  },
  {
    id: '3',
    title: '请假申请',
    content: '<p>申请人：<span data-type="template-placeholder" data-id="l1" data-name="申请人姓名"></span></p><p>请假类型：<span data-type="template-placeholder" data-id="l2" data-name="请假类型（事假/病假/年假等）"></span></p><p>开始时间：<span data-type="template-placeholder" data-id="l3" data-name="开始时间"></span></p><p>结束时间：<span data-type="template-placeholder" data-id="l4" data-name="结束时间"></span></p><p>请假事由：</p><p><span data-type="template-placeholder" data-id="l5" data-name="请假事由详细说明"></span></p>',
    preview: '规范的请假申请格式，包含申请人、类型、时间和事由。',
  },
]

export function TemplateModal({ isOpen, onClose, onSelect }: TemplateModalProps) {
  return (
    <Dialog open={isOpen} onClose={onClose} className="relative z-50">
      <div className="fixed inset-0 bg-black/30" aria-hidden="true" />

      <div className="fixed inset-0 flex items-center justify-center p-4">
        <Dialog.Panel className="mx-auto max-w-md w-full bg-white rounded-xl shadow-xl overflow-hidden">
          <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
            <Dialog.Title className="text-lg font-medium text-gray-900">选择模板</Dialog.Title>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-500 transition-colors"
            >
              <X size={20} />
            </button>
          </div>

          <div className="p-4 max-h-[60vh] overflow-y-auto space-y-3">
            {TEMPLATES.map((template) => (
              <div
                key={template.id}
                onClick={() => {
                  onSelect(template)
                  onClose()
                }}
                className="p-4 border border-gray-200 rounded-lg cursor-pointer hover:border-blue-500 hover:shadow-md transition-all group"
              >
                <h4 className="font-medium text-gray-900 group-hover:text-blue-600 mb-1">
                  {template.title}
                </h4>
                <p className="text-sm text-gray-500">{template.preview}</p>
              </div>
            ))}
          </div>
        </Dialog.Panel>
      </div>
    </Dialog>
  )
}
