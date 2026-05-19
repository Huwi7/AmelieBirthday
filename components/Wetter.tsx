'use client'

import { useState, useEffect } from 'react'

interface WeatherData {
  temperature_2m_max: number[]
  temperature_2m_min: number[]
  precipitation_probability_max: number[]
  windspeed_10m_max: number[]
}

export default function Wetter() {
  const [weather, setWeather] = useState<WeatherData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [showForecast, setShowForecast] = useState(false)

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        const forecastDate = new Date()
        forecastDate.setDate(forecastDate.getDate() + 5)
        const dateString = forecastDate.toISOString().split('T')[0]
        setShowForecast(true)

        const response = await fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=47.50&longitude=8.75&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max,windspeed_10m_max&timezone=Europe/Zurich&start_date=${dateString}&end_date=${dateString}`
        )
        const data = await response.json()
        setWeather(data.daily)
      } catch {
        setError('Wetterdaten konnten nicht geladen werden')
      } finally {
        setLoading(false)
      }
    }

    fetchWeather()
  }, [])

  const getWeatherEmoji = (temp: number, rain: number) => {
    if (rain > 50) return '🌧️'
    if (temp > 20) return '☀️'
    if (temp > 15) return '⛅'
    return '🌤️'
  }

  return (
    <section className="py-16 px-4">
      <div className="max-w-md mx-auto">
        <h2 className="text-4xl md:text-5xl font-pacifico text-white text-center mb-4 magic-glow animate-fade-in-up">
          Reitwetter-Check
        </h2>
        <p className="text-center text-white/60 font-nunito mb-10 animate-fade-in delay-200" style={{ opacity: 0 }}>
          Perfektes Wetter zum Ausreiten?
        </p>

        <div className="animate-fade-in-up delay-200" style={{ opacity: 0 }}>
          <div className="flex gap-3 mb-6 justify-center">
            <button
              onClick={() => setShowForecast(true)}
              className={`px-5 py-2 rounded-full font-nunito text-sm transition-all ${
                showForecast
                  ? 'bg-gold/90 text-purple-900 shadow-lg'
                  : 'bg-white/10 text-white/70 hover:bg-white/20'
              }`}
            >
              Aktuelle Vorhersage
            </button>
            <button
              onClick={() => setShowForecast(false)}
              className={`px-5 py-2 rounded-full font-nunito text-sm transition-all ${
                !showForecast
                  ? 'bg-gold/90 text-purple-900 shadow-lg'
                  : 'bg-white/10 text-white/70 hover:bg-white/20'
              }`}
            >
              30. Mai 2026
            </button>
          </div>

          {showForecast ? (
            <div className="fairy-card p-8 animate-fade-in-scale">
              {loading && (
                <div className="text-center text-white">
                  <div className="text-4xl animate-bounce-gentle mb-4">🐴</div>
                  <p className="font-nunito">Wolke schaut in den Himmel...</p>
                </div>
              )}

              {error && (
                <div className="text-center text-white">
                  <span className="text-4xl mb-4 block">🌫️</span>
                  <p className="font-nunito">{error}</p>
                </div>
              )}

              {weather && (
                <div className="text-center">
                  <div className="text-sm text-white/50 mb-4 font-nunito">Vorhersage</div>
                  <div className="text-6xl mb-4">
                    {getWeatherEmoji(weather.temperature_2m_max[0], weather.precipitation_probability_max[0])}
                  </div>
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="bg-white/10 rounded-xl p-3">
                      <div className="text-2xl font-bold text-gold">
                        {Math.round(weather.temperature_2m_max[0])}°C
                      </div>
                      <div className="text-xs text-white/60 font-nunito">Max</div>
                    </div>
                    <div className="bg-white/10 rounded-xl p-3">
                      <div className="text-2xl font-bold text-gold">
                        {Math.round(weather.temperature_2m_min[0])}°C
                      </div>
                      <div className="text-xs text-white/60 font-nunito">Min</div>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white/10 rounded-xl p-3">
                      <div className="text-xl font-bold text-white">
                        {weather.precipitation_probability_max[0]}%
                      </div>
                      <div className="text-xs text-white/60 font-nunito">Regen</div>
                    </div>
                    <div className="bg-white/10 rounded-xl p-3">
                      <div className="text-xl font-bold text-white">
                        {Math.round(weather.windspeed_10m_max[0])} km/h
                      </div>
                      <div className="text-xs text-white/60 font-nunito">Wind</div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="fairy-card p-8 text-center animate-fade-in-scale">
              <div className="text-5xl mb-4">🌈</div>
              <h3 className="text-xl font-pacifico text-white mb-3">Wetter am 30. Mai 2026</h3>
              <p className="text-sm font-nunito text-white/70 mb-6">
                Eine genaue Vorhersage ist noch nicht verfügbar.<br/>
                Typisch für Ende Mai in Dinhard: perfektes Reitwetter!
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/10 rounded-xl p-3">
                  <div className="text-2xl font-bold text-gold">15-22°C</div>
                  <div className="text-xs text-white/60 font-nunito">Durchschnitt</div>
                </div>
                <div className="bg-white/10 rounded-xl p-3">
                  <div className="text-2xl">🐴☀️</div>
                  <div className="text-xs text-white/60 font-nunito">Ideal zum Reiten!</div>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="hoofprint-divider mt-12">
          {Array.from({ length: 5 }).map((_, i) => (
            <span key={i}>🧲</span>
          ))}
        </div>
      </div>
    </section>
  )
}
