'use client'

import { useEffect, useState } from 'react'

interface Guest {
  name: string
  attending: boolean
  fahrdienst: boolean
}

const ponyNames = ['🐴', '🐎', '🎠', '🏇', '🧲']

export default function Gaesteliste() {
  const [guests, setGuests] = useState<Guest[]>([])
  const [loading, setLoading] = useState(true)

  const fetchGuests = async () => {
    try {
      const response = await fetch('/api/rsvp')
      const data = await response.json()
      setGuests(data.map((r: any) => ({ name: r.name, attending: r.attending, fahrdienst: !!r.fahrdienst })))
    } catch {
      // ignore
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchGuests()
  }, [])

  const attending = guests.filter(g => g.attending)
  const drivers = guests.filter(g => g.attending && g.fahrdienst)

  if (loading) return null
  if (attending.length === 0) return null

  return (
    <section className="py-16 px-4">
      <div className="max-w-md mx-auto">
        <h2 className="text-4xl md:text-5xl font-pacifico text-white text-center mb-4 magic-glow animate-fade-in-up">
          Wer reitet mit?
        </h2>
        <p className="text-center text-white/60 font-nunito mb-10 animate-fade-in delay-200" style={{ opacity: 0 }}>
          Diese tapferen Reiter sind dabei!
        </p>

        <div className="fairy-card p-6 md:p-8 animate-fade-in-up delay-200" style={{ opacity: 0 }}>
          <div className="flex flex-wrap gap-3 justify-center">
            {attending.map((guest, i) => (
              <span
                key={i}
                className="bg-gradient-to-r from-purple-500/30 to-pink-500/30 text-white font-nunito px-4 py-2 rounded-full text-base border border-white/15"
              >
                {ponyNames[i % ponyNames.length]} {guest.name}
              </span>
            ))}
          </div>
          <p className="text-center text-white/50 font-nunito mt-6 text-sm">
            {attending.length} {attending.length === 1 ? 'Reiter sattelt auf' : 'Reiter satteln auf'}!
          </p>
        </div>

        {drivers.length > 0 && (
          <div className="fairy-card p-6 mt-6 animate-fade-in-up delay-400" style={{ opacity: 0 }}>
            <h3 className="text-lg font-pacifico text-white text-center mb-3">
              🚗 Unsere Kutscher
            </h3>
            <div className="flex flex-wrap gap-3 justify-center">
              {drivers.map((driver, i) => (
                <span
                  key={i}
                  className="bg-gold/20 text-white font-nunito px-4 py-2 rounded-full text-base border border-gold/30"
                >
                  🚗 {driver.name}
                </span>
              ))}
            </div>
            <p className="text-center text-white/50 font-nunito mt-4 text-sm">
              Vielen Dank, ihr seid die Besten!
            </p>
          </div>
        )}

        <div className="hoofprint-divider mt-12">
          {Array.from({ length: 5 }).map((_, i) => (
            <span key={i}>🧲</span>
          ))}
        </div>
      </div>
    </section>
  )
}
