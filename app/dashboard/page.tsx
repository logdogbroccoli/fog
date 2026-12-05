'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'

const PASSWORD = 'fog2026'

type Order = {
  id: number
  name: string
  items: { drink: string; size: string; milk: string }[]
  notes: string | null
  status: string
  created_at: string
}

export default function Dashboard() {
  const [authed, setAuthed] = useState(false)
  const [pw, setPw] = useState('')
  const [orders, setOrders] = useState<Order[]>([])

  useEffect(() => {
    if (sessionStorage.getItem('fog_auth') === '1') {
      setAuthed(true)
    }
  }, [])

  useEffect(() => {
    if (!authed) return

    supabase.from('orders').select('*').order('created_at', { ascending: false }).then(({ data }) => {
      setOrders(data ?? [])
    })

    const channel = supabase
      .channel('orders')
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'orders' }, (payload) => {
        setOrders((prev) => [payload.new as Order, ...prev])
        new Audio('data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAABBGBguyfHh//hwp3D0i5rL').play()
      })
      .subscribe()

    return () => { supabase.removeChannel(channel) }
  }, [authed])

  useEffect(() => {
    const unlock = () => {
      new Audio('data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAABBGBguyfHh//hwp3D0i5rL').play().catch(() => {})
    }
    window.addEventListener('click', unlock, { once: true })
    return () => window.removeEventListener('click', unlock)
  }, [])

  function checkPw(e: React.FormEvent) {
    e.preventDefault()
    if (pw === PASSWORD) {
      sessionStorage.setItem('fog_auth', '1')
      setAuthed(true)
    }
  }

  if (!authed) {
    return (
      <main className="min-h-screen bg-slate-950 text-white flex items-center justify-center p-6">
        <form onSubmit={checkPw} className="space-y-4 text-center">
          <h1 className="text-2xl font-bold mb-6">Fog — Back of House</h1>
          <input
            type="password"
            value={pw}
            onChange={(e) => setPw(e.target.value)}
            placeholder="Password"
            className="w-full bg-slate-800/60 border border-slate-700 rounded-xl p-4 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-white/20 text-center"
            autoFocus
          />
          <button
            type="submit"
            className="w-full bg-white text-slate-950 rounded-full py-3 font-medium hover:bg-slate-200 transition"
          >
            Enter
          </button>
        </form>
      </main>
    )
  }

  async function markReady(id: number) {
    await supabase.from('orders').update({ status: 'ready' }).eq('id', id)
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status: 'ready' } : o)))
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white p-6 pt-20">
      <div className="max-w-2xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">Orders</h1>
          <div className="flex gap-4">
            <button
              onClick={async () => {
                await supabase.from('orders').delete().neq('id', 0)
                setOrders([])
              }}
              className="text-slate-400 hover:text-red-400 text-sm transition"
            >
              Clear All
            </button>
            <button
              onClick={() => { sessionStorage.removeItem('fog_auth'); setAuthed(false) }}
              className="text-slate-400 hover:text-white text-sm transition"
            >
              Log out
            </button>
          </div>
        </div>
        <div className="space-y-3">
          {orders.length === 0 && <p className="text-slate-400">No orders yet.</p>}
          {orders.map((order) => (
            <div
              key={order.id}
              className={`border rounded-xl p-4 ${
                order.status === 'new' ? 'border-red-400/30 bg-red-950/20' : 'border-green-400/30 bg-green-950/20'
              }`}
            >
              <div className="flex justify-between items-start">
                <div>
                  <p className="font-bold">#{order.id} — {order.name}</p>
                  <ul className="text-sm mt-1 text-slate-300">
                    {order.items.map((item, i) => (
                      <li key={i}>{item.drink} ({item.size}, {item.milk})</li>
                    ))}
                  </ul>
                  {order.notes && <p className="text-sm text-slate-400 mt-1">"{order.notes}"</p>}
                </div>
                <div className="text-right">
                  <p className="text-xs text-slate-400">
                    {new Date(order.created_at).toLocaleTimeString()}
                  </p>
                  {order.status === 'new' && (
                    <button
                      onClick={() => markReady(order.id)}
                      className="mt-2 bg-green-600 text-white text-sm rounded-full px-4 py-1.5 hover:bg-green-500 transition"
                    >
                      Mark Ready
                    </button>
                  )}
                  {order.status === 'ready' && (
                    <button
                      onClick={async () => {
                        await supabase.from('orders').delete().eq('id', order.id)
                        setOrders((prev) => prev.filter((o) => o.id !== order.id))
                      }}
                      className="mt-2 bg-gray-600 text-white text-sm rounded-full px-4 py-1.5 hover:bg-gray-500 transition"
                    >
                      Collected
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}   