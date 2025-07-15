'use client'

import Pomodoro from './pomodoro'
import Todo from './todo'
import StudyScheduleForm from './ai/study-schedule-form'
import SummarizerForm from './ai/summarizer-form'
import { Button } from './ui/button'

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

interface DashboardModalContentProps {
  tileId: string | null
  pomodoroState: PomodoroState
  todoState: TodoState
}

export default function DashboardModalContent({ tileId, pomodoroState, todoState }: DashboardModalContentProps) {
  if (!tileId) return null

  switch (tileId) {
    case 'notes':
      return (
        <div className="space-y-4">
          <p>Detailed notes for your subjects will be managed here. You can integrate a rich text editor for a complete experience.</p>
          <ul className="list-disc list-inside bg-muted p-4 rounded-lg">
            <li>Maths</li>
            <li>Physics</li>
            <li>Chemistry</li>
            <li>CS</li>
            <li>English</li>
          </ul>
        </div>
      )
    
    case 'lectures':
    case 'websites':
    case 'music':
      const links = {
        lectures: [
          { name: 'PhysicsWallah', url: 'https://www.youtube.com/@PhysicsWallah' },
          { name: 'PhysicsGalaxy', url: 'https://www.youtube.com/@physicsgalaxyworld' },
          { name: 'Mathsmerizing', url: 'https://www.youtube.com/@Mathsmerizing' },
        ],
        websites: [
          { name: 'Allen', url: 'https://www.allen.ac.in/' },
          { name: 'Desmos', url: 'https://www.desmos.com/calculator' },
          { name: 'Cambridge Dictionary', url: 'https://dictionary.cambridge.org/' },
        ],
        music: [
          { name: 'Lofi Girl (YouTube)', url: 'https://www.youtube.com/watch?v=jfKfPfyJRdk' },
          { name: 'Spotify', url: 'https://open.spotify.com' },
          { name: 'YouTube Music', url: 'https://music.youtube.com/' },
        ],
      }
      return (
        <div className="space-y-4">
          <p>Quick links to your favorite resources. Previews can be embedded, but some sites may block it.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {(links[tileId as keyof typeof links] || []).map(link => (
              <a href={link.url} target="_blank" rel="noopener noreferrer" key={link.url} className="block">
                <Button variant="outline" className="w-full justify-start">{link.name}</Button>
              </a>
            ))}
          </div>
        </div>
      )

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
