import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FiArrowRight, FiArrowDown } from 'react-icons/fi';

const ROLES = ['Frontend Developer', 'UI/UX Designer', 'Software Engineer', 'Creative Builder'];

function Typewriter({ words }) {
  const [idx, setIdx] = useState(0);
  const [text, setText] = useState('');
  const [del, setDel] = useState(false);

  useEffect(() => {
    const word = words[idx];
    let t;
    if (!del && text.length < word.length) {
      t = setTimeout(() => setText(word.slice(0, text.length + 1)), 72);
    } else if (!del && text.length === word.length) {
      t = setTimeout(() => setDel(true), 2600);
    } else if (del && text.length > 0) {
      t = setTimeout(() => setText(text.slice(0, -1)), 38);
    } else {
      setDel(false);
      setIdx(i => (i + 1) % words.length);
    }
    return () => clearTimeout(t);
  }, [text, del, idx, words]);

  return (
    <span style={{ color: 'var(--c-text-3)', fontWeight: 200 }}>
      {text}
      <span style={{
        display: 'inline-block',
        width: 2, height: '0.85em',
        background: 'var(--c-text-4)',
        marginLeft: 3,
        verticalAlign: 'middle',
        animation: 'blink 1.1s step-end infinite',
      }} />
    </span>
  );
}

/* ─── Glass Portrait Frame ────────────────────────────────── */
function GlassPortraitFrame() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92, y: 24 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 1.1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
      style={{ position: 'relative', display: 'inline-block' }}
    >
      {/* Outer halo */}
      <div style={{
        position: 'absolute',
        inset: -36,
        borderRadius: 68,
        background: 'rgba(128,128,128,0.03)',
        backdropFilter: 'blur(60px)',
        WebkitBackdropFilter: 'blur(60px)',
        border: '1px solid var(--glass-border)',
        boxShadow: '0 0 80px rgba(0,0,0,0.04), 0 40px 120px rgba(0,0,0,0.1)',
      }} />

      {/* Mid glass ring */}
      <div style={{
        position: 'absolute',
        inset: -12,
        borderRadius: 46,
        background: 'var(--glass-bg)',
        backdropFilter: 'var(--glass-blur)',
        WebkitBackdropFilter: 'var(--glass-blur)',
        border: '1px solid var(--glass-border)',
        borderTop: '1px solid var(--glass-border-top)',
        boxShadow: 'var(--glass-shadow)',
        overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(155deg, var(--glass-sheen) 0%, transparent 50%)',
        }} />
      </div>

      {/* Inner portrait container — CSS class controls width/height/radius */}
      <div
        className="portrait-frame-inner"
        style={{
          position: 'relative',
          background: 'linear-gradient(165deg, #1c1c1c 0%, #111 100%)',
          border: '1px solid rgba(255,255,255,0.10)',
          borderTop: '1px solid rgba(255,255,255,0.20)',
          overflow: 'hidden',
          boxShadow: `
            inset 0 1px 0 rgba(255,255,255,0.12),
            inset 0 -1px 0 rgba(0,0,0,0.3),
            0 20px 60px rgba(0,0,0,0.6)
          `,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 12,
        }}
      >
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0, height: '45%',
          background: 'linear-gradient(to bottom, rgba(255,255,255,0.04) 0%, transparent 100%)',
          pointerEvents: 'none',
        }} />
        <div style={{
          position: 'absolute', top: 0, left: '20%', right: '20%', height: 1,
          background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)',
        }} />

        {/* Portrait placeholder — CSS class controls size */}
        <div
          className="portrait-avatar"
          style={{
            borderRadius: '50%',
            background: 'linear-gradient(145deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.02) 100%)',
            border: '1px solid rgba(255,255,255,0.12)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          👤
        </div>

        <div style={{ textAlign: 'center', padding: '0 20px' }}>
          <div style={{ fontSize: 18, fontWeight: 500, color: 'rgba(255,255,255,0.85)', letterSpacing: -0.3 }}>
            Your Name
          </div>
          <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.3)', marginTop: 4, letterSpacing: '0.5px' }}>
            Frontend Developer
          </div>
        </div>
      </div>

      {/* Floating status pill */}
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        style={{
          position: 'absolute',
          bottom: -22,
          left: '50%',
          transform: 'translateX(-50%)',
          background: 'var(--glass-bg)',
          backdropFilter: 'blur(30px)',
          WebkitBackdropFilter: 'blur(30px)',
          border: '1px solid var(--glass-border)',
          borderTop: '1px solid var(--glass-border-top)',
          borderRadius: 9999,
          padding: '9px 18px',
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          whiteSpace: 'nowrap',
          boxShadow: 'var(--glass-shadow)',
          zIndex: 10,
        }}
      >
        <span style={{
          width: 7, height: 7, borderRadius: '50%',
          background: '#4ade80',
          boxShadow: '0 0 8px rgba(74,222,128,0.6)',
          flexShrink: 0,
        }} />
        <span style={{ fontSize: 11, color: 'var(--c-text-3)', fontWeight: 400, letterSpacing: '0.3px' }}>
          Open to opportunities
        </span>
      </motion.div>

      {/* Sparkle — hidden on tablet/mobile via CSS class */}
      <motion.div
        className="portrait-badge-sparkle"
        animate={{ y: [0, -10, 0], rotate: [8, 10, 8] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
        style={{
          position: 'absolute',
          top: -26, right: -26,
          width: 68, height: 68,
          borderRadius: 20,
          background: 'var(--glass-bg)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          border: '1px solid var(--glass-border)',
          borderTop: '1px solid var(--glass-border-top)',
          boxShadow: 'var(--glass-shadow)',
          transform: 'rotate(8deg)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 22,
          color: 'var(--c-text-2)',
        }}
      >
        ✦
      </motion.div>

      {/* Experience badge — hidden on tablet/mobile via CSS class */}
      <motion.div
        className="portrait-badge-exp"
        animate={{ y: [0, -7, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        style={{
          position: 'absolute',
          top: '30%',
          left: -62,
          background: 'var(--glass-bg)',
          backdropFilter: 'blur(25px)',
          WebkitBackdropFilter: 'blur(25px)',
          border: '1px solid var(--glass-border)',
          borderTop: '1px solid var(--glass-border-top)',
          borderRadius: 14,
          padding: '10px 14px',
          boxShadow: 'var(--glass-shadow)',
          textAlign: 'center',
          minWidth: 60,
        }}
      >
        <div style={{ fontSize: 20, fontWeight: 200, color: 'var(--c-text)', lineHeight: 1, letterSpacing: -1 }}>3+</div>
        <div style={{ fontSize: 9, color: 'var(--c-text-4)', marginTop: 3, letterSpacing: '0.5px', lineHeight: 1.3 }}>
          Years<br />exp.
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ─── Hero Section ────────────────────────────────────────── */
const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.11, delayChildren: 0.2 } },
};
const item = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] } },
};

