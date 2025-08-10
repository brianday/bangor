import Link from 'next/link'
import { serverSupabase } from '@/lib/serverClient'
import { EventCard } from '@/components/EventCard'

export default async function EventsPage() {
  const supabase = serverSupabase()
  const { data: events } = await supabase.from('events').select('*').order('starts_at', { ascending: true })
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold">Events</h1>
        <Link className="btn" href="/events/new">Create event</Link>
      </div>
      {(events ?? []).map(e => <EventCard key={e.id} event={e} />)}
    </div>
  )
}