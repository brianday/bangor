import { rsvp } from '@/app/actions'

export function EventCard({ event }: { event: any }) {
  async function go() { 'use server'; await rsvp(event.id, 'going') }
  async function maybe() { 'use server'; await rsvp(event.id, 'interested') }

  return (
    <article className="card space-y-2">
      <h3 className="text-lg font-semibold">{event.title}</h3>
      <p className="text-muted text-sm">{new Date(event.starts_at).toLocaleString()} @ {event.location}</p>
      {event.description && <p className="whitespace-pre-wrap">{event.description}</p>}

      <div className="flex gap-2">
        <form action={go}><button className="btn">Going</button></form>
        <form action={maybe}><button className="btn">Interested</button></form>
      </div>
    </article>
  )
}