import { useState } from 'react';
export default function Navbar({count, onCart}) {
  const [menu, setMenu] = useState(false);
  return <header className="topbar"><div className="container nav">
    <a href="#home" className="brand"><div className="brand-mark">AO</div><div><h1>ASIX Organics</h1><p>Fresh Seasonal Mangoes</p></div></a>
    <button className="menu-toggle" aria-label="Toggle menu" aria-expanded={menu} onClick={()=>setMenu(!menu)}>☰</button>
    <nav className={menu?'mobile-open':''} aria-label="Main navigation">{[['shop','Shop'],['why-us','Why ASIX'],['delivery','Delivery'],['about','About']].map(([id,label])=><a key={id} href={'#'+id} onClick={()=>setMenu(false)}>{label}</a>)}</nav>
    <button className="cart-btn" onClick={onCart}>Cart <span>{count}</span></button>
  </div></header>;
}
