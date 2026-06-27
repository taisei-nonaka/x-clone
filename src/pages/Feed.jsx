import { useEffect, useState } from 'react'
import { supabase } from '../supabase'
import Post from '../components/Post'

const s = {
  container: { maxWidth:'600px', margin:'0 auto', minHeight:'100vh', borderLeft:'1px solid #2f3336', borderRight:'1px solid #2f3336' },
  header: { position:'sticky', top:0, background:'rgba(0,0,0,0.8)', backdropFilter:'blur(12px)', padding:'16px', borderBottom:'1px solid #2f3336', display:'flex', justifyContent:'space-between', alignItems:'center', zIndex:10 },
  title: { fontWeight:700, fontSize:'20px' },
  logoutBtn: { background:'none', border:'1px solid #2f3336', color:'#e7e9ea', padding:'8px 16px', borderRadius:'24px', fontSize:'14px', cursor:'pointer' },
  composer: { padding:'16px', borderBottom:'1px solid #2f3336', display:'flex', gap:'12px' },
  avatar: { width:'40px', height:'40px', borderRadius:'50%', background:'#1d9bf0', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0, fontSize:'18px', fontWeight:700, color:'#fff' },
  composerRight: { flex:1 },
  textarea: { width:'100%', background:'transparent', border:'none', color:'#e7e9ea', fontSize:'18px', resize:'none', outline:'none', minHeight:'80px', lineHeight:'1.5' },
  composerFooter: { display:'flex', justifyContent:'flex-end', alignItems:'center', marginTop:'8px' },
  tweetBtn: (dis) => ({ background:dis?'#0a5a8a':'#1d9bf0', border:'none', borderRadius:'24px', color:'#fff', fontWeight:700, fontSize:'15px', padding:'10px 20px', opacity:dis?0.6:1, cursor:dis?'not-allowed':'pointer' }),
  empty: { padding:'40px', textAlign:'center', color:'#71767b' },
}

export default function Feed({ session }) {
  const [posts, setPosts] = useState([])
  const [content, setContent] = useState('')
  const [posting, setPosting] = useState(false)

  useEffect(() => { loadPosts() }, [])

  async function loadPosts() {
    const { data } = await supabase
      .from('posts')
      .select('*')
      .order('created_at', { ascending: false })
    if (data) setPosts(data)
  }

  async function handlePost(e) {
    e.preventDefault()
    if (!content.trim() || posting) return
    setPosting(true)
    const { error } = await supabase.from('posts').insert({
      content: content.trim(),
      user_id: session.user.id,
      user_email: session.user.email,
    })
    if (!error) {
      setContent('')
      await loadPosts()
    }
    setPosting(false)
  }

  async function handleDelete(id) {
    await supabase.from('posts').delete().eq('id', id)
    setPosts(prev => prev.filter(p => p.id !== id))
  }

  const initial = session.user.email[0].toUpperCase()
  const remaining = 280 - content.length

  return (
    <div style={s.container}>
      <div style={s.header}>
        <span style={s.title}>ホーム</span>
        <button style={s.logoutBtn} onClick={() => supabase.auth.signOut()}>ログアウト</button>
      </div>

      <div style={s.composer}>
        <div style={s.avatar}>{initial}</div>
        <div style={s.composerRight}>
          <textarea
            style={s.textarea}
            placeholder="いまどうしてる？"
            value={content}
            onChange={e => setContent(e.target.value)}
            maxLength={280}
          />
          <div style={s.composerFooter}>
            <span style={{ color:remaining<20?'#f4212e':'#71767b', fontSize:'14px', marginRight:'12px' }}>
              {remaining}
            </span>
            <button
              style={s.tweetBtn(!content.trim() || posting)}
              onClick={handlePost}
              disabled={!content.trim() || posting}
            >
              {posting ? '投稿中...' : 'ポストする'}
            </button>
          </div>
        </div>
      </div>

      {posts.length === 0
        ? <div style={s.empty}>まだ投稿がありません</div>
        : posts.map(post => (
          <Post key={post.id} post={post} currentUserId={session.user.id} onDelete={handleDelete} />
        ))
      }
    </div>
  )
}
