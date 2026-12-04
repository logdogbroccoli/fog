import Link from 'next/link'
import Image from 'next/image'   
export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white flex flex-col pt-16">

      {/* Hero */}
      <section className="flex-1 flex flex-col items-center justify-center p-6 text-center relative overflow-hidden">
        <div className="absolute inset-0">
  import Image from 'next/image'

<Image
  src="/hero.jpg"
  alt="Steaming cup of coffee"
  fill
  className="object-cover"
  priority
/>   
  <div className="absolute inset-0 bg-slate-950/40" />
</div>   
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-slate-700/10 rounded-full blur-[120px]"
             style={{ animation: 'float 8s ease-in-out infinite' }} />

        <div className="relative z-10">
          <p className="text-sm tracking-[0.4em] uppercase text-slate-400 mb-4"
             style={{ animation: 'fade-up 0.8s ease-out both' }}>
            Speciality Coffee
          </p>
          <h1 className="text-7xl sm:text-8xl font-bold tracking-tighter mb-6"
             style={{ animation: 'fade-up 0.8s ease-out 0.15s both' }}>
            Fog
          </h1>
          <p className="text-lg text-slate-400 max-w-sm mx-auto mb-10"
             style={{ animation: 'fade-up 0.8s ease-out 0.3s both' }}>
            Pulled fresh. Just made.
          </p>
          <Link href="/order"
            className="inline-block bg-white text-slate-950 px-10 py-4 rounded-full font-medium text-lg hover:bg-slate-200 hover:scale-105 hover:shadow-lg transition-all duration-300"
            style={{ animation: 'fade-up 0.8s ease-out 0.45s both' }}>
            Order Now
          </Link>
        </div>
      </section>

      {/* Info bar */}
      <footer className="border-t border-slate-800 py-8 px-6">
        <div className="max-w-md mx-auto flex justify-between text-sm text-slate-500">
          <span>Mon–Sun · 7am–3pm</span>
          <span>Woodpecker Cottage, Fordingbridge</span>
        </div>
      </footer>

    </main>
  )
}   