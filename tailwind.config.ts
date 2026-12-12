import type { Config } from 'tailwindcss';
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: { extend: {
    colors: { background: 'hsl(var(--background))', surface: 'hsl(var(--surface))', foreground: 'hsl(var(--foreground))', muted: 'hsl(var(--muted))', line: 'hsl(var(--line))', brand: 'hsl(var(--brand))', cyan: 'hsl(var(--cyan))', action: 'hsl(var(--action))', ink: 'hsl(var(--ink))' },
    fontFamily: { sans: ['Inter', 'sans-serif'], display: ['Space Grotesk', 'sans-serif'] },
  } },
  plugins: [],
} satisfies Config;
