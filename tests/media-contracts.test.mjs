import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const read = path => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

test('curated assets include accurate credit and source metadata', () => {
  const catalogue = read('src/constants/media.ts');
  for (const key of ['hero', 'software', 'ai', 'data', 'video', 'academy']) assert.ok(catalogue.includes(`${key}: {`));
  for (const field of ['alt:', 'photographer:', 'provider:', 'sourceUrl:', 'position:']) assert.equal(catalogue.split(field).length - 1, 6, field);
  assert.ok(catalogue.includes('1920'));
  assert.ok(!catalogue.includes('source.unsplash.com'));
});

test('responsive image delivery is bounded and handles failures', () => {
  const media = read('src/lib/media.ts'), image = read('src/components/features/TechImage.tsx');
  for (const token of ['Math.min(1920', "'fit', 'crop'", "'auto', 'format'", "'auto', 'compress'", 'MEDIA_WIDTHS.map']) assert.ok(media.includes(token), token);
  for (const token of ['srcSet=', 'sizes=', 'width={1200}', 'height={800}', 'loading=', 'fetchPriority=', 'decoding="async"', 'onError=', 'Image unavailable']) assert.ok(image.includes(token), token);
});

test('technology photography is systematically applied without replacing team or work evidence', () => {
  for (const path of ['src/components/features/StoryCarousel.tsx', 'src/components/features/ServiceChapter.tsx', 'src/components/features/CourseCard.tsx', 'src/components/features/AcademyPreview.tsx', 'src/pages/ServiceDetail.tsx', 'src/pages/CourseDetail.tsx']) assert.ok(read(path).includes('TechVisual'), path);
  assert.ok(read('src/components/features/HeroVisual.tsx').includes('OrbitExperience'));
  assert.ok(!read('src/components/features/TeamCard.tsx').includes('TECH_MEDIA'));
  assert.ok(!read('src/components/features/ProjectCard.tsx').includes('TECH_MEDIA'));
});

test('media respects motion preferences and production CSP permits both image providers', () => {
  const css = read('src/styles/media.css'), config = read('vercel.json');
  assert.ok(css.includes('prefers-reduced-motion:reduce'));
  assert.ok(css.includes('forced-colors:active'));
  assert.ok(css.includes('@media(min-width:1024px)'));
  for (const domain of ['https://images.unsplash.com', 'https://images.pexels.com']) assert.ok(config.includes(domain));
  assert.ok(read('src/App.tsx').includes('path="/image-credits"'));
  assert.ok(read('src/components/layout/Footer.tsx').includes('/image-credits'));
});
