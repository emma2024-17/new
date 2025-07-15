'use client'

import { useState, useEffect } from 'react'
import Landing from '@/components/landing'
import Dashboard from '@/components/dashboard'

export default function Home() {
  const [isLoaded, setIsLoaded] = useState(false)
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
  }, [])

  if (!isClient) {
    return null;
  }

  return (
    <main>
      {!isLoaded && <Landing onEnter={() => setIsLoaded(true)} />}
      {isLoaded && <Dashboard />}
    </main>
  )
}
