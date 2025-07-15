'use client'

import { useState, useEffect } from 'react'
import { Heart } from 'lucide-react'
import { cn } from '@/lib/utils'

interface LandingProps {
  onEnter: () => void
}

const Grid = ({ onTileClick }: { onTileClick: () => void }) => {
  const [cols, setCols] = useState(0)
  const [rows, setRows] = useState(0)

  useEffect(() => {
    const calculateGrid = () => {
      const tileSize = 50
      setCols(Math.floor(window.innerWidth / tileSize))
      setRows(Math.floor(window.innerHeight / tileSize))
    }
    calculateGrid()
    window.addEventListener('resize', calculateGrid)
    return () => window.removeEventListener('resize', calculateGrid)
  }, [])

  return (
    <div
      className="fixed inset-0 z-0 grid"
      style={{ gridTemplateColumns: `repeat(${cols}, 1fr)`, gridTemplateRows: `repeat(${rows}, 1fr)` }}
    >
      {Array.from({ length: cols * rows }).map((_, i) => (
        <div
          key={i}
          className="bg-black/20 cursor-pointer transition-colors duration-500 hover:bg-black/40"
          onClick={onTileClick}
        />
      ))}
    </div>
  )
}

export default function Landing({ onEnter }: LandingProps) {
  const [isExiting, setIsExiting] = useState(false)

  const handleEnter = () => {
    setIsExiting(true)
    setTimeout(onEnter, 1000)
  }

  return (
    <div className={cn(
      "h-screen w-screen overflow-hidden flex items-center justify-center relative bg-gradient-to-br from-[#2d1155] to-[#6b2d93] via-[#ff4db0]",
       isExiting ? 'fade-out' : 'fade-in'
      )}>
      <Grid onTileClick={handleEnter} />

      <div className={cn(
        "z-10 text-center text-white flex flex-col items-center gap-6",
        isExiting ? 'scale-out' : 'scale-in'
        )}>
        <h1 className="font-headline text-5xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-300 via-purple-300 to-indigo-400">
          StudySphere
        </h1>

        <div className="relative">
          <Heart className="text-pink-400/80 w-24 h-24 animate-[pulse_2s_cubic-bezier(0.4,0,0.6,1)_infinite]" />
        </div>

        <p className="font-headline text-xl md:text-2xl text-purple-200">Made with 💜 by Ayush</p>
        <button
          onClick={handleEnter}
          className="mt-8 px-8 py-3 bg-white/20 text-white font-semibold rounded-lg backdrop-blur-sm border border-white/30 transition-all hover:bg-white/30 hover:scale-105"
        >
          Enter
        </button>
      </div>
    </div>
  )
}
