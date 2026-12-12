import { MEDIA_WIDTHS, TECH_MEDIA } from '@/constants/media';
import type { TechMediaKey } from '@/types/media';

/** CDN crops are always 3:2, bounded to HD rather than original multi-megabyte files. */
export function getTechImageUrl(key: TechMediaKey, width = 960): string {
  const asset = TECH_MEDIA[key];
  const boundedWidth = Math.min(1920, Math.max(320, Math.round(width)));
  const url = new URL(asset.src);
  url.searchParams.set('w', String(boundedWidth));
  url.searchParams.set('h', String(Math.round(boundedWidth * 2 / 3)));
  url.searchParams.set('fit', 'crop');
  if (asset.provider === 'Unsplash') {
    url.searchParams.set('auto', 'format');
    url.searchParams.set('q', '82');
  } else {
    url.searchParams.set('auto', 'compress');
    url.searchParams.set('cs', 'tinysrgb');
  }
  return url.toString();
}

export function getTechImageSrcSet(key: TechMediaKey): string {
  return MEDIA_WIDTHS.map(width => `${getTechImageUrl(key, width)} ${width}w`).join(', ');
}
