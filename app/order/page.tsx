import { MenuForm } from '@/components/MenuForm'

const CURRENT_BEAN = {
  origin: "Colombia",
  region: "Nariño",
  notes: "Milk chocolate, caramel, red fruit",
  roaster: "Triple Co",
};

export default function OrderPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white p-6 pt-20">
      <div className="max-w-md mx-auto">
        <h1 className="text-4xl font-bold tracking-tighter mb-2">Order</h1>
        <p className="text-slate-400 mb-4">Pick your drinks, we'll have them ready.</p>

        <div className="mb-6 p-4 bg-slate-800/30 border border-slate-700/50 rounded-xl">
          <p className="text-xs tracking-[0.2em] uppercase text-slate-400 mb-1">Today's bean</p>
          <p className="text-sm text-slate-300">
            {CURRENT_BEAN.origin}, {CURRENT_BEAN.region} — {CURRENT_BEAN.notes}. Roasted by {CURRENT_BEAN.roaster}.
          </p>
        </div>

        <MenuForm />
      </div>
    </main>
  )
}   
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