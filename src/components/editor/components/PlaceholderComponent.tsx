import React from 'react'
import { NodeViewWrapper, NodeViewProps } from '@tiptap/react'

export default function PlaceholderComponent({ node, selected }: NodeViewProps) {
  return (
    <NodeViewWrapper className={`inline-block ${selected ? 'ProseMirror-selectednode' : ''}`}>
      <span
        className={`inline-block px-1.5 py-0.5 mx-0.5 rounded text-sm bg-yellow-100 text-gray-500 cursor-pointer select-none transition-colors ${
          selected ? 'ring-2 ring-blue-500 bg-yellow-200 text-gray-700' : 'hover:bg-yellow-200'
        }`}
      >
        {node.attrs.name}
      </span>
    </NodeViewWrapper>
  )
}
