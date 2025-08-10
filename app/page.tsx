import { serverSupabase } from '@/lib/serverClient'
import { PostComposer } from '@/components/PostComposer'
import { PostCard } from '@/components/PostCard'

export default async function Home() {
  const supabase = serverSupabase()
  const { data: posts } = await supabase
    .from('posts')
    .select(`id, text, media_urls, created_at, user_id, author:profiles(id, full_name, handle, avatar_url)`)
    .order('created_at', { ascending: false })
    .limit(50)

  return (
    <div className="space-y-4">
      <PostComposer />
      {(posts ?? []).map((p) => <PostCard key={p.id} post={p} />)}
    </div>
  )
}