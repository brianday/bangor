'use client'
import { useState } from 'react'
import { createEvent } from '@/app/actions'

export default function NewEvent() {
  const [title, setTitle] = useState('')
  const [starts, setStarts] = useState('')
  const [location, setLocation] = useState('')
  const [description, setDescription] = useState('')

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    await createEvent({ title, starts_at: starts, location, description })
    window.location.href = '/events'
  }

  return (
    <form onSubmit={submit} className="card space-y-3">
      <h1 className="text-xl font-semibold">New event</h1>
      <input className="input" placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} required />
      <input className="input" type="datetime-local" value={starts} onChange={e => setStarts(e.target.value)} required />
      <input className="input" placeholder="Location" value={location} onChange={e => setLocation(e.target.value)} />
      <textarea className="input min-h-[100px]" placeholder="Description" value={description} onChange={e => setDescription(e.target.value)} />
      <button className="btn" type="submit">Create</button>
    </form>
  )
}