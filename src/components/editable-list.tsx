// src/components/editable-list.tsx
'use client'

import { useState } from 'react'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { Trash2, Link } from 'lucide-react'

export type EditableItem = {
  id: number
  text: string
  url?: string
}

type EditableListProps = {
  items: EditableItem[]
  setItems: (items: EditableItem[]) => void
}

export default function EditableList({ items, setItems }: EditableListProps) {
  const [text, setText] = useState('')
  const [url, setUrl] = useState('')

  const addItem = () => {
    if (text.trim() === '') return
    const newItem: EditableItem = {
      id: Date.now(),
      text,
      url: url.trim() === '' ? undefined : url,
    }
    setItems([...items, newItem])
    setText('')
    setUrl('')
  }

  const deleteItem = (id: number) => {
    setItems(items.filter(item => item.id !== id))
  }
  
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      addItem();
    }
  }

  return (
    <div className="space-y-4">
      <div className="space-y-2">
         <Input
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Item name (e.g. PhysicsWallah)"
        />
        <Input
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="URL (optional, e.g. https://youtube.com/...)"
        />
        <Button onClick={addItem} className="w-full">Add Item</Button>
      </div>
      <ul className="space-y-2 max-h-64 overflow-y-auto pr-2">
        {items.map(item => (
          <li
            key={item.id}
            className="flex items-center gap-3 bg-muted p-3 rounded-lg transition-all"
          >
            <div className="flex-grow">
              {item.url ? (
                 <a href={item.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-primary hover:underline">
                    <Link className="w-4 h-4" />
                    <span>{item.text}</span>
                </a>
              ) : (
                <span>{item.text}</span>
              )}
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="w-8 h-8 text-muted-foreground hover:text-destructive"
              onClick={() => deleteItem(item.id)}
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          </li>
        ))}
        {items.length === 0 && (
            <li className="text-center text-muted-foreground p-4">No items yet. Add one above!</li>
        )}
      </ul>
    </div>
  )
}
