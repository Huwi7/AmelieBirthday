import Hero from '@/components/Hero'
import Programm from '@/components/Programm'
import Wetter from '@/components/Wetter'
import Anmeldung from '@/components/Anmeldung'
import Gaesteliste from '@/components/Gaesteliste'
import Stars from '@/components/Stars'
import Link from 'next/link'

export const dynamic = 'force-dynamic'

export default function Home() {
  return (
    <div className="min-h-screen">
      <Stars />
      <Hero />
      <Programm />
      <Wetter />
      <Anmeldung />
      <Gaesteliste />

      <section className="py-16 px-4">
        <div className="max-w-md mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-pacifico text-white mb-8 magic-glow animate-fade-in-up">
            Pony-Spass
          </h2>

          <div className="fairy-card p-6 mb-6 animate-fade-in-up delay-200" style={{ opacity: 0 }}>
            <div className="text-4xl mb-3 animate-bounce-gentle">🐴</div>
            <p className="text-white/80 font-nunito text-lg">
              <em>Was sagt das Pony, wenn es etwas Lustiges hört?</em>
            </p>
            <p className="text-white font-pacifico text-2xl mt-3 magic-glow-pink">
              &bdquo;Das ist ja wieher-lisch!&ldquo;
            </p>
          </div>

          <Link
            href="/spiel"
            className="inline-block bg-gradient-to-r from-purple-600 to-pink-500 text-white px-8 py-4 rounded-full font-nunito text-xl hover:from-purple-500 hover:to-pink-400 transition-all shadow-lg animate-pulse-glow"
          >
            🎮 Pony-Spiel starten!
          </Link>
        </div>
      </section>

      <footer className="text-center pb-8 pt-4">
        <div className="hoofprint-divider mb-6">
          {Array.from({ length: 7 }).map((_, i) => (
            <span key={i}>🐾</span>
          ))}
        </div>
        <p className="text-white/30 font-nunito text-xs mb-3">
          Mit Liebe gemacht für Amelies magischen Tag
        </p>
        <Link
          href="/admin"
          className="text-white/15 hover:text-white/40 text-xs font-nunito transition-colors"
        >
          Admin
        </Link>
      </footer>
    </div>
  )
}
