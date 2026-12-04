import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function POST(req: Request) {
  console.log('HIT')
  const { name, items, notes } = await req.json()
  console.log('DATA:', name, items, notes)

  const { data, error } = await supabase.from('orders').insert({
  name, items, notes,
}).select().single()

if (error) return NextResponse.json({ error: error.message }, { status: 500 })
return NextResponse.json({ id: data.id }, { status: 201 })   