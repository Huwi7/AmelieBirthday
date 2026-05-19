import PonySpiel from '@/components/PonySpiel'
import Link from 'next/link'

export default function SpielPage() {
  return (
    <div className="min-h-screen">
      <div className="text-center pt-6 px-4">
        <Link
          href="/"
          className="text-white/70 hover:text-white font-nunito text-sm transition-colors"
        >
          ← Zurück zur Einladung
        </Link>
      </div>
      <PonySpiel />
    </div>
  )
}
