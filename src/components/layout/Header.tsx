import { useEffect, useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Moon, Sun, Menu, X, ArrowUpRight } from 'lucide-react';
import Brand from '@/components/features/Brand';
import { useTheme } from '@/hooks/useTheme';
const LINKS=[['Services','/services'],['Academy','/academy'],['Work','/work'],['About','/about'],['Journal','/blog']];
export default function Header() {
 const {light,toggle}=useTheme(),[open,setOpen]=useState(false),{pathname}=useLocation();
 useEffect(()=>setOpen(false),[pathname]);
 useEffect(()=>{if(!open)return;const escape=(event:KeyboardEvent)=>{if(event.key==='Escape')setOpen(false);};document.addEventListener('keydown',escape);return()=>document.removeEventListener('keydown',escape);},[open]);
 return <header className="site-header"><div className="shell header-inner"><Brand/><nav className="desktop-nav" aria-label="Main navigation">{LINKS.map(([label,path])=><NavLink key={path} to={path} className={({isActive})=>isActive?'is-active':''}>{label}</NavLink>)}</nav><div className="header-actions"><button onClick={toggle} className="theme-button" aria-label={light?'Switch to dark mode':'Switch to light mode'}>{light?<Moon size={18}/>:<Sun size={18}/>}</button><Link className="header-contact" to="/contact">Let’s talk<ArrowUpRight size={16}/></Link><button className="menu-button" onClick={()=>setOpen(value=>!value)} aria-expanded={open} aria-controls="mobile-navigation" aria-label={open?'Close navigation':'Open navigation'}>{open?<X size={22}/>:<Menu size={22}/>}</button></div></div>{open&&<nav id="mobile-navigation" className="mobile-nav shell" aria-label="Mobile navigation">{[...LINKS,['Contact','/contact']].map(([label,path])=><NavLink key={path} to={path} className={({isActive})=>isActive?'is-active':''} onClick={()=>setOpen(false)}>{label}<ArrowUpRight size={18}/></NavLink>)}</nav>}</header>;
}
