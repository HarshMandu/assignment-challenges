import React, {useState} from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import styles from './CreatePost.module.css'

export default function CreatePost(){
  const [title,setTitle] = useState('')
  const [body,setBody] = useState('')
  const [loading,setLoading] = useState(false)
  const [error,setError] = useState(null)
  const navigate = useNavigate()

  const canSubmit = title.trim().length > 0 && body.length <= 1000

  async function handleSubmit(e){
    e.preventDefault()
    setError(null)
    if(!canSubmit) return
    try{
      setLoading(true)
      const res = await axios.post('https://jsonplaceholder.typicode.com/posts',{title,body})
      // Persist created post on client so it appears in the posts list (JSONPlaceholder is a fake API and doesn't persist)
      try{
        const stored = JSON.parse(localStorage.getItem('created_posts') || '[]')
        stored.unshift(res.data)
        localStorage.setItem('created_posts', JSON.stringify(stored))
      }catch(e){ /* ignore storage errors */ }

      alert('Post created successfully')
      navigate('/posts')
    }catch(err){
      setError('Failed to submit post')
    }finally{setLoading(false)}
  }

  return (
    <div className="card" style={{padding:18}}>
      <h3>Create New Post</h3>
      <form onSubmit={handleSubmit} className={styles.form}>
        <div className="form-field">
          <label className="small">Title *</label>
          <input className="input" value={title} onChange={e=>setTitle(e.target.value)} required />
        </div>

        <div className="form-field" style={{marginTop:12}}>
          <label className="small">Description</label>
          <textarea className="input" rows={6} maxLength={1000} value={body} onChange={e=>setBody(e.target.value)} />
          <div className="small" style={{textAlign:'right'}}>{body.length}/1000</div>
        </div>

        {error && <div style={{color:'var(--danger)',marginTop:8}}>{error}</div>}

        <div style={{marginTop:14}}>
          <button className="btn" disabled={!canSubmit || loading}>{loading? 'Submitting...' : 'Submit'}</button>
        </div>
      </form>
    </div>
  )
}
