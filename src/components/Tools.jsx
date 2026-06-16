import { motion } from 'framer-motion';
import { SiDjango, SiTypescript, SiDocker, SiGit, SiReact, SiVuedotjs, SiTailwindcss, SiMysql } from 'react-icons/si';

const TOOLS = [
  {
    name: 'React.js',
    icon: <SiReact size={22} />,
    color: '#61DAFB',
    desc: 'Component-driven UIs with hooks, context, and modern React patterns',
    level: 88,
  },
  {
    name: 'Vue.js',
    icon: <SiVuedotjs size={22} />,
    color: '#4FC08D',
    desc: 'Progressive JavaScript framework for building reactive user interfaces',
    level: 75,
  },
  {
    name: 'TypeScript',
    icon: <SiTypescript size={22} />,
    color: '#3178C6',
    desc: 'Type-safe development for scalable and maintainable codebases',
    level: 80,
  },
  {
    name: 'Tailwind CSS',
    icon: <SiTailwindcss size={22} />,
    color: '#06B6D4',
    desc: 'Utility-first CSS framework for building custom, responsive designs fast',
    level: 85,
  },
  {
    name: 'MySQL',
    icon: <SiMysql size={22} />,
    color: '#4479A1',
    desc: 'Relational database management using SQL for data storage and retrieval',
    level: 82,
  },
  {
    name: 'Django',
    icon: <SiDjango size={22} />,
    color: '#44B78B',
    desc: 'Robust backend APIs, ORM, authentication systems, and REST framework',
    level: 78,
  },
  {
    name: 'Git',
    icon: <SiGit size={22} />,
    color: '#F05032',
    desc: 'Version control, branching strategies, and collaborative workflows',
    level: 85,
  },
  {
    name: 'Docker',
    icon: <SiDocker size={22} />,
    color: '#2496ED',
    desc: 'Containerized environments for consistent development and deployment',
    level: 65,
  },
];

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07, delayChildren: 0.1 } },
};
const card = {
  hidden: { opacity: 0, y: 18, scale: 0.97 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

function LevelBar({ level }) {
  return (
    <div style={{
      height: 2,
      borderRadius: 2,
      background: 'var(--level-track)',
      overflow: 'hidden',
      marginTop: 'auto',
    }}>
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
        style={{
          height: '100%',
          width: `${level}%`,
          background: 'linear-gradient(90deg, var(--level-fill-from), var(--level-fill-to))',
          borderRadius: 2,
          transformOrigin: 'left',
        }}
      />
    </div>
  );
}

export default function Tools() {
  return (
    <section id="tools" className="section">
      <div className="container">
        <motion.div
          className="t-label mb-3"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          Frameworks &amp; Tools
        </motion.div>

        <motion.h2
          className="t-headline mb-5"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          Tools I build<br />
          <span className="text-gradient">with</span>
        </motion.h2>

        <motion.div
          className="row g-3"
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {TOOLS.map((tool) => (
            <div key={tool.name} className="col-6 col-lg-4 col-xl-3">
              <motion.div
                variants={card}
                className="glass glass-card skill-card"
                whileHover={{
                  y: -6,
                  transition: { duration: 0.35, ease: [0.23, 1, 0.32, 1] },
                }}
              >
                <div className="skill-icon" style={{ color: tool.color }}>
                  {tool.icon}
                </div>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 500, color: 'var(--c-text)', marginBottom: 4 }}>
                    {tool.name}
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--c-text-4)', lineHeight: 1.55 }}>
                    {tool.desc}
                  </div>
                </div>
                <LevelBar level={tool.level} />
              </motion.div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
