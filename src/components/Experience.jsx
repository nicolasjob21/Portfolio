import { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const EXPERIENCES = [
  {
    role: 'UI/UX Designer',
    desc: 'Designed user interfaces and experiences with a focus on usability and visual consistency. Created wireframes, prototypes, and high-fidelity mockups to bring ideas to life.',
    tags: ['Figma', 'Wireframing', 'Prototyping', 'UI Design', 'UX Research'],
  },
  {
    role: 'Front-End Developer',
    desc: 'Built responsive and accessible web interfaces using modern frontend technologies. Translated designs into clean, functional code with smooth interactions and cross-browser compatibility.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Vue.js', 'React.js', 'Tailwind CSS'],
  },
  {
    role: 'Mobile Developer',
    desc: 'Developed mobile applications with intuitive user interfaces and smooth performance. Focused on delivering consistent experiences across different screen sizes and platforms.',
    tags: ['Mobile UI', 'Responsive Design', 'Cross-platform'],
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

        <div className="row justify-content-center">
          <div className="col-lg-10">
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
                      <div className="mb-3">
                        <h3 style={{
                          fontSize: 16,
                          fontWeight: 500,
                          color: 'var(--c-text)',
                          marginBottom: 0,
                          letterSpacing: -0.2,
                        }}>
                          {exp.role}
                        </h3>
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

        </div>
      </div>
    </section>
  );
}
