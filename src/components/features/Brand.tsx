import { Link } from 'react-router-dom';
export default function Brand() {
 return <Link to="/" aria-label="Iorbit Tech Solutions Lab home" className="brand-lockup"><svg width="42" height="42" viewBox="0 0 48 48" fill="none" aria-hidden="true"><ellipse cx="24" cy="24" rx="22" ry="10" transform="rotate(-40 24 24)" stroke="currentColor" strokeWidth="1.5"/><circle cx="24" cy="24" r="7" fill="currentColor"/><circle cx="40" cy="11" r="3.5" className="fill-action"/></svg><span><span className="block font-display text-[27px] font-semibold leading-none tracking-tight">IOTSL<span className="text-action">.</span></span><span className="mt-1.5 block text-[8px] font-medium uppercase tracking-[.12em] text-muted">Iorbit Tech Solutions Lab</span></span></Link>;
}
