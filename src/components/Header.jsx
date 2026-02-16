import React from 'react'
import { NavLink } from 'react-router-dom'
import styles from './Header.module.css'

export default function Header(){
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <div className={styles.brand}>Challenge UI</div>
        <nav className={styles.nav}>
          <NavLink to="/posts" className={({isActive})=>isActive?styles.active:undefined}>Posts</NavLink>
          <NavLink to="/posts/new">Create</NavLink>
          <NavLink to="/cart">Cart</NavLink>
        </nav>
      </div>
    </header>
  )
}
