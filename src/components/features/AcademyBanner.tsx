import { GraduationCap, Laptop, Layers } from 'lucide-react';
import TechVisual from '@/components/features/TechVisual';

export default function AcademyBanner() {
  return <div className="academy-image-banner">
    <TechVisual image="academy" className="academy-banner-photo" sizes="(min-width: 1440px) 1300px, 100vw" />
    <div className="academy-banner-copy"><p className="eyebrow">A practical place to start</p>
      <h2 className="font-display text-3xl font-medium tracking-tight sm:text-4xl">Make room for<br />your next skill.</h2>
      <div className="academy-banner-tags"><span><Laptop size={18} />Virtual learning</span><span><Layers size={18} />Practical foundations</span><span><GraduationCap size={18} />Four disciplines</span></div>
    </div>
  </div>;
}
