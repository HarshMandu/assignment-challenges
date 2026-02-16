import React, {useEffect, useState} from 'react'

const defaultProducts = [
  { id: 1, name: 'Product A', price: 50, quantity: 1 },
  { id: 2, name: 'Product B', price: 30, quantity: 1 },
  { id: 3, name: 'Product C', price: 120, quantity: 1 },
]

const fmt = (v) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(v)

export default function Cart(){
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
    <div className="card" style={{padding:18}}>
      <h3>Shopping Cart</h3>
      <div style={{display:'grid',gap:12,marginTop:12}}>
        {products.length === 0 && <div className="small" style={{color:'var(--muted)'}}>Your cart is empty</div>}
        {products.map(p=> (
          <div key={p.id} style={{display:'flex',justifyContent:'space-between',alignItems:'center',gap:12}}>
            <div>
              <div style={{fontWeight:700}}>{p.name}</div>
              <div className="small" style={{color:'var(--muted)'}}>{fmt(p.price)}</div>
            </div>
            <div style={{display:'flex',gap:8,alignItems:'center'}}>
              <input className="input" type="number" min={0} value={p.quantity} onChange={e=>updateQuantity(p.id, Math.max(0, Number(e.target.value)))} style={{width:84}} />
              <div style={{width:120,textAlign:'right',fontWeight:700}}>{fmt(p.price * p.quantity)}</div>
              <button className="btn secondary" onClick={()=>removeProduct(p.id)}>Remove</button>
            </div>
          </div>
        ))}
      </div>

      <div style={{marginTop:18,display:'flex',gap:12,alignItems:'center'}}>
        <div style={{flex:1}}>
          <label className="small">Discount %</label>
          <input className="input" type="number" min={0} max={100} value={discount} onChange={e=>setDiscount(Number(e.target.value))} style={{width:120}} />
        </div>
        <div style={{textAlign:'right'}}>
          <div className="small">Subtotal</div>
          <div style={{fontWeight:700}}>{fmt(subtotal)}</div>
        </div>
      </div>

      <div style={{marginTop:18,display:'flex',justifyContent:'space-between',alignItems:'center'}}>
        <div className="small">Total after discount</div>
        <div style={{fontSize:20,fontWeight:800}}>{fmt(totalAfterDiscount)}</div>
      </div>
    </div>
  )
}
