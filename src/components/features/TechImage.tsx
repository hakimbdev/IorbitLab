import { useState } from 'react';
import { ImageOff } from 'lucide-react';
import { TECH_MEDIA } from '@/constants/media';
import { getTechImageSrcSet, getTechImageUrl } from '@/lib/media';
import type { TechMediaKey } from '@/types/media';

interface TechImageProps {
  image: TechMediaKey;
  sizes?: string;
  className?: string;
  priority?: boolean;
  decorative?: boolean;
}
export default function TechImage({ image, sizes = '(min-width: 1024px) 45vw, 100vw', className = '', priority = false, decorative = false }: TechImageProps) {
  const [loadedImage, setLoadedImage] = useState<TechMediaKey | null>(null);
  const [failedImage, setFailedImage] = useState<TechMediaKey | null>(null);
  const asset = TECH_MEDIA[image];
  const failed = failedImage === image;
  return <div className={`tech-image ${className}`} data-status={failed ? 'failed' : loadedImage === image ? 'loaded' : 'loading'}>
    <div className="tech-image-placeholder" aria-hidden="true"><span /><span /><span /></div>
    {!failed && <img key={image} src={getTechImageUrl(image)} srcSet={getTechImageSrcSet(image)} sizes={sizes}
      width={1200} height={800} alt={decorative ? '' : asset.alt} loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'} decoding="async" style={{ objectPosition: asset.position }}
      onLoad={() => setLoadedImage(image)} onError={() => setFailedImage(image)} />}
    {failed && <div className="tech-image-fallback" aria-hidden={decorative || undefined}>
      <ImageOff size={24} aria-hidden="true" /><span>{asset.label}</span><small>Image unavailable</small>
    </div>}
  </div>;
}
