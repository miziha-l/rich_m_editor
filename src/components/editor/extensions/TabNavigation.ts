import { Extension } from '@tiptap/core'
import { NodeSelection } from '@tiptap/pm/state'

declare module '@tiptap/core' {
  interface Commands<ReturnType> {
    tabNavigation: {
      keyboardShortcutTab: (dir: 1 | -1) => ReturnType,
    }
  }
}

export const TabNavigation = Extension.create({
  name: 'tabNavigation',

  addCommands() {
    return {
      keyboardShortcutTab:
        (dir) =>
        ({ state, dispatch, tr, editor }) => {
          const { selection, doc } = state
          
          let nextPos = -1
          
          if (dir === 1) {
            // Find next placeholder
            doc.nodesBetween(selection.to, doc.content.size, (node, pos) => {
              if (node.type.name === 'templatePlaceholder' && nextPos === -1) {
                // If the selection is exactly on this node, we should find the NEXT one
                if (pos > selection.from) {
                  nextPos = pos
                  return false
                }
              }
            })
            
            // If not found after cursor, wrap around to beginning
            if (nextPos === -1) {
              doc.nodesBetween(0, selection.from, (node, pos) => {
                if (node.type.name === 'templatePlaceholder' && nextPos === -1) {
                  nextPos = pos
                  return false
                }
              })
            }
          } else {
            // Find previous placeholder
            let prevNodes: { pos: number }[] = []
            doc.nodesBetween(0, selection.from, (node, pos) => {
              if (node.type.name === 'templatePlaceholder') {
                if (pos < selection.from) {
                  prevNodes.push({ pos })
                }
              }
            })
            
            if (prevNodes.length > 0) {
              nextPos = prevNodes[prevNodes.length - 1].pos
            } else {
              // Wrap around to end
              doc.nodesBetween(selection.to, doc.content.size, (node, pos) => {
                if (node.type.name === 'templatePlaceholder') {
                  prevNodes.push({ pos })
                }
              })
              if (prevNodes.length > 0) {
                nextPos = prevNodes[prevNodes.length - 1].pos
              }
            }
          }

          if (nextPos !== -1) {
            if (dispatch) {
              const nodeSelection = NodeSelection.create(tr.doc, nextPos)
              tr.setSelection(nodeSelection)
              dispatch(tr)
              
              // Essential for some browsers to register the focus on the NodeSelection
              // so that the very first keystroke replaces the node instead of doing nothing.
              requestAnimationFrame(() => {
                editor.view.focus()
              })
              
              editor.commands.scrollIntoView()
            }
            return true
          }
          
          return false
        },
    }
  },
  
  addKeyboardShortcuts() {
    return {
      Tab: () => this.editor.commands.keyboardShortcutTab(1),
      'Shift-Tab': () => this.editor.commands.keyboardShortcutTab(-1),
    }
  },
})
