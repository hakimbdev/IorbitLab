import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import Seo from '@/components/features/Seo';
export default function NotFound() {return <main className="shell min-h-[65vh] py-24"><Seo title="Page Not Found" description="Find your way back to Iorbit Tech Solutions Lab."/><p className="eyebrow mb-6">404 / Outside this orbit</p><h1 className="page-title">A different direction,<br/>perhaps?</h1><p className="mt-7 max-w-lg leading-7 text-muted">This page does not exist or is not currently published. Explore the lab to find your next step.</p><Link className="primary mt-8" to="/">Back to the lab<ArrowUpRight size={18}/></Link></main>;}
