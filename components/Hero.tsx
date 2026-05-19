'use client'

import { useState, useEffect } from 'react'

export default function Hero() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  })
  const [expired, setExpired] = useState(false)

  const calculateTimeLeft = () => {
    const targetDate = new Date('2026-05-30T13:30:00+02:00').getTime()
    const now = Date.now()
    const difference = targetDate - now

    if (difference <= 0) {
      setExpired(true)
      return { days: 0, hours: 0, minutes: 0, seconds: 0 }
    }

    setExpired(false)
    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
      minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
      seconds: Math.floor((difference % (1000 * 60)) / 1000),
    }
  }

  useEffect(() => {
    setTimeLeft(calculateTimeLeft())
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft())
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  return (
    <section className="relative py-16 md:py-24 px-4 text-center overflow-hidden">
      <div className="rainbow-header h-1.5 mb-10 rounded-full mx-auto max-w-xs"></div>

      <div className="animate-bounce-gentle mb-6">
        <span className="text-7xl md:text-8xl block">🐴</span>
      </div>

      <h1 className="text-5xl md:text-7xl font-pacifico text-white mb-3 magic-glow animate-fade-in-down">
        Amelies Pony-Party!
      </h1>

      <p
        className="text-3xl md:text-5xl font-pacifico text-gold mb-2 magic-glow animate-fade-in-up delay-300"
        style={{ opacity: 0 }}
      >
        Amelie wird 9 Jahre alt
      </p>

      <p
        className="text-lg md:text-xl font-nunito text-white/80 mb-10 animate-fade-in delay-500"
        style={{ opacity: 0 }}
      >
        Sattel auf und komm zur magischen Feier!
      </p>

      <div
        className="fairy-card p-6 md:p-8 max-w-sm mx-auto animate-fade-in-scale delay-1000 animate-pulse-glow"
        style={{ opacity: 0 }}
      >
        <h3 className="text-lg font-nunito text-white/80 mb-4">
          {expired ? (
            'Die Party hat bereits stattgefunden!'
          ) : (
            <>
              <span className="animate-horseshoe-spin">🧲</span>{' '}
              Noch bis zum grossen Abenteuer:
            </>
          )}
        </h3>
        <div className="grid grid-cols-4 gap-3 text-center">
          {[
            { value: timeLeft.days, label: 'Tage' },
            { value: timeLeft.hours, label: 'Std' },
            { value: timeLeft.minutes, label: 'Min' },
            { value: timeLeft.seconds, label: 'Sek' },
          ].map((item) => (
            <div key={item.label} className="bg-white/10 rounded-xl p-2">
              <div className="text-2xl md:text-3xl font-bold text-gold">{item.value}</div>
              <div className="text-xs text-white/70 font-nunito">{item.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="hoofprint-divider mt-12">
        {Array.from({ length: 5 }).map((_, i) => (
          <span key={i} style={{ animationDelay: `${i * 0.2}s` }}>🧲</span>
        ))}
      </div>
    </section>
  )
}
