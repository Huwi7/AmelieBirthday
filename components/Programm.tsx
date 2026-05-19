'use client'

const programmItems = [
  {
    time: '13:30',
    title: 'Treffpunkt im Stall',
    description: 'Besammlung bei Amelie zu Hause',
    emoji: '🏠',
    icon2: '🎒',
  },
  {
    time: '13:45',
    title: 'Der Ritt beginnt!',
    description: 'Abfahrt nach Dinhard',
    emoji: '🚗',
    icon2: '💨',
  },
  {
    time: '~ 14:00 - 17:00',
    title: 'Das grosse Pony-Abenteuer',
    description: 'Ponys striegeln, reiten und Spass haben!',
    emoji: '🐴',
    icon2: '🌟',
  },
  {
    time: '~ 17:30',
    title: 'Zurück im Stall',
    description: 'Rückkehr nach Hause',
    emoji: '🏡',
    icon2: '💜',
  },
]

export default function Programm() {
  return (
    <section className="py-16 px-4">
      <div className="max-w-lg mx-auto">
        <h2 className="text-4xl md:text-5xl font-pacifico text-white text-center mb-4 magic-glow animate-fade-in-up">
          Unser Abenteuer-Plan
        </h2>
        <p className="text-center text-white/60 font-nunito mb-10 animate-fade-in delay-200" style={{ opacity: 0 }}>
          Freitag, 30. Mai 2026
        </p>

        <div className="relative">
          <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-gold/40 via-purple-400/40 to-pink-400/40"></div>

          <div className="space-y-6">
            {programmItems.map((item, index) => (
              <div
                key={index}
                className={`relative pl-16 animate-fade-in-up`}
                style={{ opacity: 0, animationDelay: `${index * 0.15 + 0.3}s` }}
              >
                <div className="absolute left-3 w-7 h-7 rounded-full bg-purple-600/80 border-2 border-gold/50 flex items-center justify-center text-sm">
                  {item.emoji}
                </div>

                <div className="fairy-card p-4">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-gold font-bold font-nunito text-sm">{item.time}</span>
                    <span className="text-lg">{item.icon2}</span>
                  </div>
                  <h3 className="text-lg font-pacifico text-white mb-1">{item.title}</h3>
                  <p className="text-sm text-white/70 font-nunito">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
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
