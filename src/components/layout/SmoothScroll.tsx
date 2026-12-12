import { useEffect } from 'react';
export default function SmoothScroll() {
 useEffect(() => {
  const root = document.documentElement;
  const previous = root.style.scrollBehavior;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = window.matchMedia('(pointer: fine)');
  const device = navigator as Navigator & { connection?: { saveData?: boolean } };
  const update = () => {
   root.style.scrollBehavior = !reducedMotion.matches && finePointer.matches && !device.connection?.saveData ? 'smooth' : 'auto';
  };
  update();
  reducedMotion.addEventListener('change', update);
  finePointer.addEventListener('change', update);
  return () => {
   reducedMotion.removeEventListener('change', update);
   finePointer.removeEventListener('change', update);
   root.style.scrollBehavior = previous;
  };
 }, []);
 return null;
}
