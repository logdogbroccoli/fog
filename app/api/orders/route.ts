import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function POST(req: Request) {
  const { name, items, notes } = await req.json()

  const { data, error } = await supabase.from('orders').insert({
    name, items, notes,
  }).select().single()
import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

const NTFY_TOPIC = 'fog-coffee-xyz-2026'

export async function POST(req: Request) {
  const { name, items, notes } = await req.json()

  const { data, error } = await supabase.from('orders').insert({
    name, items, notes,
  }).select().single()

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })

  // Send push notification
  const drinkList = items.map((i: any) => `${i.drink} (${i.size}, ${i.milk})`).join(', ')
  await fetch(`https://ntfy.sh/${NTFY_TOPIC}`, {
    method: 'POST',
    body: `Order #${data.id} — ${name}\n${drinkList}${notes ? `\nNotes: ${notes}` : ''}`,
    headers: {
      'Title': 'New Order',
      'Priority': 'high',
      'Tags': 'coffee',
    },
  })

  return NextResponse.json({ id: data.id }, { status: 201 })
}   
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ id: data.id }, { status: 201 })
}   