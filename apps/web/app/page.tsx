'use client'
import { useState } from 'react'

export default function Page(){
  const [cart, setCart] = useState<any[]>([])
  const menu = [
    { id:'1', name:'Hamburguesa', price:18000 },
    { id:'2', name:'Papas', price:8000 },
    { id:'3', name:'Gaseosa', price:5000 }
  ]
  const add = (it:any)=> setCart(c=>{
    const i=c.findIndex(x=>x.id===it.id)
    if(i>-1){ const n=[...c]; n[i].qty++; return n }
    return [...c, {...it, qty:1}]
  })
  const total = cart.reduce((a,b)=>a+b.price*b.qty,0)
  return (
    <div style={{padding:16,display:'grid',gridTemplateColumns:'1fr 360px',gap:16}}>
      <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:12}}>
        {menu.map(m=> (
          <button key={m.id} onClick={()=>add(m)} style={{padding:16,borderRadius:12,boxShadow:'0 1px 3px rgba(0,0,0,0.1)',border:'1px solid #e5e7eb'}}>
            <div style={{fontWeight:700}}>{m.name}</div>
            <div>${m.price}</div>
          </button>
        ))}
      </div>
      <aside style={{border:'1px solid #e5e7eb',padding:16,borderRadius:12,background:'#fff'}}>
        <h3>Carrito</h3>
        <div>
          {cart.map((c,i)=> (
            <div key={i} style={{display:'flex',justifyContent:'space-between',padding:'6px 0'}}>{c.qty}× {c.name} <span>${c.qty*c.price}</span></div>
          ))}
        </div>
        <div style={{marginTop:12,fontWeight:700}}>Total: ${total}</div>
      </aside>
    </div>
  )
}
