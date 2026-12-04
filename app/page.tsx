import Link from 'next/link'
import Image from 'next/image'

const CURRENT_BEAN = {
  producer: "Jose Gomez & Pablo Guerrero",
  origin: "Colombia",
  region: "Nariño",
  variety: "Caturra",
  altitude: "1900m",
  process: "Fully washed",
  notes: "Strong milk chocolate, sticky caramel, juicy red fruit kick",
  roaster: "Triple Co",
};

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white flex flex-col pt-16">

      {/* Hero */}
      <section className="min-h-[80vh] flex flex-col items-center justify-center p-6 text-center relative overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/hero.jpg"
            alt="Steaming cup of coffee"
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-slate-950/40" />
        </div>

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

      {/* Our Beans */}
      <section className="px-6 pb-4">
        <div className="max-w-md mx-auto p-5 bg-slate-800/30 border border-slate-700/50 rounded-xl">
          <h2 className="text-xs tracking-[0.3em] uppercase text-slate-400 mb-3">Our Beans</h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            <span className="font-medium text-white">This week:</span>{" "}
            {CURRENT_BEAN.process}. {CURRENT_BEAN.origin}, {CURRENT_BEAN.region} ({CURRENT_BEAN.variety}, {CURRENT_BEAN.altitude}).{" "}
            {CURRENT_BEAN.notes}. Roasted by {CURRENT_BEAN.roaster}.
          </p>
          <p className="text-xs text-slate-400 mt-2">
            Produced by {CURRENT_BEAN.producer}
          </p>
        </div>
      </section>

      {/* This week */}
      <section className="py-8 px-6">
        <div className="max-w-md mx-auto text-center">
          <p className="text-xs tracking-[0.3em] uppercase text-slate-400 mb-2">This week</p>
          <p className="text-lg font-medium text-white">Spiced Fog Latte</p>
          <p className="text-slate-400 text-sm mt-1">Cinnamon, clove, steamed milk · £5.00</p>
        </div>
      </section>

      {/* Map */}
      <section className="py-12 px-6">
        <div className="max-w-md mx-auto">
          <h2 className="text-xs tracking-[0.3em] uppercase text-slate-400 mb-4 text-center">Find us</h2>
          <div className="rounded-xl overflow-hidden border border-slate-800">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d549.2942901967315!2d-1.797510860554928!3d50.92738187807444!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x48739135c349b8d5%3A0x3df761941b45848b!2sFordingbridge!5e1!3m2!1sen!2suk!4v1796405262535!5m2!1sen!2suk"
              className="w-full h-48 grayscale invert hue-rotate-180 contrast-90 opacity-80"
              title="Fog location"
              loading="lazy"
            />
          </div>
          <p className="text-center text-slate-400 text-sm mt-3">Woodpecker Cottage, Fordingbridge</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-8 px-6">
        <div className="max-w-md mx-auto flex justify-between items-center text-sm text-slate-400">
          <span>Mon–Sun · 7am–3pm</span>
          <a href="mailto:hello@fog.cafe" className="hover:text-white transition">hello@fog.cafe</a>
          <a href="https://maps.app.goo.gl/cFikxDnAodbuSgBBA" target="_blank" className="hover:text-white transition">Directions</a>
        </div>
      </footer>

    </main>
  )
}   