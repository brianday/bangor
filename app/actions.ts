'use server'
import { serverSupabase } from '@/lib/serverClient'
import { revalidatePath } from 'next/cache'

export async function upsertProfile(data: { full_name?: string; handle?: string; neighborhood?: string; avatar_url?: string }) {
  const supabase = serverSupabase(); const { data: { user } } = await supabase.auth.getUser(); if (!user) throw new Error('Not signed in')
  await supabase.from('profiles').upsert({ id: user.id, ...data })
  revalidatePath('/');
}

export async function createPost(input: { text?: string; media_urls?: string[]; visibility?: string }) {
  const supabase = serverSupabase(); const { data: { user } } = await supabase.auth.getUser(); if (!user) throw new Error('Not signed in')
  await supabase.from('posts').insert({ user_id: user.id, text: input.text ?? '', media_urls: input.media_urls ?? [], visibility: input.visibility ?? 'public' })
  revalidatePath('/')
}

export async function deletePost(id: string) {
  const supabase = serverSupabase(); await supabase.from('posts').delete().eq('id', id)
  revalidatePath('/')
}

export async function addComment(post_id: string, text: string) {
  const supabase = serverSupabase(); const { data: { user } } = await supabase.auth.getUser(); if (!user) throw new Error('Not signed in')
  await supabase.from('comments').insert({ post_id, user_id: user.id, text })
  revalidatePath('/')
}

export async function react(post_id: string, type: 'like'|'love'|'smile') {
  const supabase = serverSupabase(); const { data: { user } } = await supabase.auth.getUser(); if (!user) throw new Error('Not signed in')
  await supabase.from('reactions').upsert({ post_id, user_id: user.id, type })
  revalidatePath('/')
}

export async function createEvent(input: { title: string; description?: string; starts_at: string; ends_at?: string; location?: string }) {
  const supabase = serverSupabase(); const { data: { user } } = await supabase.auth.getUser(); if (!user) throw new Error('Not signed in')
  await supabase.from('events').insert({ host_id: user.id, ...input })
  revalidatePath('/events')
}

export async function rsvp(event_id: string, status: 'going'|'interested') {
  const supabase = serverSupabase(); const { data: { user } } = await supabase.auth.getUser(); if (!user) throw new Error('Not signed in')
  await supabase.from('event_rsvps').upsert({ event_id, user_id: user.id, status })
  revalidatePath('/events')
}