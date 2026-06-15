import { useTheme } from '../context/ThemeContext';

function gridUrl(strokeColor) {
  const svg = encodeURIComponent(
    `<svg width="80" height="80" xmlns="http://www.w3.org/2000/svg">` +
    `<path d="M 80 0 L 0 0 0 80" fill="none" stroke="${strokeColor}" stroke-width="1"/>` +
    `</svg>`
  );
  return `url("data:image/svg+xml,${svg}")`;
}

export default function Background() {
  const { isDark } = useTheme();

  return (
    <div aria-hidden="true" style={{ position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none' }}>

      {/* Gradient layer */}
      <div style={{
        position: 'absolute', inset: 0,
        background: isDark
          ? `
            radial-gradient(ellipse 70% 55% at 15% 10%, rgba(30,30,38,1) 0%, transparent 68%),
            radial-gradient(ellipse 55% 45% at 85% 88%, rgba(18,18,28,1) 0%, transparent 65%),
            radial-gradient(ellipse 40% 35% at 58% 32%, rgba(24,24,34,0.55) 0%, transparent 60%),
            #050507
          `
          : `
            radial-gradient(ellipse 70% 55% at 15% 10%, rgba(255,255,255,1) 0%, transparent 68%),
            radial-gradient(ellipse 55% 45% at 85% 88%, rgba(250,250,254,1) 0%, transparent 65%),
            radial-gradient(ellipse 40% 35% at 58% 32%, rgba(248,248,252,0.7) 0%, transparent 60%),
            #f5f5f7
          `,
        transition: 'background 0.5s ease',
      }} />

      {/* Grid layer — SVG tile draws only top+left edges so corners never double up */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: isDark
          ? gridUrl('rgba(255,255,255,0.05)')
          : gridUrl('rgba(0,0,0,0.06)'),
        backgroundSize: '80px 80px',
      }} />

    </div>
  );
}
