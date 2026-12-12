import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
export default function ScrollManager() { const {pathname,hash}=useLocation(); useEffect(()=>{if(hash){const timer=setTimeout(()=>document.getElementById(hash.slice(1))?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'}),150);return()=>clearTimeout(timer);} window.scrollTo({top:0,behavior:'instant'});document.getElementById('content')?.focus({preventScroll:true});},[pathname,hash]);return null; }
