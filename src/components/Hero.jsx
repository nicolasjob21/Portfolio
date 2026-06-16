import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FiArrowRight, FiArrowDown } from 'react-icons/fi';

const ROLES = ['Front-End Developer', 'UI/UX Designer', 'Web Developer', 'Creative Builder'];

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
      {/* Outer rotating dashed ring */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
        style={{
          position: 'absolute',
          inset: -10,
          borderRadius: '50%',
          border: '2px dashed var(--glass-border)',
        }}
      />

      {/* Glowing ring */}
      <div style={{
        position: 'absolute',
        inset: -4,
        borderRadius: '50%',
        background: 'linear-gradient(135deg, var(--level-fill-from), var(--level-fill-to))',
        padding: 3,
      }}>
        <div style={{
          width: '100%',
          height: '100%',
          borderRadius: '50%',
          background: 'var(--c-bg)',
        }} />
      </div>

      {/* Image */}
      <img
        src="/Profile.jpg"
        alt="Job Nicolas"
        style={{
          width: 300,
          height: 300,
          borderRadius: '50%',
          objectFit: 'cover',
          display: 'block',
          position: 'relative',
          zIndex: 1,
        }}
      />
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
                <div className="t-label">Front-End Developer &amp; UI/UX Designer</div>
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
                  <span className="text-gradient">Job Nicolas</span>
                </h1>
              </motion.div>

              <motion.div variants={item} style={{ minHeight: 28 }}>
                <span style={{ fontSize: 'clamp(15px, 2vw, 18px)', letterSpacing: '-0.3px' }}>
                  <Typewriter words={ROLES} />
                </span>
              </motion.div>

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
