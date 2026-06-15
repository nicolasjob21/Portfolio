import { motion } from 'framer-motion';

const STATS = [
  { value: '3+', label: 'Years of\nExperience' },
  { value: '20+', label: 'Projects\nDelivered' },
  { value: '10+', label: 'Happy\nClients' },
  { value: '5★', label: 'Client\nRating' },
];

const reveal = {
  hidden: { opacity: 0, y: 20 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <motion.div
          className="t-label mb-5"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={reveal}
        >
          About me
        </motion.div>

        <div className="row g-4 align-items-start">
          {/* Left: Text */}
          <div className="col-lg-7">
            <motion.h2
              className="t-headline mb-4"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
              variants={reveal}
              custom={0.5}
            >
              Designing with purpose,<br />
              <span className="text-gradient">building with precision</span>
            </motion.h2>

            <motion.p
              className="t-body mb-4"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
              variants={reveal}
              custom={1}
              style={{ maxWidth: 560 }}
            >
              I'm a Frontend Developer and UI/UX Designer who believes that great
              software is born at the intersection of thoughtful design and clean
              engineering. With 3+ years of experience, I've built everything from
              pixel-perfect marketing sites to scalable SaaS platforms.
            </motion.p>

            <motion.p
              className="t-body mb-5"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
              variants={reveal}
              custom={1.5}
              style={{ maxWidth: 560 }}
            >
              When I'm not pushing pixels or writing components, I'm exploring the
              latest in design systems, motion design, and fullstack architecture.
              I care deeply about accessibility, performance, and the details that
              make an interface feel alive.
            </motion.p>

            {/* Trait pills */}
            <motion.div
              className="d-flex flex-wrap gap-2"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
              variants={reveal}
              custom={2}
            >
              {['Systems Thinker', 'Detail Oriented', 'Design-Driven', 'Performance First', 'Accessible UI', 'Open Source'].map((t) => (
                <span
                  key={t}
                  className="glass glass-pill"
                  style={{
                    padding: '7px 16px',
                    fontSize: 12,
                    fontWeight: 400,
                    color: 'var(--c-text-3)',
                    letterSpacing: '0.2px',
                  }}
                >
                  {t}
                </span>
              ))}
            </motion.div>
          </div>

          {/* Right: Stats grid */}
          <div className="col-lg-5">
            <motion.div
              className="row g-3"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
              variants={{ visible: { transition: { staggerChildren: 0.08, delayChildren: 0.3 } } }}
            >
              {STATS.map((s) => (
                <div key={s.label} className="col-6">
                  <motion.div
                    variants={reveal}
                    className="glass glass-card"
                    style={{ padding: 28, textAlign: 'center' }}
                  >
                    <div style={{
                      fontSize: 40,
                      fontWeight: 200,
                      color: 'var(--c-text)',
                      letterSpacing: -2,
                      lineHeight: 1,
                      marginBottom: 10,
                    }}>
                      {s.value}
                    </div>
                    <div style={{
                      fontSize: 11,
                      color: 'var(--c-text-4)',
                      letterSpacing: '0.5px',
                      lineHeight: 1.5,
                      whiteSpace: 'pre-line',
                    }}>
                      {s.label}
                    </div>
                  </motion.div>
                </div>
              ))}

              {/* Location card */}
              <div className="col-12">
                <motion.div
                  variants={reveal}
                  className="glass glass-card"
                  style={{ padding: '20px 24px' }}
                >
                  <div className="d-flex align-items-center gap-3">
                    <div style={{
                      width: 36, height: 36,
                      borderRadius: 10,
                      background: 'var(--badge-bg)',
                      border: '1px solid var(--badge-border)',
                      display: 'flex', alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: 16, flexShrink: 0,
                    }}>
                      📍
                    </div>
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 400, color: 'var(--c-text-2)' }}>
                        Based in — Your City
                      </div>
                      <div style={{ fontSize: 11, color: 'var(--c-text-4)', marginTop: 2 }}>
                        Open to remote &amp; on-site
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
