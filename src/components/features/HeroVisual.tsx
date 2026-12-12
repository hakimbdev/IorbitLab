import OrbitExperience from '@/components/features/OrbitExperience';
import SceneBoundary from '@/components/features/SceneBoundary';
import TechImage from '@/components/features/TechImage';

export default function HeroVisual() {
  return <div className="hero-visual">
    <TechImage image="hero" className="hero-photo" sizes="(min-width: 1440px) 640px, (min-width: 1024px) 48vw, 100vw" priority decorative />
    <div className="hero-photo-shade" aria-hidden="true" />
    <div className="hero-visual-heading"><span><i />Ideas, connected.</span><span>Interactive lab</span></div>
    <SceneBoundary><OrbitExperience /></SceneBoundary>
  </div>;
}
