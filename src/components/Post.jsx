const s = {
  post: { padding:'16px', borderBottom:'1px solid #2f3336', display:'flex', gap:'12px', alignItems:'flex-start' },
  avatar: { width:'40px', height:'40px', borderRadius:'50%', background:'#1d9bf0', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0, fontSize:'18px', fontWeight:700 },
  body: { flex:1, minWidth:0 },
  header: { display:'flex', gap:'8px', alignItems:'center', marginBottom:'4px' },
  email: { fontWeight:700, fontSize:'15px', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' },
  time: { color:'#71767b', fontSize:'13px', flexShrink:0 },
  content: { fontSize:'15px', lineHeight:'1.5', wordBreak:'break-word' },
  deleteBtn: { background:'none', border:'none', color:'#71767b', fontSize:'18px', padding:'4px 8px', borderRadius:'4px', marginLeft:'auto' },
}

function timeAgo(dateStr) {
  const diff = Date.now() - new Date(dateStr).getTime()
  const mins = Math.floor(diff / 60000)
  if (mins < 1) return 'たった今'
  if (mins < 60) return `${mins}分前`
  const hours = Math.floor(mins / 60)
  if (hours < 24) return `${hours}時間前`
  return `${Math.floor(hours / 24)}日前`
}

export default function Post({ post, currentUserId, onDelete }) {
  const initial = post.user_email ? post.user_email[0].toUpperCase() : '?'
  return (
    <div style={s.post}>
      <div style={s.avatar}>{initial}</div>
      <div style={s.body}>
        <div style={s.header}>
          <span style={s.email}>{post.user_email}</span>
          <span style={s.time}>{timeAgo(post.created_at)}</span>
          {currentUserId === post.user_id && (
            <button style={s.deleteBtn} onClick={() => onDelete(post.id)} title="削除">✕</button>
          )}
        </div>
        <div style={s.content}>{post.content}</div>
      </div>
    </div>
  )
}
