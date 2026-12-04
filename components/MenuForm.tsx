'use client'

import { useState } from 'react'

const DRINKS = [
  { name: 'Flat White', desc: 'Ristretto, silky milk' },
  { name: 'Latte', desc: 'Espresso, steamed milk' },
  { name: 'Cortado', desc: 'Equal parts espresso and warm milk' },
  { name: 'Cold Brew', desc: '18-hour steep, over ice' },
  { name: 'Tea', desc: 'Ask which one' },
  { name: 'Spiced Fog Latte', desc: 'Cinnamon, clove, steamed milk' },
]

const SIZES = ['Small', 'Medium', 'Large']
const MILKS = ['Whole', 'Semi', 'Oat', 'Almond', 'None']

type Item = { name: string; size: string; milk: string }

export function MenuForm() {
  const [name, setName] = useState('')
  const [items, setItems] = useState<Item[]>([])
  const [notes, setNotes] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [orderId, setOrderId] = useState<number | null>(null)
  const [loading, setLoading] = useState(false)

  function toggleDrink(drinkName: string) {
    setItems((prev) => {
      if (prev.find((i) => i.name === drinkName)) {
        return prev.filter((i) => i.name !== drinkName)
      }
      return [...prev, { name: drinkName, size: 'Medium', milk: 'Whole' }]
    })
  }

  function updateItem(index: number, field: 'size' | 'milk', value: string) {
    setItems((prev) => prev.map((item, i) => (i === index ? { ...item, [field]: value } : item)))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    const res = await fetch('/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, items, notes }),
    })
    if (res.ok) {
      const json = await res.json()
      setOrderId(json.id)
      setSubmitted(true)
    }
    setLoading(false)
  }

  if (submitted) {
    return (
      <div className="text-center py-12 space-y-4">
        <p className="text-5xl font-bold text-white">#{orderId}</p>
        <p className="text-slate-400">We'll have it ready when you arrive.</p>
        <a
          href={`https://wa.me/?text=I'm%20getting%20coffee%20at%20Fog%20—%20order%20%23${orderId}.%20https://fog.cafe`}
          target="_blank"
          className="inline-block bg-green-600 text-white px-6 py-3 rounded-full text-sm font-medium hover:bg-green-500 transition"
        >
          Share on WhatsApp
        </a>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">

      <input
        placeholder="Your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
        className="w-full bg-slate-800/60 border border-slate-700 rounded-xl p-4 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-white/20 transition"
      />

      {/* Drink cards */}
      <div className="space-y-3">
        {DRINKS.map((drink) => {
          const itemIndex = items.findIndex((i) => i.name === drink.name)
          const selected = itemIndex !== -1
          const item = selected ? items[itemIndex] : null

          return (
            <button
              key={drink.name}
              type="button"
              onClick={() => toggleDrink(drink.name)}
              className={`w-full text-left p-4 rounded-xl border transition-all duration-200 ${
                selected
                  ? 'bg-slate-800/60 border-white/40 scale-[1.02]'
                  : 'bg-slate-800/30 border-slate-700/50 hover:border-slate-600'
              }`}
            >
              <div className="flex justify-between items-center">
                <span className="font-medium text-white">{drink.name}</span>
                {selected && <span className="text-white text-lg">✓</span>}
              </div>
              <p className="text-slate-400 text-sm mt-0.5">{drink.desc}</p>

              {selected && item && (
                <div className="mt-3 space-y-2">
                  <div className="flex flex-wrap gap-2">
                    {SIZES.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={(e) => { e.stopPropagation(); updateItem(itemIndex, 'size', s) }}
                        className={`px-3 py-1 rounded-full text-xs border transition ${
                          item.size === s
                            ? 'bg-white text-slate-950 border-white'
                            : 'bg-transparent text-slate-400 border-slate-600'
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {MILKS.map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={(e) => { e.stopPropagation(); updateItem(itemIndex, 'milk', m) }}
                        className={`px-3 py-1 rounded-full text-xs border transition ${
                          item.milk === m
                            ? 'bg-white text-slate-950 border-white'
                            : 'bg-transparent text-slate-400 border-slate-600'
                        }`}
                      >
                        {m}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </button>
          )
        })}
      </div>

      {/* Order summary */}
      {items.length > 0 && (
        <div className="bg-slate-800/30 border border-slate-700/50 rounded-xl p-4">
          <p className="text-xs tracking-[0.2em] uppercase text-slate-400 mb-2">Your order</p>
          <ul className="text-sm text-slate-300 space-y-1">
            {items.map((item, i) => (
              <li key={i}>{item.name} — {item.size}, {item.milk}</li>
            ))}
          </ul>
        </div>
      )}

      <textarea
        placeholder="Notes (optional)"
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        className="w-full bg-slate-800/60 border border-slate-700 rounded-xl p-4 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-white/20 transition"
        rows={2}
      />

      <button
        type="submit"
        disabled={loading || items.length === 0}
        className="w-full bg-white text-slate-950 rounded-full py-4 font-medium text-lg hover:bg-slate-200 hover:scale-[1.02] hover:shadow-lg transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100"
      >
        {loading ? 'Sending...' : items.length === 0 ? 'Pick a drink' : 'Place Order'}
      </button>

    </form>
  )
}   