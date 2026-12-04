'use client'

import { useState } from 'react'

const DRINKS = ['Espresso', 'Flat White', 'Latte', 'Americano', 'Cold Brew', 'Breakfast Tea', 'Chamomile Tea', 'Peppermint Tea']
const SIZES = ['Small', 'Medium', 'Large']
const MILKS = ['Whole', 'Semi', 'Oat', 'Almond', 'None']

export function MenuForm() {
  const [name, setName] = useState('')
  const [items, setItems] = useState<Array<{ drink: string; size: string; milk: string }>>([
    { drink: 'Flat White', size: 'Medium', milk: 'Whole' },
  ])
  const [notes, setNotes] = useState('')
  const [submitted, setSubmitted] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const res = await fetch('/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, items, notes }),
    })
    if (res.ok) setSubmitted(true)
  }

  if (submitted) {
    return <p className="text-green-600 font-medium">Order sent! We'll have it ready.</p>
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <input
        placeholder="Your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
        className="w-full border rounded p-2"
      />

      {items.map((item, i) => (
        <div key={i} className="flex gap-2">
          <select
            value={item.drink}
            onChange={(e) => {
              const next = [...items]
              next[i] = { ...item, drink: e.target.value }
              setItems(next)
            }}
            className="flex-1 border rounded p-2"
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
            className="border rounded p-2"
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
            className="border rounded p-2"
          >
            {MILKS.map((m) => <option key={m}>{m}</option>)}
          </select>
          {items.length > 1 && (
            <button type="button" onClick={() => setItems(items.filter((_, j) => j !== i))}>
              ×
            </button>
          )}
        </div>
      ))}

      <button
        type="button"
        onClick={() => setItems([...items, { drink: 'Espresso', size: 'Medium', milk: 'Whole' }])}
        className="text-sm underline"
      >
        + Add another drink
      </button>

      <textarea
        placeholder="Notes (optional)"
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        className="w-full border rounded p-2"
        rows={2}
      />

      <button type="submit" className="w-full bg-black text-white rounded p-3 font-medium">
        Place Order
      </button>
    </form>
  )
}   