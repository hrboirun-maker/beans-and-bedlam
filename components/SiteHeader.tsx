"use client";
import Link from "next/link";
import {usePathname} from "next/navigation";
import {useState,useRef} from "react";
import {navigation} from "../lib/site";
import {etsyShop} from "../lib/products";
export default function SiteHeader(){
  const pathname=usePathname();
  const [open,setOpen]=useState(false);
  const button=useRef<HTMLButtonElement>(null);
  const active=(href:string)=>pathname===href||pathname.startsWith(href+"/");
  const links=navigation.map(item=><Link key={item.href} href={item.href} aria-current={active(item.href)?"page":undefined} onClick={()=>setOpen(false)}>{item.label}</Link>);
  return <header className="site-header" id="top" onKeyDown={e=>{if(e.key==="Escape"){setOpen(false);button.current?.focus();}}}>
    <div className="header-inner container"><Link href="/" className="wordmark" aria-label="Beans & Bedlam Pet Co. home" onClick={()=>setOpen(false)}><img src="/images/brand-logo-horizontal.png" alt="Beans & Bedlam Pet Co." width="992" height="402" className="brand-logo"/></Link>
      <nav className="desktop-nav" aria-label="Main navigation">{links}</nav>
      <a className="button header-button" href={etsyShop} target="_blank" rel="noopener noreferrer">Visit our Etsy shop<span className="sr-only"> (opens in a new tab)</span></a>
      <button ref={button} className="menu-toggle" aria-expanded={open} aria-controls="mobile-navigation" aria-label={open?"Close menu":"Open menu"} onClick={()=>setOpen(!open)}>Menu <span aria-hidden="true">{open?"−":"+"}</span></button>
    </div>
    <nav id="mobile-navigation" className="mobile-panel container" aria-label="Mobile navigation" hidden={!open}><Link href="/" aria-current={pathname==="/"?"page":undefined} onClick={()=>setOpen(false)}>Home</Link>{links}</nav>
  </header>;
}
