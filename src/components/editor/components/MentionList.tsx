import React, { forwardRef, useEffect, useImperativeHandle, useState } from 'react'

interface MentionListProps {
  items: { id: string; name: string; avatar: string }[]
  command: (item: { id: string; label: string }) => void
}

export const MentionList = forwardRef((props: MentionListProps, ref) => {
  const [selectedIndex, setSelectedIndex] = useState(0)

  const selectItem = (index: number) => {
    const item = props.items[index]
    if (item) {
      props.command({ id: item.id, label: item.name })
    }
  }

  const upHandler = () => {
    setSelectedIndex((selectedIndex + props.items.length - 1) % props.items.length)
  }

  const downHandler = () => {
    setSelectedIndex((selectedIndex + 1) % props.items.length)
  }

  const enterHandler = () => {
    selectItem(selectedIndex)
  }

  useEffect(() => setSelectedIndex(0), [props.items])

  useImperativeHandle(ref, () => ({
    onKeyDown: ({ event }: { event: KeyboardEvent }) => {
      if (event.key === 'ArrowUp') {
        upHandler()
        return true
      }

      if (event.key === 'ArrowDown') {
        downHandler()
        return true
      }

      if (event.key === 'Enter') {
        enterHandler()
        return true
      }

      return false
    },
  }))

  return (
    <div className="bg-white rounded-lg shadow-lg border border-gray-100 overflow-hidden w-48 max-h-[250px] overflow-y-auto">
      {props.items.length ? (
        props.items.map((item, index) => (
          <button
            className={`w-full flex items-center px-3 py-2 text-sm text-left transition-colors ${
              index === selectedIndex ? 'bg-blue-50 text-blue-700' : 'text-gray-700 hover:bg-gray-50'
            }`}
            key={item.id}
            onClick={() => selectItem(index)}
          >
            <img src={item.avatar} alt={item.name} className="w-6 h-6 rounded-full mr-2 bg-gray-100" />
            {item.name}
          </button>
        ))
      ) : (
        <div className="px-3 py-2 text-sm text-gray-500 text-center">无匹配用户</div>
      )}
    </div>
  )
})

MentionList.displayName = 'MentionList'
