import React, {useEffect, useState} from 'react'

const defaultProducts = [
  { id: 1, name: 'Product A', price: 50, quantity: 1 },
  { id: 2, name: 'Product B', price: 30, quantity: 1 },
  { id: 3, name: 'Product C', price: 120, quantity: 1 },
]

const fmt = (v) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(v)

export default function ShoppingCart(){
  const [products,setProducts] = useState(()=>{
    try{ const raw = localStorage.getItem('shop_products'); return raw? JSON.parse(raw) : defaultProducts }catch(e){return defaultProducts}
  })
  const [discount,setDiscount] = useState(()=>{ const d = localStorage.getItem('shop_discount'); return d? Number(d) : 0 })

  useEffect(()=>{ localStorage.setItem('shop_products', JSON.stringify(products)) },[products])
  useEffect(()=>{ localStorage.setItem('shop_discount', String(discount)) },[discount])

  function updateQuantity(id, qty){
    if(qty < 0) return
    setProducts(ps => ps.map(p => p.id === id ? { ...p, quantity: Number(qty) } : p))
  }
  function removeProduct(id){ setProducts(ps => ps.filter(p=>p.id!==id)) }

  const subtotal = products.reduce((s,p)=> s + p.price * p.quantity, 0)
  const validDiscount = Math.max(0, Math.min(100, Number(isNaN(discount)?0:discount)))
  const totalAfterDiscount = subtotal * (1 - validDiscount/100)

  return (
    <div className="cart card">
      <div className="products">
        {products.length === 0 && <div className="empty">Your cart is empty</div>}
        {products.map(p=> (
          <div className="product" key={p.id}>
            <div className="left">
              <div className="name">{p.name}</div>
              <div className="price small">{fmt(p.price)}</div>
            </div>
            <div className="right">
              <input type="number" min={0} value={p.quantity} onChange={e=>updateQuantity(p.id, Math.max(0, Number(e.target.value)))} className="qty" />
              <div className="lineTotal">{fmt(p.price * p.quantity)}</div>
              <button className="btn secondary" onClick={()=>removeProduct(p.id)}>Remove</button>
            </div>
          </div>
        ))}
      </div>

      <div className="summary">
        <label className="small">Discount %</label>
        <input type="number" min={0} max={100} value={discount} onChange={e=>setDiscount(Number(e.target.value))} className="inputDiscount" />

        <div className="totals">
          <div className="row"><div className="muted">Subtotal</div><div className="value">{fmt(subtotal)}</div></div>
          <div className="row"><div className="muted">Discount</div><div className="value">{validDiscount}%</div></div>
          <div className="row total"><div className="muted">Total after discount</div><div className="value big">{fmt(totalAfterDiscount)}</div></div>
        </div>
      </div>
    </div>
  )
}
