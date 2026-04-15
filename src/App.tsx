import React from 'react'
import RichTextEditor from './components/editor/RichTextEditor'

function App() {
  return (
    <div className="h-screen w-full bg-gray-50">
      <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center text-white font-bold text-xl">
            T
          </div>
          <h1 className="text-xl font-semibold text-gray-900">Trae 富文本编辑器</h1>
        </div>
      </header>
      
      <main className="h-[calc(100vh-73px)]">
        <RichTextEditor />
      </main>
    </div>
  )
}

export default App
