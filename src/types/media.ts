import type { Discipline } from '@/types/lab';

export type TechMediaKey = Discipline | 'hero' | 'academy';
export type MediaProvider = 'Unsplash' | 'Pexels';
export interface TechMediaAsset {
  src: string;
  alt: string;
  label: string;
  photographer: string;
  provider: MediaProvider;
  sourceUrl: string;
  position: string;
}
