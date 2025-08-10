import { addComment, deletePost, react } from '@/app/actions'

export async function PostCard({ post }: { post: any }) {
  const media = post.media_urls as string[] | null

  async function onReact(type: 'like'|'love'|'smile') { 'use server'; await react(post.id, type) }
  async function onDelete() { 'use server'; await deletePost(post.id) }
  async function onComment(formData: FormData) {
    'use server';
    const text = String(formData.get('text') || '')
    if (text.trim()) await addComment(post.id, text)
  }

  return (
    <article className="card space-y-3">
      <header className="flex items-center gap-3">
        <img src={post.author?.avatar_url || '/logo.svg'} alt="avatar" className="h-8 w-8 rounded-full" />
        <div>
          <div className="font-medium">{post.author?.full_name || post.author?.handle || 'Neighbor'}</div>
          <div className="text-xs text-muted">{new Date(post.created_at).toLocaleString()}</div>
        </div>
      </header>

      {post.text && <p className="whitespace-pre-wrap">{post.text}</p>}

      {media && media.length > 0 && (
        <div className="grid grid-cols-2 gap-2">
          {media.map((m: string) => (
            <div key={m} className="overflow-hidden rounded-xl border border-gray-200 dark:border-gray-800">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={m} alt="media" className="w-full object-cover" />
            </div>
          ))}
        </div>
      )}

      <form action={onComment} className="flex items-center gap-2">
        <input name="text" className="input" placeholder="Write a comment…" />
        <button className="btn" type="submit">Send</button>
      </form>

      <div className="flex items-center gap-2 text-sm">
        <form action={onReact.bind(null, 'like')}><button className="btn">👍 Like</button></form>
        <form action={onReact.bind(null, 'love')}><button className="btn">❤️ Love</button></form>
        <form action={onReact.bind(null, 'smile')}><button className="btn">😀 Smile</button></form>
        <div className="ml-auto">
          <form action={onDelete}><button className="btn">Delete</button></form>
        </div>
      </div>
    </article>
  )
}