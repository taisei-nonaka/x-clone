import { useState } from 'react'
import { supabase } from '../supabase'

const s = {
  container: { display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', minHeight:'100vh', padding:'20px' },
  logo: { fontSize:'48px', marginBottom:'40px' },
  card: { background:'#16181c', borderRadius:'16px', padding:'32px', width:'100%', maxWidth:'400px', border:'1px solid #2f3336' },
  title: { fontSize:'24px', fontWeight:700, marginBottom:'24px', textAlign:'center' },
  tabs: { display:'flex', marginBottom:'24px', gap:'8px' },
  tab: (a) => ({ flex:1, padding:'10px', border:'none', borderRadius:'8px', background:a?'#1d9bf0':'#2f3336', color:'#fff', fontWeight:600, fontSize:'14px', cursor:'pointer' }),
  label: { fontSize:'14px', color:'#71767b', marginBottom:'6px', display:'block' },
  input: { width:'100%', padding:'12px', background:'#000', border:'1px solid #2f3336', borderRadius:'8px', color:'#e7e9ea', fontSize:'16px', outline:'none', marginBottom:'16px', display:'block' },
  btn: { width:'100%', padding:'12px', background:'#1d9bf0', border:'none', borderRadius:'24px', color:'#fff', fontWeight:700, fontSize:'16px' },
  error: { color:'#f4212e', fontSize:'14px', marginBottom:'12px', textAlign:'center' },
  success: { color:'#00ba7c', fontSize:'14px', marginBottom:'12px', textAlign:'center' },
}

export default function Login() {
  const [tab, setTab] = useState('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setMessage('')
    setLoading(true)
    if (tab === 'login') {
      const { error } = await supabase.auth.signInWithPassword({ email, password })
      if (error) setError(error.message)
    } else {
      const { error } = await supabase.auth.signUp({ email, password })
      if (error) setError(error.message)
      else setMessage('確認メールを送信しました。受信ボックスを確認してください。')
    }
    setLoading(false)
  }

  return (
    <div style={s.container}>
      <div style={s.logo}>𝕏</div>
      <div style={s.card}>
        <div style={s.title}>X クローン</div>
        <div style={s.tabs}>
          <button style={s.tab(tab==='login')} onClick={()=>setTab('login')}>ログイン</button>
          <button style={s.tab(tab==='signup')} onClick={()=>setTab('signup')}>新規登録</button>
        </div>
        <form onSubmit={handleSubmit}>
          <label style={s.label}>メールアドレス</label>
          <input style={s.input} type="email" value={email} onChange={e=>setEmail(e.target.value)} required />
          <label style={s.label}>パスワード</label>
          <input style={s.input} type="password" value={password} onChange={e=>setPassword(e.target.value)} required minLength={6} />
          {error && <div style={s.error}>{error}</div>}
          {message && <div style={s.success}>{message}</div>}
          <button style={s.btn} type="submit" disabled={loading}>
            {loading ? '処理中...' : tab==='login' ? 'ログイン' : '登録する'}
          </button>
        </form>
      </div>
    </div>
  )
}
