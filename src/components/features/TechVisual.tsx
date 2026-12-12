import TechImage from '@/components/features/TechImage';
import { TECH_MEDIA } from '@/constants/media';
import type { TechMediaKey } from '@/types/media';

interface TechVisualProps {
  image: TechMediaKey;
  className?: string;
  sizes?: string;
  caption?: boolean;
  number?: string;
  priority?: boolean;
}
export default function TechVisual({ image, className = '', sizes, caption = true, number, priority = false }: TechVisualProps) {
  return <figure className={`tech-visual ${className}`}>
    <TechImage image={image} sizes={sizes} priority={priority} />
    <div className="tech-visual-shade" aria-hidden="true" />
    <div className="tech-visual-orbit" aria-hidden="true" />
    {number && <span className="tech-visual-number" aria-hidden="true">{number} /</span>}
    {caption && <figcaption className="tech-visual-caption"><span>{TECH_MEDIA[image].label}</span><span>Editorial image</span></figcaption>}
  </figure>;
}
