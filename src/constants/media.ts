import type { TechMediaAsset, TechMediaKey } from '@/types/media';

/** Curated editorial images, not IOTSL facilities, students or completed projects. */
export const TECH_MEDIA: Record<TechMediaKey, TechMediaAsset> = {
  hero: {
    src: 'https://images.pexels.com/photos/40342986/pexels-photo-40342986.jpeg',
    alt: 'Macro photograph of a circuit board with microchips and intricate blue circuit traces',
    label: 'Ideas, connected', photographer: 'Ivan Chumak', provider: 'Pexels',
    sourceUrl: 'https://www.pexels.com/photo/high-resolution-macro-of-a-circuit-board-with-chips-40342986/',
    position: '50% 50%',
  },
  software: {
    src: 'https://images.unsplash.com/photo-1516259762381-22954d7d3ad2',
    alt: 'Colorful JavaScript source code displayed on a dark computer screen',
    label: 'Software Development', photographer: 'Markus Spiske', provider: 'Unsplash',
    sourceUrl: 'https://unsplash.com/photos/captcha-cvBBO4PzWPg',
    position: '50% 45%',
  },
  ai: {
    src: 'https://images.pexels.com/photos/36169769/pexels-photo-36169769.jpeg',
    alt: 'Detailed close-up of microchips and electronic components on a dark circuit board',
    label: 'Artificial Intelligence', photographer: 'Jakub Pabis', provider: 'Pexels',
    sourceUrl: 'https://www.pexels.com/photo/close-up-of-computer-circuit-board-components-36169769/',
    position: '50% 50%',
  },
  data: {
    src: 'https://images.pexels.com/photos/3861957/pexels-photo-3861957.jpeg',
    alt: 'A laptop screen displaying an analytical graph in a technology workspace',
    label: 'Data Analytics', photographer: 'ThisIsEngineering', provider: 'Pexels',
    sourceUrl: 'https://www.pexels.com/photo/graph-on-laptop-screen-3861957/',
    position: '50% 55%',
  },
  video: {
    src: 'https://images.pexels.com/photos/17145198/pexels-photo-17145198.jpeg',
    alt: 'Close-up of a professional camera lens mounted on a video production rig',
    label: 'Video Creation', photographer: 'Genie Music', provider: 'Pexels',
    sourceUrl: 'https://www.pexels.com/photo/close-up-of-camera-lens-17145198/',
    position: '50% 50%',
  },
  academy: {
    src: 'https://images.pexels.com/photos/16058830/pexels-photo-16058830.jpeg',
    alt: 'A woman working at a laptop in a softly lit home workspace',
    label: 'Virtual learning', photographer: 'Czapp Árpád', provider: 'Pexels',
    sourceUrl: 'https://www.pexels.com/photo/woman-sitting-by-desk-working-on-laptop-in-darkness-16058830/',
    position: '50% 45%',
  },
};

export const MEDIA_WIDTHS = [320, 480, 640, 960, 1280, 1600, 1920] as const;
export const MEDIA_LICENSES = {
  Unsplash: 'https://unsplash.com/license',
  Pexels: 'https://www.pexels.com/license/',
} as const;
