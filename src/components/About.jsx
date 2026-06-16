import { motion } from 'framer-motion';
import { BsMortarboardFill, BsDownload } from 'react-icons/bs';

const reveal = {
  hidden: { opacity: 0, y: 20 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  }),
};

const TRAITS = [
  'Frontend Development',
  'UI/UX Design',
  'Database Management',
  'Hardware & Networking',
  'Responsive Design',
  'Mobile Development',
];

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">

        <div className="row g-5 align-items-start">

          {/* Left: heading + bio + CV */}
          <div className="col-lg-7">
            <motion.div
              className="t-label mb-4"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
              variants={reveal}
            >
              About me
            </motion.div>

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
            >
              I'm a passionate front-end developer dedicated to crafting beautiful, accessible,
              and responsive websites. My journey began with a curiosity about how technology
              works, leading me to develop a solid foundation in hardware, software, and network
              troubleshooting.
            </motion.p>

            <motion.p
              className="t-body mb-5"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
              variants={reveal}
              custom={1.5}
            >
              Through hands-on experience, I learned to not only build the user-facing side of
              a product but also understand the back-end infrastructure and how data flows with
              database management. Today, I specialize in turning ideas into interactive digital
              experiences, confident in my ability to handle challenges from front-end design
              to broader technical systems.
            </motion.p>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
              variants={reveal}
              custom={2}
            >
              <motion.a
                href="/files/CV-NICOLAS.pdf"
                download="CV-NICOLAS.pdf"
                className="btn-glass btn-primary-glass"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                style={{ display: 'inline-flex', alignItems: 'center', gap: 8, textDecoration: 'none' }}
              >
                <BsDownload size={14} /> Download CV
              </motion.a>
            </motion.div>
          </div>

          {/* Right: education + traits */}
          <div className="col-lg-5">
            <motion.div
              className="d-flex flex-column gap-4"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
              variants={{ visible: { transition: { staggerChildren: 0.1, delayChildren: 0.4 } } }}
            >

              {/* Education card */}
              <motion.div
                variants={reveal}
                className="glass glass-card"
                style={{ padding: '24px 28px' }}
              >
                <div className="d-flex align-items-center gap-3 mb-3">
                  <div style={{
                    width: 40, height: 40,
                    borderRadius: 12,
                    background: 'var(--badge-bg)',
                    border: '1px solid var(--badge-border)',
                    display: 'flex', alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 18, flexShrink: 0,
                    color: 'var(--c-text-2)',
                  }}>
                    <BsMortarboardFill />
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--c-text-4)', letterSpacing: '1px', textTransform: 'uppercase' }}>
                    Education
                  </div>
                </div>
                <div style={{ fontSize: 15, fontWeight: 500, color: 'var(--c-text)', lineHeight: 1.4 }}>
                  Bachelor of Science in<br />Information Technology
                </div>
              </motion.div>

              {/* Traits */}
              <motion.div variants={reveal} className="glass glass-card" style={{ padding: '24px 28px' }}>
                <div style={{ fontSize: 11, color: 'var(--c-text-4)', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: 16 }}>
                  Specializations
                </div>
                <div className="d-flex flex-wrap gap-2">
                  {TRAITS.map((t) => (
                    <span
                      key={t}
                      className="glass glass-pill"
                      style={{
                        padding: '6px 14px',
                        fontSize: 12,
                        fontWeight: 400,
                        color: 'var(--c-text-3)',
                        letterSpacing: '0.2px',
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>

            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
