import { useState } from 'react';
import {products,money} from '../data/products.js';
import mango from '../assets/mango.svg';
export default function ProductGrid({onAdd}){
 const [query,setQuery]=useState('');
 const matches=products.filter(p=>p.name.toLowerCase().includes(query.trim().toLowerCase()));
 return <section className="section" id="shop"><div className="container"><div className="section-heading"><div><span className="eyebrow">SHOP THE SEASON</span><h2>Choose your mango box</h2></div><p>All eight varieties are shown as 3 kg boxes priced at ₹450 each. Availability may vary by season.</p></div><div className="shop-tools"><input type="search" aria-label="Search mango varieties" placeholder="Search mango varieties" value={query} onChange={e=>setQuery(e.target.value)}/><span>{matches.length} varieties · 3 kg boxes</span></div><div className="products">{matches.map(p=><article className="product" key={p.id}><div className="product-image"><img src={mango} alt="Illustrative mango artwork" loading="lazy"/></div><div className="product-body"><h3>{p.name}</h3><p><strong>{p.size}</strong><br/>{p.desc}</p><div className="price-row"><span className="price">{money(p.price)}</span><button className="add-btn" onClick={()=>onAdd(p.id)}>Add to cart</button></div></div></article>)}{!matches.length&&<p>No matching mango varieties.</p>}</div></div></section>
}
