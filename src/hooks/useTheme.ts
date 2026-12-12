import { useEffect, useState } from 'react';
export function useTheme() {
 const [light, setLight] = useState(() => localStorage.getItem('iotsl-theme') === 'light');
 useEffect(() => { document.documentElement.classList.toggle('light', light); localStorage.setItem('iotsl-theme', light ? 'light' : 'dark'); window.dispatchEvent(new Event('iotsl-theme-change')); }, [light]);
 return { light, toggle: () => setLight(value => !value) };
}
