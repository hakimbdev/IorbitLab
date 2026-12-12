import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import ServiceIcon from '@/components/features/ServiceIcon';
import { SERVICES } from '@/constants/services';
export default function ServicesRail() { return <div className="service-rail border-y"><div className="shell grid grid-cols-2 lg:grid-cols-4">{SERVICES.map(service=><Link key={service.id} to={`/services/${service.id}`} className="service-rail-item group"><span className="text-xs text-muted">{service.number} /</span><ServiceIcon id={service.id} size={21} className="text-cyan"/><span className="font-display text-sm sm:text-base">{service.title}</span><ArrowUpRight size={16} className="ml-auto text-muted transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"/></Link>)}</div></div>; }
