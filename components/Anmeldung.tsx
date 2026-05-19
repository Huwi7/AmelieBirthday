'use client'

import { useState, useEffect } from 'react'

export default function Anmeldung() {
  const [name, setName] = useState('')
  const [attending, setAttending] = useState<boolean | null>(null)
  const [fahrdienst, setFahrdienst] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [hasDriver, setHasDriver] = useState(false)

  useEffect(() => {
    fetch('/api/rsvp')
      .then(res => res.json())
      .then(data => {
        setHasDriver(data.some((r: any) => r.attending && r.fahrdienst))
      })
      .catch(() => {})
  }, [submitted])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim() || attending === null) return

    setLoading(true)
    try {
      const response = await fetch('/api/rsvp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: name.trim(), attending, fahrdienst }),
      })

      if (response.ok) {
        setSubmitted(true)
      } else {
        alert('Fehler beim Absenden. Versuche es nochmal!')
      }
    } catch {
      alert('Fehler beim Absenden. Versuche es nochmal!')
    } finally {
      setLoading(false)
    }
  }

  if (submitted) {
    return (
      <section className="py-16 px-4">
        <div className="max-w-md mx-auto text-center">
          <div className="fairy-card p-8 animate-fade-in-scale">
            {attending ? (
              <>
                <div className="text-6xl mb-4 animate-bounce-gentle">🐴</div>
                <h3 className="text-2xl font-pacifico text-white mb-3">
                  Yeehaw! {name} reitet mit!
                </h3>
                <p className="text-white/70 font-nunito text-sm">
                  Wir freuen uns riesig auf dich!
                </p>
              </>
            ) : (
              <>
                <div className="text-6xl mb-4">😢</div>
                <h3 className="text-2xl font-pacifico text-white mb-3">
                  Oh schade, dass {name} nicht dabei sein kann
                </h3>
              </>
            )}
            <button
              onClick={() => {
                setSubmitted(false)
                setName('')
                setAttending(null)
                setFahrdienst(false)
              }}
              className="mt-4 bg-purple-600/80 text-white px-6 py-2 rounded-full font-nunito hover:bg-purple-500 transition-colors"
            >
              Neue Anmeldung
            </button>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="py-16 px-4">
      <div className="max-w-md mx-auto">
        <h2 className="text-4xl md:text-5xl font-pacifico text-white text-center mb-4 magic-glow animate-fade-in-up">
          Reitest du mit?
        </h2>
        <p className="text-center text-white/60 font-nunito mb-10 animate-fade-in delay-200" style={{ opacity: 0 }}>
          Meld dich an und sicher dir deinen Sattelplatz!
        </p>

        <form
          onSubmit={handleSubmit}
          className="fairy-card p-6 md:p-8 animate-fade-in-up delay-300"
          style={{ opacity: 0 }}
        >
          <div className="mb-6">
            <label className="block text-white/80 font-nunito text-sm mb-2">
              Name des Kindes *
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-white/20 bg-white/10 text-white placeholder-white/40 focus:border-gold/60 focus:outline-none focus:ring-1 focus:ring-gold/30 font-nunito transition-all"
              placeholder="z.B. Anna"
              required
            />
          </div>

          <div className="mb-6">
            <label className="block text-white/80 font-nunito text-sm mb-2">
              Kommt es?
            </label>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setAttending(true)}
                className={`flex-1 py-3 px-4 rounded-xl border transition-all font-nunito ${
                  attending === true
                    ? 'border-green-400/60 bg-green-400/20 text-white shadow-lg shadow-green-400/10'
                    : 'border-white/20 bg-white/5 text-white/60 hover:bg-white/10'
                }`}
              >
                🐴 Ja, klar!
              </button>
              <button
                type="button"
                onClick={() => setAttending(false)}
                className={`flex-1 py-3 px-4 rounded-xl border transition-all font-nunito ${
                  attending === false
                    ? 'border-red-400/60 bg-red-400/20 text-white shadow-lg shadow-red-400/10'
                    : 'border-white/20 bg-white/5 text-white/60 hover:bg-white/10'
                }`}
              >
                😢 Leider nicht
              </button>
            </div>
          </div>

          {attending === true && !hasDriver && (
            <div className="mb-6">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={fahrdienst}
                  onChange={(e) => setFahrdienst(e.target.checked)}
                  className="w-5 h-5 rounded accent-purple-500"
                />
                <span className="text-white/80 font-nunito text-sm">
                  🚗 Wir suchen noch einen Fahrer/in — kannst du helfen?
                </span>
              </label>
            </div>
          )}

          <button
            type="submit"
            disabled={!name.trim() || attending === null || loading}
            className="w-full bg-gradient-to-r from-purple-600 to-pink-500 text-white py-3 px-6 rounded-full font-nunito text-lg hover:from-purple-500 hover:to-pink-400 transition-all disabled:opacity-40 disabled:cursor-not-allowed shadow-lg"
          >
            {loading ? (
              <span className="animate-bounce-gentle inline-block">🐴 Wird gesendet...</span>
            ) : (
              'Anmelden 🐴'
            )}
          </button>
        </form>

        <div className="hoofprint-divider mt-12">
          {Array.from({ length: 5 }).map((_, i) => (
            <span key={i}>🧲</span>
          ))}
        </div>
      </div>
    </section>
  )
}
