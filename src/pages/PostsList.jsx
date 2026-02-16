import React, {useEffect, useState, useRef} from 'react'
import axios from 'axios'
import PostCard from '../components/PostCard'
import Pagination from '../components/Pagination'
import styles from './PostsList.module.css'
import { useNavigate } from 'react-router-dom'

const LIMIT = 10

export default function PostsList(){
  const [posts,setPosts] = useState([])
  const [page,setPage] = useState(0)
  const [loading,setLoading] = useState(false)
  const [error,setError] = useState(null)
  const cacheRef = useRef({})
  const navigate = useNavigate()

  useEffect(()=>{
    let mounted = true
    const cacheKey = `posts_page_${page}`

    // if we have a cache, still merge any locally-created posts for page 0
    if(cacheRef.current[cacheKey]){
      const cached = cacheRef.current[cacheKey]
      if(page === 0){
        const localCreated = JSON.parse(localStorage.getItem('created_posts') || '[]')
        if(localCreated.length){
          const ids = new Set(cached.map(p=>p.id))
          const merged = [...localCreated.filter(p=>!ids.has(p.id)), ...cached].slice(0, LIMIT)
          setPosts(merged)
          return
        }
      }
      setPosts(cached)
      return
    }

    setLoading(true)
    setError(null)
    axios.get(`https://jsonplaceholder.typicode.com/posts?_start=${page*LIMIT}&_limit=${LIMIT}`)
      .then(res=>{
        if(!mounted) return
        const fetched = res.data

        // Merge locally created posts onto page 0 so user sees their new posts immediately
        if(page === 0){
          const localCreated = JSON.parse(localStorage.getItem('created_posts') || '[]')
          if(localCreated.length){
            const ids = new Set(fetched.map(p=>p.id))
            const merged = [...localCreated.filter(p=>!ids.has(p.id)), ...fetched].slice(0, LIMIT)
            setPosts(merged)
            cacheRef.current[cacheKey] = merged
            return
          }
        }

        setPosts(fetched)
        cacheRef.current[cacheKey] = fetched
      })
      .catch(err=>{
        if(!mounted) return
        setError('Failed to load posts')
      })
      .finally(()=>mounted && setLoading(false))

    return ()=>{mounted=false}
  },[page])

  return (
    <div>
      <div className={styles.headerRow}>
        <h2>Posts</h2>
        <div className="row">
          <button className="btn secondary" onClick={()=>navigate('/posts/new')}>Create New</button>
        </div>
      </div>

      {loading && <div className="card" style={{padding:16}}><div className="small">Loading posts...</div></div>}
      {error && <div className="card" style={{padding:16,color:'var(--danger)'}}>{error}</div>}

      <div className={styles.grid}>
        {posts.map(p=> <PostCard key={p.id} post={p} />)}
      </div>

      <Pagination
        onPrev={()=>setPage(p=>Math.max(0,p-1))}
        onNext={()=>setPage(p=>p+1)}
        canPrev={page>0}
        canNext={posts.length===LIMIT}
      />
    </div>
  )
}
