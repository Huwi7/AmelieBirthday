'use client'

import { useEffect, useState } from 'react'

const emojis = ['🐴', '🐎', '🌸', '✨', '⭐', '🏇', '💜', '🌙', '🦋', '💫']

export default function Stars() {
  const [items, setItems] = useState<Array<{
    id: number
    emoji: string
    x: number
    size: number
    delay: number
    duration: number
  }>>([])

  const [sparkles, setSparkles] = useState<Array<{
    id: number
    x: number
    y: number
    delay: number
    size: number
  }>>([])

  useEffect(() => {
    const newItems = Array.from({ length: 25 }, (_, i) => ({
      id: i,
      emoji: emojis[Math.floor(Math.random() * emojis.length)],
      x: Math.random() * 95,
      size: Math.random() * 1.2 + 0.8,
      delay: Math.random() * 20,
      duration: Math.random() * 15 + 15,
    }))
    setItems(newItems)

    const newSparkles = Array.from({ length: 40 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      delay: Math.random() * 3,
      size: Math.random() * 4 + 2,
    }))
    setSparkles(newSparkles)
  }, [])

  return (
    <div className="floating-elements">
      {items.map(item => (
        <div
          key={item.id}
          className="floating-item"
          style={{
            left: `${item.x}%`,
            bottom: '-5%',
            fontSize: `${item.size}rem`,
            animationDelay: `${item.delay}s`,
            animationDuration: `${item.duration}s`,
          }}
        >
          {item.emoji}
        </div>
      ))}
      {sparkles.map(s => (
        <div
          key={`s-${s.id}`}
          className="sparkle"
          style={{
            left: `${s.x}%`,
            top: `${s.y}%`,
            width: `${s.size}px`,
            height: `${s.size}px`,
            animationDelay: `${s.delay}s`,
          }}
        />
      ))}
    </div>
  )
}
