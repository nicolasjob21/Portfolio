import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiSun, FiMoon } from 'react-icons/fi';
import { useTheme } from '../context/ThemeContext';

const LINKS = [
  { label: 'About',      href: '#about' },
  { label: 'Skills',     href: '#skills' },
  { label: 'Projects',   href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact',    href: '#contact' },
];

function smoothTo(href) {
  document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { isDark, toggle } = useTheme();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  const navTo = (href) => { setMenuOpen(false); smoothTo(href); };

  return (
    <>
      <motion.div
        initial={{ y: -90, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
        style={{
          position: 'fixed',
          top: 20,
          left: 0,
          right: 0,
          zIndex: 1000,
          display: 'flex',
          justifyContent: 'center',
          padding: '0 20px',
          pointerEvents: 'none',
        }}
      >
        <div
          style={{
            width: '100%',
            maxWidth: 920,
            pointerEvents: 'all',
            borderRadius: 9999,
            padding: '10px 20px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 12,
            background: 'var(--nav-bg)',
            backdropFilter: 'blur(52px) saturate(180%) brightness(1.1)',
            WebkitBackdropFilter: 'blur(52px) saturate(180%) brightness(1.1)',
            border: '1px solid var(--nav-border)',
            borderTop: '1px solid var(--nav-border-top)',
            boxShadow: 'var(--nav-shadow)',
            transition: 'background 0.45s ease, box-shadow 0.45s ease, border-color 0.45s ease',
          }}
        >
          {/* Logo */}
          <motion.button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            style={{
              background: 'none', border: 'none', cursor: 'pointer', padding: 0,
              fontSize: 16, fontWeight: 600, color: 'var(--c-text)', letterSpacing: -0.3,
              fontFamily: 'inherit',
            }}
          >
            YN<span style={{ color: 'var(--c-text-3)', fontWeight: 300 }}>.</span>
          </motion.button>

          {/* Desktop nav links */}
          <nav style={{ display: 'flex', alignItems: 'center', gap: 2 }}
            className="d-none d-md-flex">
            {LINKS.map((l) => (
              <motion.button
                key={l.href}
                onClick={() => navTo(l.href)}
                style={{
                  padding: '8px 16px',
                  borderRadius: 9999,
                  fontSize: 13,
                  fontWeight: 400,
                  color: 'var(--nav-link-color)',
                  cursor: 'pointer',
                  border: 'none',
                  background: 'none',
                  fontFamily: 'inherit',
                  transition: 'background 0.2s, color 0.2s',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.background = 'var(--nav-link-hover-bg)';
                  e.currentTarget.style.color = 'var(--c-text)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background = 'none';
                  e.currentTarget.style.color = 'var(--nav-link-color)';
                }}
              >
                {l.label}
              </motion.button>
            ))}
          </nav>

          {/* Right side */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            {/* Theme toggle */}
            <motion.button
              onClick={toggle}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              aria-label="Toggle theme"
              style={{
                width: 36, height: 36,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                borderRadius: 9999,
                background: 'var(--badge-bg)',
                border: '1px solid var(--badge-border)',
                cursor: 'pointer',
                color: 'var(--c-text-3)',
                transition: 'all 0.3s ease',
              }}
            >
              {isDark ? <FiSun size={14} /> : <FiMoon size={14} />}
            </motion.button>

            {/* Mobile burger */}
            <button
              onClick={() => setMenuOpen(true)}
              className="d-md-none"
              aria-label="Open menu"
              style={{
                background: 'none', border: 'none', cursor: 'pointer',
                display: 'flex', flexDirection: 'column', gap: 5, padding: 6,
              }}
            >
              {[0, 1, 2].map(i => (
                <div key={i} style={{ width: 20, height: 1, background: 'var(--c-text-2)' }} />
              ))}
            </button>
          </div>
        </div>
      </motion.div>

      {/* Mobile fullscreen menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="mobile-menu"
          >
            <button
              onClick={() => setMenuOpen(false)}
              style={{
                position: 'absolute', top: 28, right: 28,
                background: 'none', border: 'none', cursor: 'pointer',
                color: 'var(--c-text-3)', fontSize: 22, fontFamily: 'inherit',
              }}
              aria-label="Close menu"
            >
              ✕
            </button>
            {LINKS.map((l, i) => (
              <motion.button
                key={l.href}
                onClick={() => navTo(l.href)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 }}
                style={{
                  fontSize: 34, fontWeight: 200, letterSpacing: -0.5,
                  color: 'var(--c-text-2)', cursor: 'pointer',
                  border: 'none', background: 'none', padding: '8px 0',
                  fontFamily: 'inherit', transition: 'color 0.2s',
                }}
                onMouseEnter={e => e.currentTarget.style.color = 'var(--c-text)'}
                onMouseLeave={e => e.currentTarget.style.color = 'var(--c-text-2)'}
              >
                {l.label}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
