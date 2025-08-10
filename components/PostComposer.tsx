'use client'
import { useState } from 'react'
import { createPost } from '@/app/actions'

export function PostComposer() {
  const [text, setText] = useState('')
  const [uploading, setUploading] = useState(false)
  const [media, setMedia] = useState<string[]>([])

  async function onUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]; if (!file) return
    const form = new FormData(); form.append('file', file)
    setUploading(true)
    const res = await fetch('/api/upload', { method: 'POST', body: form })
    const json = await res.json(); setUploading(false)
    if (json.url) setMedia(m => [...m, json.url])
    else alert(json.error || 'Upload failed')
  }

  async function submit() {
    await createPost({ text, media_urls: media })
    setText(''); setMedia([])
  }

  return (
    <div className="card mb-4">
      <textarea value={text} onChange={e => setText(e.target.value)} placeholder="What's happening in the neighborhood?" className="input min-h-[80px]" />
      <div className="mt-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <label className="btn cursor-pointer">
            <input type="file" className="hidden" onChange={onUpload} accept="image/*,video/*" />
            {uploading ? 'Uploading…' : 'Add photo/video'}
          </label>
          {media.length > 0 && <span className="text-xs text-muted">{media.length} attached</span>}
        </div>
        <button className="btn" onClick={submit} disabled={!text && media.length===0}>Post</button>
      </div>
    </div>
  )
}