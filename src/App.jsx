import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Header from './components/Header'
import Login from './pages/Login'
import PostsList from './pages/PostsList'
import CreatePost from './pages/CreatePost'
import PostDetail from './pages/PostDetail'
import Cart from './pages/Cart'

export default function App() {
  return (
    <>
      <Header />
      <main className="app-container">
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/posts" element={<PostsList />} />
          <Route path="/posts/new" element={<CreatePost />} />
          <Route path="/posts/:id" element={<PostDetail />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </>
  )
}
