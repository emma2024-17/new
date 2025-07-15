'use client'

import * as React from 'react'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { cn } from '@/lib/utils'
import type { LucideIcon } from 'lucide-react'

interface FeatureCardProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string
  icon: LucideIcon
}

export default function FeatureCard({
  className,
  title,
  icon: Icon,
  children,
  ...props
}: FeatureCardProps) {
  const cardRef = React.useRef<HTMLDivElement>(null)

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current
    if (!card) return

    const rect = card.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    card.style.setProperty('--mouse-x', `${x}px`)
    card.style.setProperty('--mouse-y', `${y}px`)

    const tiltX = (y / rect.height - 0.5) * 10
    const tiltY = (x / rect.width - 0.5) * -10

    card.style.setProperty('--tilt-x', `${tiltX}deg`)
    card.style.setProperty('--tilt-y', `${tiltY}deg`)
  }

  const handleMouseLeave = () => {
    const card = cardRef.current
    if (!card) return
    card.style.setProperty('--tilt-x', '0deg')
    card.style.setProperty('--tilt-y', '0deg')
  }

  return (
    <Card
      ref={cardRef}
      className={cn(
        'group relative overflow-hidden transition-all duration-500 ease-out cursor-pointer',
        'hover:transform-[perspective(1000px)_rotateX(var(--tilt-x))_rotateY(var(--tilt-y))_translateY(-8px)_scale(1.04)] hover:shadow-2xl hover:border-primary/50',
        className
      )}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      {...props}
    >
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" 
           style={{
             background: `radial-gradient(circle at var(--mouse-x) var(--mouse-y), hsl(var(--primary)/0.1) 0%, transparent 50%)`
           }}>
      </div>
       <div className="absolute -inset-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-inherit" 
           style={{
             background: `radial-gradient(circle at var(--mouse-x) var(--mouse-y), hsl(var(--accent)/0.15) 0%, transparent 60%)`
           }}>
      </div>
      <div className="relative z-10">
        <CardHeader className="flex flex-row items-center gap-4 space-y-0 pb-2">
          <Icon className="w-6 h-6 text-primary" />
          <CardTitle className="font-headline text-lg font-bold">{title}</CardTitle>
        </CardHeader>
        <CardContent>{children}</CardContent>
      </div>
    </Card>
  )
}
