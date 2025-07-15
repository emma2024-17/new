'use client'

import { useEffect } from 'react'
import { Button } from './ui/button'

type PomodoroProps = {
  timeLeft: number
  setTimeLeft: (time: number) => void
  isTimerRunning: boolean
  setIsTimerRunning: (isRunning: boolean) => void
}

const DURATIONS = {
  study: 25 * 60,
  shortBreak: 5 * 60,
  longBreak: 15 * 60,
}

export default function Pomodoro({ timeLeft, setTimeLeft, isTimerRunning, setIsTimerRunning }: PomodoroProps) {
  useEffect(() => {
    if (!isTimerRunning) return

    const interval = setInterval(() => {
      setTimeLeft(prevTime => {
        if (prevTime <= 1) {
          clearInterval(interval)
          setIsTimerRunning(false)
          // Here you could add a notification
          return 0
        }
        return prevTime - 1
      })
    }, 1000)

    return () => clearInterval(interval)
  }, [isTimerRunning, setTimeLeft, setIsTimerRunning])

  const toggleTimer = () => {
    setIsTimerRunning(!isTimerRunning)
  }

  const setMode = (mode: keyof typeof DURATIONS) => {
    setIsTimerRunning(false)
    setTimeLeft(DURATIONS[mode])
  }

  const resetTimer = () => {
    const currentMode = Object.keys(DURATIONS).find(key => DURATIONS[key as keyof typeof DURATIONS] === timeLeft) || 'study';
    setIsTimerRunning(false);
    setTimeLeft(DURATIONS[currentMode as keyof typeof DURATIONS]);
  }


  return (
    <div className="flex flex-col items-center gap-6 p-4">
      <div className="relative w-48 h-48 rounded-full border-8 border-muted flex items-center justify-center">
        <div className="absolute inset-0 rounded-full border-t-8 border-primary animate-spin" style={{ animationDuration: '2s' }}></div>
        <span className="font-code text-5xl font-bold text-foreground z-10">
          {`${String(Math.floor(timeLeft / 60)).padStart(2, '0')}:${String(timeLeft % 60).padStart(2, '0')}`}
        </span>
      </div>
      <div className="flex gap-2">
        <Button onClick={() => setMode('study')} variant="secondary">Study</Button>
        <Button onClick={() => setMode('shortBreak')} variant="secondary">Short Break</Button>
        <Button onClick={() => setMode('longBreak')} variant="secondary">Long Break</Button>
      </div>
      <div className="flex gap-4">
        <Button onClick={toggleTimer} size="lg" className="w-32">
          {isTimerRunning ? 'Pause' : 'Start'}
        </Button>
        <Button onClick={resetTimer} size="lg" variant="outline">
          Reset
        </Button>
      </div>
    </div>
  )
}
