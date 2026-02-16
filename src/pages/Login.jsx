import React, {useState} from 'react'
import { useNavigate } from 'react-router-dom'
import styles from './Login.module.css'

export default function Login(){
  const [email,setEmail] = useState('')
  const [password,setPassword] = useState('')
  const [touched,setTouched] = useState(false)
  const navigate = useNavigate()

  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  const canSubmit = emailValid && password.length >= 6

  function handleSubmit(e){
    e.preventDefault()
    setTouched(true)
    if(!canSubmit) return
    // demo login — navigate to posts
    navigate('/posts')
  }

  return (
    <div className={styles.wrapper}>
      <div className={styles.card}>
        <div className={styles.left}>
          <h1 className={styles.brand}>Welcome back</h1>
          <p className={styles.lead}>Sign in to continue to the dashboard.</p>
          <form className={styles.form} onSubmit={handleSubmit} noValidate>
            <div className="form-field">
              <label className="small">Email</label>
              <input
                className="input"
                value={email}
                onChange={e=>setEmail(e.target.value)}
                onBlur={()=>setTouched(true)}
                placeholder="name@example.com"
                type="email"
                required
              />
              {touched && !emailValid && <div className={styles.error}>Please enter a valid email</div>}
            </div>

            <div className="form-field" style={{marginTop:12}}>
              <label className="small">Password</label>
              <input
                className="input"
                type="password"
                value={password}
                onChange={e=>setPassword(e.target.value)}
                placeholder="At least 6 characters"
                required
              />
            </div>

            <div style={{marginTop:18}}>
              <button className="btn" disabled={!canSubmit}>Sign in</button>
            </div>
          </form>
          <p className="small" style={{marginTop:12}}>Use any email and a password with at least 6 characters to continue.</p>
        </div>
        <div className={styles.right}>
          <div className={styles.preview}>
            <h3>Design-focused login</h3>
            <p className="small">Pixel-aligned, responsive and accessible.</p>
          </div>
        </div>
      </div>
      
    </div>
  )
}
