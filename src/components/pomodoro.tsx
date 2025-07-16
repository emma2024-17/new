'use client'

import { useState, useEffect } from 'react'
import { Button } from './ui/button'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { Tabs, TabsList, TabsTrigger, TabsContent } from './ui/tabs'
import { Play, Pause, RotateCcw } from 'lucide-react'

const MODES = {
  pomodoro: { time: 25 * 60, label: 'Pomodoro' },
  shortBreak: { time: 5 * 60, label: 'Short Break' },
  longBreak: { time: 15 * 60, label: 'Long Break' },
}

type Mode = keyof typeof MODES

type PomodoroProps = {
  timeLeft: number
  setTimeLeft: (time: number) => void
  isTimerRunning: boolean
  setIsTimerRunning: (isRunning: boolean) => void
}

export default function Pomodoro({ timeLeft, setTimeLeft, isTimerRunning, setIsTimerRunning }: PomodoroProps) {
  const [mode, setMode] = useState<Mode>('pomodoro')

  useEffect(() => {
    if (!isTimerRunning) return

    if (timeLeft <= 0) {
      setIsTimerRunning(false)
      alert(`${MODES[mode].label} session is over!`)
      return
    }

    const timer = setInterval(() => {
      setTimeLeft(timeLeft - 1)
    }, 1000)

    return () => clearInterval(timer)
  }, [timeLeft, isTimerRunning, mode, setTimeLeft, setIsTimerRunning])

  const formatTime = (seconds: number) => {
    const mins = String(Math.floor(seconds / 60)).padStart(2, '0')
    const secs = String(seconds % 60).padStart(2, '0')
    return `${mins}:${secs}`
  }

  const handleModeChange = (newMode: Mode) => {
    setIsTimerRunning(false)
    setMode(newMode)
    setTimeLeft(MODES[newMode].time)
  }

  const resetTimer = () => {
    setIsTimerRunning(false)
    setTimeLeft(MODES[mode].time)
  }

  return (
    <div className="flex flex-col items-center justify-center space-y-6 p-4">
      <Card className="w-full max-w-md">
        <CardContent className="p-6">
          <Tabs value={mode} onValueChange={(value) => handleModeChange(value as Mode)} className="w-full mb-6">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="pomodoro">Pomodoro</TabsTrigger>
              <TabsTrigger value="shortBreak">Short Break</TabsTrigger>
              <TabsTrigger value="longBreak">Long Break</TabsTrigger>
            </TabsList>
          </Tabs>
          
          <div className="text-center">
            <h2 className="font-code text-8xl font-bold text-primary tracking-tighter">
              {formatTime(timeLeft)}
            </h2>
          </div>

          <div className="mt-6 flex justify-center gap-4">
            <Button
              size="lg"
              className="w-32"
              onClick={() => setIsTimerRunning(!isTimerRunning)}
            >
              {isTimerRunning ? <Pause className="mr-2" /> : <Play className="mr-2" />}
              {isTimerRunning ? 'Pause' : 'Start'}
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={resetTimer}
            >
              <RotateCcw />
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
