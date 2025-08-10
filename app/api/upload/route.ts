import { NextRequest, NextResponse } from 'next/server'
import { serverSupabase } from '@/lib/serverClient'
import { randomUUID } from 'crypto'

export async function POST(req: NextRequest) {
  const supabase = serverSupabase()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const form = await req.formData()
  const file = form.get('file') as File | null
  if (!file) return NextResponse.json({ error: 'No file' }, { status: 400 })

  const arrayBuffer = await file.arrayBuffer()
  const path = `${user.id}/${randomUUID()}-${file.name}`
  const { error } = await supabase.storage.from('media').upload(path, Buffer.from(arrayBuffer), { contentType: file.type, upsert: false })
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })

  const { data: url } = supabase.storage.from('media').getPublicUrl(path)
  return NextResponse.json({ url: url.publicUrl })
}