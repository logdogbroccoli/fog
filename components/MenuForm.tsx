'use client'

import { useState } from 'react'

const DRINKS = ['Espresso', 'Flat White', 'Latte', 'Americano', 'Cold Brew', 'Cappuccino', 'Breakfast Tea', 'Peppermint Tea', 'Chamomile Tea', 'Earl Grey Tea']
const SIZES = ['Small', 'Medium', 'Large']
const MILKS = ['Whole', 'Semi', 'Oat', 'Almond', 'None']

export function MenuForm() {
  const [name, setName] = useState('')
  const [items, setItems] = useState<Array<{ drink: string; size: string; milk: string }>>([
    { drink: 'Flat White', size: 'Medium', milk: 'Whole' },
  ])
  const [notes, setNotes] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [orderId, setOrderId] = useState<number | null>(null)   
const [loading, setLoading] = useState(false)   
  async function handleSubmit(e: React.FormEvent) {
  e.preventDefault()
  setLoading(true)
  const res = await fetch('/api/orders', {   
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, items, notes }),
    })
    if (res.ok) setSubmitted(true)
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
      <div className="text-center py-12">
        <p className="text-2xl font-medium text-white mb-2">Order sent ✓</p>
        <p className="text-slate-400">We'll have it ready when you arrive.</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">

      {/* Name */}
      <input
        placeholder="Your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
        className="w-full bg-slate-800/60 border border-slate-700 rounded-xl p-4 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-white/20 transition"
      />

      {/* Items */}
      {items.map((item, i) => (
        <div key={i} className="bg-slate-800/40 border border-slate-700/50 rounded-xl p-4 space-y-3">
          <div className="flex gap-2">
            <select
              value={item.drink}
              onChange={(e) => {
                const next = [...items]
                next[i] = { ...item, drink: e.target.value }
                setItems(next)
              }}
              className="flex-1 bg-slate-800 border border-slate-700 rounded-lg p-3 text-white text-sm focus:outline-none focus:ring-2 focus:ring-white/20"
            >
              {DRINKS.map((d) => <option key={d}>{d}</option>)}
            </select>
            <select
              value={item.size}
              onChange={(e) => {
                const next = [...items]
                next[i] = { ...item, size: e.target.value }
                setItems(next)
              }}
              className="bg-slate-800 border border-slate-700 rounded-lg p-3 text-white text-sm focus:outline-none focus:ring-2 focus:ring-white/20"
            >
              {SIZES.map((s) => <option key={s}>{s}</option>)}
            </select>
            <select
              value={item.milk}
              onChange={(e) => {
                const next = [...items]
                next[i] = { ...item, milk: e.target.value }
                setItems(next)
              }}
              className="bg-slate-800 border border-slate-700 rounded-lg p-3 text-white text-sm focus:outline-none focus:ring-2 focus:ring-white/20"
            >
              {MILKS.map((m) => <option key={m}>{m}</option>)}
            </select>
            {items.length > 1 && (
              <button
                type="button"
                onClick={() => setItems(items.filter((_, j) => j !== i))}
                className="text-slate-500 hover:text-red-400 text-xl px-2 transition"
              >
                ×
              </button>
            )}
          </div>
        </div>
      ))}

      {/* Add drink */}
      <button
        type="button"
        onClick={() => setItems([...items, { drink: 'Espresso', size: 'Medium', milk: 'Whole' }])}
        className="text-slate-400 hover:text-white text-sm underline underline-offset-4 transition"
      >
        + Add another drink
      </button>

      {/* Notes */}
      <textarea
        placeholder="Notes (optional)"
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        className="w-full bg-slate-800/60 border border-slate-700 rounded-xl p-4 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-white/20 transition"
        rows={2}
      />

      {/* Submit */}
      <button type="submit" disabled={loading} className="w-full bg-white text-slate-950 rounded-full py-4 font-medium text-lg hover:bg-slate-200 hover:scale-[1.02] hover:shadow-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed">
  {loading ? 'Sending...' : 'Place Order'}
</button>   

    </form>
  )
}    