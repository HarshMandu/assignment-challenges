import React from 'react'
import ShoppingCart from './components/ShoppingCart'

export default function App(){
  return (
    <div style={{maxWidth:980,margin:'28px auto',padding:'0 20px'}}>
      <h1>Shopping Cart</h1>
      <ShoppingCart />
    </div>
  )
}
