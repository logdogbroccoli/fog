import Link from 'next/link'

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
      <h1 className="text-5xl font-bold tracking-tight">Fog</h1>
      <p className="mt-4 text-lg text-gray-600 max-w-sm">
        Specialty coffee, brewed in the morning fog.
      </p>
      <Link
        href="/order"
        className="mt-8 bg-black text-white px-8 py-3 rounded font-medium"
      >
        Order Now
      </Link>
    </main>
  )
}   