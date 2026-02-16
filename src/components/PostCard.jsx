import React from 'react'
import { Link } from 'react-router-dom'
import styles from './PostCard.module.css'

export default function PostCard({post}){
  return (
    <article className={styles.card}>
      <Link to={`/posts/${post.id}`} className={styles.title}>{post.title}</Link>
      <p className={styles.body}>{post.body}</p>
    </article>
  )
}
