import { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const EXPERIENCES = [
  {
    role: 'Senior Front-End Developer',
    company: 'Company Name',
    type: 'Full-time',
    period: '2023 — Present',
    desc: 'Led UI architecture for an enterprise SaaS platform serving 10,000+ users. Built a comprehensive component library that reduced design-to-development time by 40%. Championed accessibility standards across the product.',
    tags: ['React', 'TypeScript', 'Bootstrap 5', 'Figma', 'Storybook'],
  },
  {
    role: 'UI/UX Designer & Developer',
    company: 'Creative Studio',
    type: 'Full-time',
    period: '2022 — 2023',
    desc: 'Designed and developed web experiences for 10+ clients across fintech, e-commerce, and healthcare verticals. Owned the full design-to-production workflow, from user research to deployed code.',
    tags: ['React', 'Django', 'Tailwind CSS', 'Figma', 'PostgreSQL'],
  },
  {
    role: 'Frontend Developer',
    company: 'Tech Startup',
    type: 'Contract',
    period: '2021 — 2022',
    desc: 'Built responsive marketing sites and internal dashboards from scratch. Introduced a design token system and reusable component library that accelerated delivery velocity by 30%.',
    tags: ['JavaScript', 'Python', 'Bootstrap', 'Git', 'REST API'],
  },
];

export default function Experience() {
  const lineRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          duration: 1.4,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: lineRef.current,
            start: 'top 80%',
            end: 'bottom 20%',
          },
        }
      );
    });
    return () => ctx.revert();
  }, []);

  return (
    <section id="experience" className="section">
      <div className="container">
        <motion.div
          className="t-label mb-3"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          Experience
        </motion.div>

        <motion.h2
          className="t-headline mb-5"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          Where I've<br />
          <span className="text-gradient">made an impact</span>
        </motion.h2>

        <div className="row">
          <div className="col-lg-8">
            <div className="timeline-container">
              <div
                ref={lineRef}
                className="timeline-line"
                style={{ transformOrigin: 'top' }}
              />

              {EXPERIENCES.map((exp, i) => (
                <div key={i} className="timeline-item">
                  <div className="timeline-dot" />

                  <motion.div
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.1 }}
                    transition={{ delay: i * 0.15, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <motion.div
                      className="glass glass-card"
                      style={{ padding: 28 }}
                      whileHover={{
                        y: -4,
                        transition: { duration: 0.35, ease: [0.23, 1, 0.32, 1] },
                      }}
                    >
                      <div className="d-flex justify-content-between align-items-start flex-wrap gap-3 mb-3">
                        <div>
                          <h3 style={{
                            fontSize: 16,
                            fontWeight: 500,
                            color: 'var(--c-text)',
                            marginBottom: 4,
                            letterSpacing: -0.2,
                          }}>
                            {exp.role}
                          </h3>
                          <div className="d-flex align-items-center gap-2">
                            <span style={{ fontSize: 13, color: 'var(--c-text-3)', fontWeight: 400 }}>
                              {exp.company}
                            </span>
                            <span style={{
                              fontSize: 10,
                              padding: '2px 8px',
                              borderRadius: 20,
                              background: 'var(--badge-bg)',
                              border: '1px solid var(--badge-border)',
                              color: 'var(--badge-color)',
                              letterSpacing: '0.5px',
                            }}>
                              {exp.type}
                            </span>
                          </div>
                        </div>
                        <div style={{
                          fontSize: 11,
                          fontFamily: 'monospace',
                          color: 'var(--c-text-4)',
                          letterSpacing: '0.5px',
                          whiteSpace: 'nowrap',
                        }}>
                          {exp.period}
                        </div>
                      </div>

                      <p className="t-body mb-4" style={{ fontSize: 13 }}>
                        {exp.desc}
                      </p>

                      <div className="d-flex flex-wrap gap-2">
                        {exp.tags.map(tag => (
                          <span key={tag} className="tech-badge">{tag}</span>
                        ))}
                      </div>
                    </motion.div>
                  </motion.div>
                </div>
              ))}
            </div>
          </div>

          {/* Side stats */}
          <div className="col-lg-4 d-none d-lg-flex flex-column justify-content-start pt-2">
            <motion.div
              className="glass glass-card"
              style={{ padding: 24, position: 'sticky', top: 100 }}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.3 }}
            >
              <div className="t-label mb-3">Quick stats</div>
              {[
                { label: 'Years active', value: '3+' },
                { label: 'Companies', value: '3' },
                { label: 'Team size led', value: '4' },
                { label: 'Countries worked', value: '2' },
              ].map(s => (
                <div
                  key={s.label}
                  className="d-flex justify-content-between align-items-center py-3"
                  style={{ borderBottom: '1px solid var(--divider)' }}
                >
                  <span style={{ fontSize: 12, color: 'var(--c-text-3)' }}>{s.label}</span>
                  <span style={{ fontSize: 18, fontWeight: 200, color: 'var(--c-text)', letterSpacing: -0.5 }}>{s.value}</span>
                </div>
              ))}

              <motion.button
                className="btn-glass btn-secondary-glass w-100 mt-4"
                style={{ justifyContent: 'center' }}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                Download CV
              </motion.button>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
