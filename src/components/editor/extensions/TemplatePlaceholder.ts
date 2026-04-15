import { mergeAttributes, Node } from '@tiptap/core'
import { ReactNodeViewRenderer } from '@tiptap/react'
import { Plugin, PluginKey, NodeSelection } from '@tiptap/pm/state'
import PlaceholderComponent from '../components/PlaceholderComponent'

export interface TemplatePlaceholderOptions {
  HTMLAttributes: Record<string, any>,
}

declare module '@tiptap/core' {
  interface Commands<ReturnType> {
    templatePlaceholder: {
      insertTemplatePlaceholder: (options: { id: string; name: string }) => ReturnType,
    }
  }
}

export const TemplatePlaceholder = Node.create<TemplatePlaceholderOptions>({
  name: 'templatePlaceholder',
  group: 'inline',
  inline: true,
  selectable: true,
  atom: true,

  addOptions() {
    return {
      HTMLAttributes: {},
    }
  },

  addAttributes() {
    return {
      id: {
        default: null,
        parseHTML: element => element.getAttribute('data-id'),
        renderHTML: attributes => {
          if (!attributes.id) return {}
          return { 'data-id': attributes.id }
        }
      },
      name: {
        default: null,
        parseHTML: element => element.getAttribute('data-name'),
        renderHTML: attributes => {
          if (!attributes.name) return {}
          return { 'data-name': attributes.name }
        }
      },
    }
  },

  parseHTML() {
    return [
      {
        tag: 'span[data-type="template-placeholder"]',
      },
    ]
  },

  renderHTML({ HTMLAttributes, node }) {
    return [
      'span', 
      mergeAttributes(this.options.HTMLAttributes, HTMLAttributes, { 
        'data-type': 'template-placeholder',
        class: 'template-placeholder-export'
      }),
      `{{${node.attrs.name}}}`
    ]
  },

  addNodeView() {
    return ReactNodeViewRenderer(PlaceholderComponent)
  },

  addCommands() {
    return {
      insertTemplatePlaceholder:
        ({ id, name }) =>
        ({ chain }) => {
          return chain()
            .insertContent({
              type: this.name,
              attrs: { id, name },
            })
            .run()
        },
    }
  },

  addKeyboardShortcuts() {
    return {
      // The shortcuts are handled by TabNavigation extension
    }
  },
  
  addProseMirrorPlugins() {
    return [
      new Plugin({
        key: new PluginKey('templatePlaceholderInteraction'),
        props: {
          handleKeyDown: (view, event) => {
            // If a node is selected and user types a regular character
            // Tiptap's NodeSelection normally ignores it or acts weird.
            // We can intercept here to delete the node and insert text.
            if (view.state.selection instanceof NodeSelection) {
              const node = view.state.selection.node
              
              // Handle composition start (IME input like Chinese Pinyin)
              if (node.type.name === 'templatePlaceholder' && (event.key === 'Process' || event.isComposing || event.keyCode === 229)) {
                 const tr = view.state.tr
                 tr.deleteSelection()
                 view.dispatch(tr)
                 // Let the browser handle the IME input on the now empty text selection
                 return false 
              }

              // Handle regular character typing
              if (node.type.name === 'templatePlaceholder' && event.key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey) {
                const tr = view.state.tr
                tr.replaceSelectionWith(view.state.schema.text(event.key))
                view.dispatch(tr)
                return true
              }
            }
            return false
          }
        }
      })
    ]
  }
})
