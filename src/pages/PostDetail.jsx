import React, {useEffect, useState} from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import axios from 'axios'

export default function PostDetail(){
  const {id} = useParams()
  const [post,setPost] = useState(null)
  const [loading,setLoading] = useState(false)
  const [error,setError] = useState(null)
  const navigate = useNavigate()

  useEffect(()=>{
    let mounted = true
    setLoading(true)
    axios.get(`https://jsonplaceholder.typicode.com/posts/${id}`)
      .then(res=>{ if(mounted) setPost(res.data) })
      .catch(()=>{ if(mounted) setError('Could not load post') })
      .finally(()=> mounted && setLoading(false))
    return ()=> mounted=false
  },[id])

  if(loading) return <div className="card" style={{padding:16}}>Loading...</div>
  if(error) return <div className="card" style={{padding:16,color:'var(--danger)'}}>{error}</div>
  if(!post) return null

  return (
    <div className="card" style={{padding:18}}>
      <button className="btn secondary" onClick={()=>navigate(-1)} style={{marginBottom:12}}>Back</button>
      <h2 style={{marginTop:0}}>{post.title}</h2>
      <p className="small" style={{color:'var(--muted)'}}>{post.body}</p>
    </div>
  )
}
