'use client'

import { useState } from 'react'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { Checkbox } from './ui/checkbox'
import { Trash2 } from 'lucide-react'

type TodoItem = {
  id: number
  text: string
  completed: boolean
}

type TodoProps = {
  todoItems: TodoItem[]
  setTodoItems: (items: TodoItem[]) => void
}

export default function Todo({ todoItems, setTodoItems }: TodoProps) {
  const [inputValue, setInputValue] = useState('')

  const addTask = () => {
    if (inputValue.trim() === '') return
    const newTask = {
      id: Date.now(),
      text: inputValue,
      completed: false,
    }
    setTodoItems([...todoItems, newTask])
    setInputValue('')
  }

  const toggleTask = (id: number) => {
    setTodoItems(
      todoItems.map(task =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    )
  }

  const deleteTask = (id: number) => {
    setTodoItems(todoItems.filter(task => task.id !== id))
  }

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <Input
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && addTask()}
          placeholder="Add a new task..."
        />
        <Button onClick={addTask}>Add</Button>
      </div>
      <ul className="space-y-2 max-h-64 overflow-y-auto pr-2">
        {todoItems.map(task => (
          <li
            key={task.id}
            className="flex items-center gap-3 bg-muted p-3 rounded-lg transition-all"
          >
            <Checkbox
              id={`task-${task.id}`}
              checked={task.completed}
              onCheckedChange={() => toggleTask(task.id)}
            />
            <label
              htmlFor={`task-${task.id}`}
              className={`flex-grow cursor-pointer ${
                task.completed ? 'line-through text-muted-foreground' : ''
              }`}
            >
              {task.text}
            </label>
            <Button
              variant="ghost"
              size="icon"
              className="w-8 h-8 text-muted-foreground hover:text-destructive"
              onClick={() => deleteTask(task.id)}
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          </li>
        ))}
      </ul>
    </div>
  )
}
