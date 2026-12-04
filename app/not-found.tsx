import Link from 'next/link'

export default function NotFound() {
  return (
    <main className="min-h-screen bg-slate-950 text-white flex flex-col items-center justify-center p-6 pt-16">
      <h1 className="text-6xl font-bold mb-4">404</h1>
      <p className="text-slate-400 mb-8">Lost in the fog.</p>
      <Link href="/" className="bg-white text-slate-950 px-6 py-3 rounded-full font-medium hover:bg-slate-200 transition">
        Go home
      </Link>
    </main>
  )
}   