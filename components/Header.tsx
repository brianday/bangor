'use client'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabaseClient'

export function Header() {
  const [email, setEmail] = useState<string | null>(null)
  useEffect(() => {
    const sub = supabase.auth.onAuthStateChange((_e, session) => setEmail(session?.user.email ?? null))
    supabase.auth.getSession().then(({ data }) => setEmail(data.session?.user.email ?? null))
    return () => sub.data.subscription.unsubscribe()
  }, [])

  return (
    <header className="border-b border-gray-200 dark:border-gray-800">
      <div className="container flex items-center justify-between py-3">
        <Link href="/" className="flex items-center gap-2">
          <img src="/logo.svg" alt="logo" className="h-6" />
          <span className="font-semibold">{process.env.NEXT_PUBLIC_SITE_NAME || 'LocalTown'}</span>
        </Link>
        <nav className="flex items-center gap-3 text-sm">
          <Link href="/events" className="text-muted hover:underline">Events</Link>
          {email ? (
            <button className="btn" onClick={() => supabase.auth.signOut()}>Sign out</button>
          ) : (
            <Link className="btn" href="/login">Sign in</Link>
          )}
        </nav>
      </div>
    </header>
  )
}