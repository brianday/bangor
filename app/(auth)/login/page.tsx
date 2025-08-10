'use client'
import { useState } from 'react'
import { supabase } from '@/lib/supabaseClient'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)
  const [code, setCode] = useState('')

  async function sendLink(e: React.FormEvent) {
    e.preventDefault()
    if (code) localStorage.setItem('invite_code', code)
    const { error } = await supabase.auth.signInWithOtp({email,options: { emailRedirectTo: `${window.location.origin}/login`  } })
    if (error) alert(error.message); else setSent(true)
  }

  return (
    <div className="mx-auto max-w-md card">
      <h1 className="text-xl font-semibold mb-4">Sign in</h1>
      {sent ? (
        <p>Check <b>{email}</b> for your sign-in link.</p>
      ) : (
        <form onSubmit={sendLink} className="space-y-3">
          <input className="input" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@email.com" required />
          <input className="input" placeholder="Invite code (if required)" value={code} onChange={e=>setCode(e.target.value)} />
          <button className="btn w-full" type="submit">Send magic link</button>
        </form>
      )}
      <p className="text-xs text-muted mt-3">By continuing you agree to our community rules.</p>
    </div>
  )
}
