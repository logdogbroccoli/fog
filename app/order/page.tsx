import { MenuForm } from '@/components/MenuForm'

export default function OrderPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white p-6 pt-20">
      <div className="max-w-md mx-auto">
        <h1 className="text-4xl font-bold tracking-tighter mb-2">Order</h1>
        <p className="text-slate-400 mb-8">Pick your drinks, we'll have them ready.</p>
        <MenuForm />
      </div>
    </main>
  )
}