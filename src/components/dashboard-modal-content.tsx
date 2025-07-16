'use client'

import Pomodoro from './pomodoro'
import Todo from './todo'
import StudyScheduleForm from './ai/study-schedule-form'
import SummarizerForm from './ai/summarizer-form'
import { Button } from './ui/button'
import EditableList, { type EditableItem } from './editable-list'

type PomodoroState = {
  timeLeft: number
  setTimeLeft: (time: number) => void
  isTimerRunning: boolean
  setIsTimerRunning: (isRunning: boolean) => void
}

type TodoState = {
  todoItems: { id: number; text: string; completed: boolean }[]
  setTodoItems: (items: { id: number; text: string; completed: boolean }[]) => void
}

type EditableListState = {
  items: EditableItem[]
  setItems: (items: EditableItem[]) => void
}

interface DashboardModalContentProps {
  tileId: string | null
  pomodoroState: PomodoroState
  todoState: TodoState
  notesState: EditableListState
  lecturesState: EditableListState
  websitesState: EditableListState
  othersState: EditableListState
  musicState: EditableListState
}

export default function DashboardModalContent({ 
  tileId,
  pomodoroState,
  todoState,
  notesState,
  lecturesState,
  websitesState,
  othersState,
  musicState,
}: DashboardModalContentProps) {
  if (!tileId) return null

  switch (tileId) {
    case 'notes':
      return <EditableList items={notesState.items} setItems={notesState.setItems} />
    case 'lectures':
       return <EditableList items={lecturesState.items} setItems={lecturesState.setItems} />
    case 'websites':
        return <EditableList items={websitesState.items} setItems={websitesState.setItems} />
    case 'others':
        return <EditableList items={othersState.items} setItems={othersState.setItems} />
    case 'music':
        return <EditableList items={musicState.items} setItems={musicState.setItems} />
    
    case 'pomodoro':
      return <Pomodoro {...pomodoroState} />

    case 'todo':
      return <Todo {...todoState} />

    case 'ai-schedule':
      return <StudyScheduleForm />

    case 'ai-summarizer':
      return <SummarizerForm />
      
    default:
      return (
        <div>
          <p>Content for "{tileId}" goes here.</p>
        </div>
      )
  }
}