export default function Hero() {
  return (
    <section
      id="hero"
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        zIndex: 1,
        paddingTop: 'clamp(80px, 12vw, 120px)',
        paddingBottom: 60,
      }}
    >
      <style>{`@keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }`}</style>

      <div className="container">
        <div className="row align-items-center g-4 g-lg-5">

          {/* Left: Text */}
          <div className="col-lg-6 order-2 order-lg-1">
            <motion.div
              variants={stagger}
              initial="hidden"
              animate="show"
              style={{ display: 'flex', flexDirection: 'column', gap: 24 }}
            >
              <motion.div variants={item}>
                <div className="t-label">Software Engineer &amp; Designer</div>
              </motion.div>

              <motion.div variants={item}>
                <h1 style={{
                  fontSize: 'clamp(40px, 7vw, 96px)',
                  fontWeight: 200,
                  letterSpacing: 'clamp(-1.5px, -0.04em, -3px)',
                  lineHeight: 1.06,
                  color: 'var(--c-text)',
                  margin: 0,
                }}>
                  Hi, I'm<br />
                  <span className="text-gradient">Your Name</span>
                </h1>
              </motion.div>

              <motion.div variants={item} style={{ minHeight: 28 }}>
                <span style={{ fontSize: 'clamp(15px, 2vw, 18px)', letterSpacing: '-0.3px' }}>
                  <Typewriter words={ROLES} />
                </span>
              </motion.div>

              <motion.p variants={item} className="t-body" style={{ maxWidth: 500, margin: 0 }}>
                Crafting pixel-perfect interfaces and seamless user experiences.
                I bridge the gap between thoughtful design and bulletproof
                engineering — turning complex ideas into elegant, fast products.
              </motion.p>

              <motion.div variants={item} style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
                <motion.button
                  onClick={() => document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  className="btn-glass btn-primary-glass"
                >
                  View my work <FiArrowRight size={14} />
                </motion.button>

                <motion.button
                  onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  className="btn-glass btn-secondary-glass"
                >
                  Get in touch
                </motion.button>
              </motion.div>

              <motion.div
                variants={item}
                style={{ display: 'flex', alignItems: 'center', gap: 10, paddingTop: 4 }}
              >
                <motion.div
                  animate={{ y: [0, 5, 0] }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                  style={{ color: 'var(--c-text-4)', lineHeight: 1 }}
                >
                  <FiArrowDown size={13} />
                </motion.div>
                <span style={{ fontSize: 10, letterSpacing: '2.5px', textTransform: 'uppercase', color: 'var(--c-text-4)' }}>
                  Scroll to explore
                </span>
              </motion.div>
            </motion.div>
          </div>

          {/* Right: Glass portrait */}
          <div
            className="col-lg-6 order-1 order-lg-2"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: 'clamp(24px, 5vw, 50px) clamp(16px, 4vw, 40px)',
            }}
          >
            <GlassPortraitFrame />
          </div>

        </div>
      </div>
    </section>
  );
}
