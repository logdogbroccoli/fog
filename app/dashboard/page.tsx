'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'   

type Order = {
  id: number
  name: string
  items: { drink: string; size: string; milk: string }[]
  notes: string | null
  status: string
  created_at: string
}

export default function Dashboard() {
  const [orders, setOrders] = useState<Order[]>([])

  useEffect(() => {
    // Initial load
    supabase.from('orders').select('*').order('created_at', { ascending: false }).then(({ data }) => {
      setOrders(data ?? [])
    })

    // Real-time subscription
    const channel = supabase
      .channel('orders')
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'orders' }, (payload) => {
        setOrders((prev) => [payload.new as Order, ...prev])
      })
      .subscribe()

    return () => { supabase.removeChannel(channel) }
  }, [])

  async function markReady(id: number) {
    await supabase.from('orders').update({ status: 'ready' }).eq('id', id)
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status: 'ready' } : o)))
  }

  return (
    <main className="p-6 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Orders</h1>
      <div className="space-y-3">
        {orders.length === 0 && <p>No orders yet.</p>}
        {orders.map((order) => (
          <div
            key={order.id}
            className={`border rounded p-4 ${
              order.status === 'new' ? 'border-red-300 bg-red-50' : 'border-green-300 bg-green-50'
            }`}
          >
            <div className="flex justify-between items-start">
              <div>
                <p className="font-bold">{order.name}</p>
                <ul className="text-sm mt-1">
                  {order.items.map((item, i) => (
                    <li key={i}>
                      {item.drink} ({item.size}, {item.milk})
                    </li>
                  ))}
                </ul>
                {order.notes && <p className="text-sm text-gray-500 mt-1">"{order.notes}"</p>}
              </div>
              <div className="text-right">
                <p className="text-xs text-gray-400">
                  {new Date(order.created_at).toLocaleTimeString()}
                </p>
                {order.status === 'new' && (
                  <button
                    onClick={() => markReady(order.id)}
                    className="mt-2 bg-green-600 text-white text-sm rounded px-3 py-1"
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
    className="mt-2 bg-gray-600 text-white text-sm rounded px-3 py-1"
  >
    Collected
  </button>
)}   
              </div>
            </div>
          </div>
        ))}
      </div>
    </main>
  )
}   