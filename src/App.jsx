import {useState,useEffect} from 'react';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import ProductGrid from './components/ProductGrid.jsx';
import DeliveryCheck from './components/DeliveryCheck.jsx';
import Cart from './components/Cart.jsx';
import OrderDialog from './components/OrderDialog.jsx';
import {Features,About,Bulk,Footer} from './components/InfoSections.jsx';
import {products,money} from './data/products.js';
import './App.css';
const whatsappNumber=import.meta.env.VITE_WHATSAPP_NUMBER || '';
function loadCart(){try{const saved=JSON.parse(localStorage.getItem('asix-cart')||'[]');return Array.isArray(saved)?saved.filter(i=>products.some(p=>p.id===i.id)&&Number.isSafeInteger(i.qty)&&i.qty>0).map(({id,qty})=>({id,qty})):[]}catch{return []}}
export default function App(){
 const [cart,setCart]=useState(loadCart);const [open,setOpen]=useState(false);const [message,setMessage]=useState('');
 useEffect(()=>{try{localStorage.setItem('asix-cart',JSON.stringify(cart))}catch{}},[cart]);
 const items=cart.map(i=>({...products.find(p=>p.id===i.id),qty:i.qty}));const count=items.reduce((n,i)=>n+i.qty,0);const total=items.reduce((n,i)=>n+i.qty*i.price,0);
 function change(id,delta){setCart(prev=>{const existing=prev.find(i=>i.id===id);if(!existing)return delta>0?[...prev,{id,qty:delta}]:prev;return prev.map(i=>i.id===id?{...i,qty:i.qty+delta}:i).filter(i=>i.qty>0)})}
 function prepare(text){setOpen(false);if(/^\d{10,15}$/.test(whatsappNumber)){window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`,'_blank','noopener,noreferrer')}else setMessage(text)}
 function checkout(){if(items.length)prepare(`Hello ASIX Organics, I would like to request an order:\n${items.map(i=>`${i.name} × ${i.qty}`).join('\n')}\nSubtotal: ${money(total)}\nPlease confirm availability and delivery within India.`)}
 return <><Navbar count={count} onCart={()=>setOpen(true)}/><main><Hero/><ProductGrid onAdd={id=>{change(id,1);setOpen(true)}}/><Features/><DeliveryCheck/><About/><Bulk onRequest={()=>prepare('Hello ASIX Organics, I am interested in a bulk mango order for delivery within India.')}/></main><Footer/><Cart open={open} items={items} total={total} onClose={()=>setOpen(false)} onChange={change} onCheckout={checkout}/><OrderDialog message={message} onClose={()=>setMessage('')}/></>
}
