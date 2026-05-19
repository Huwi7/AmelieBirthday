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
          <h2 className="text-4xl md:text-5xl font-pacifico text-white mb-8 drop-shadow-lg animate-fade-in-up">
            Spiel mit Wolke dem Pony! 🐴
          </h2>

          <div
            className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 shadow-lg mb-6 animate-fade-in-up delay-200"
            style={{ opacity: 0 }}
          >
            <p className="text-white font-nunito text-lg">
              🐴 <em>Was sagt das Pony, wenn es etwas Lustiges hört?</em>
            </p>
            <p className="text-white font-pacifico text-2xl mt-3">
              &bdquo;Das ist ja wieher-lisch!&ldquo; 😄
            </p>
          </div>

          <Link
            href="/spiel"
            className="inline-block bg-gold text-white px-8 py-4 rounded-full font-nunito text-xl hover:bg-yellow-400 transition-colors shadow-lg animate-fade-in-up delay-400"
            style={{ opacity: 0 }}
          >
            🎮 Pony-Spiel starten!
          </Link>
        </div>
      </section>

      <div className="text-center pb-8">
        <Link
          href="/admin"
          className="text-white/20 hover:text-white/50 text-sm font-nunito transition-colors"
        >
          Admin
        </Link>
      </div>
    </div>
  )
}
