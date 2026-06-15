import { motion } from 'framer-motion';
import {
  FaReact, FaPython, FaGit, FaGithub,
} from 'react-icons/fa';
import {
  SiBootstrap, SiTailwindcss, SiJavascript, SiTypescript,
  SiDjango, SiPostgresql,
} from 'react-icons/si';

const SKILLS = [
  {
    name: 'React.js',
    icon: <FaReact size={22} />,
    color: '#61DAFB',
    desc: 'Component-driven UIs with hooks, context, and modern patterns',
    level: 95,
  },
  {
    name: 'Bootstrap 5',
    icon: <SiBootstrap size={22} />,
    color: '#7952B3',
    desc: 'Rapid responsive layouts with the Bootstrap design system',
    level: 90,
  },
  {
    name: 'Tailwind CSS',
    icon: <SiTailwindcss size={22} />,
    color: '#06B6D4',
    desc: 'Utility-first styling for custom, scalable design systems',
    level: 92,
  },
  {
    name: 'JavaScript',
    icon: <SiJavascript size={22} />,
    color: '#F7DF1E',
    desc: 'Deep ES2024+ knowledge, async patterns, and performance',
    level: 93,
  },
  {
    name: 'TypeScript',
    icon: <SiTypescript size={22} />,
    color: '#3178C6',
    desc: 'Type-safe codebases for large-scale React applications',
    level: 85,
  },
  {
    name: 'Django',
    icon: <SiDjango size={22} />,
    color: '#44B78B',
    desc: 'Robust backend APIs, ORM, auth systems, and REST framework',
    level: 80,
  },
  {
    name: 'Python',
    icon: <FaPython size={22} />,
    color: '#3776AB',
    desc: 'Scripting, automation, data processing, and backend logic',
    level: 82,
  },
  {
    name: 'Git',
    icon: <FaGit size={22} />,
    color: '#F05032',
    desc: 'Version control, branching strategies, and CI/CD workflows',
    level: 90,
  },
  {
    name: 'GitHub',
    icon: <FaGithub size={22} />,
    color: 'var(--c-text)',
    desc: 'Open source collaboration, Actions, and project management',
    level: 90,
  },
  {
    name: 'PostgreSQL',
    icon: <SiPostgresql size={22} />,
    color: '#336791',
    desc: 'Relational schema design, queries, and database optimization',
    level: 75,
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

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <motion.div
          className="t-label mb-3"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          Tech Stack
        </motion.div>

        <motion.h2
          className="t-headline mb-5"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          Tools I work with<br />
          <span className="text-gradient">every day</span>
        </motion.h2>

        <motion.div
          className="row g-3"
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {SKILLS.map((skill) => (
            <div key={skill.name} className="col-6 col-lg-4 col-xl-3">
              <motion.div
                variants={card}
                className="glass glass-card skill-card"
                whileHover={{
                  y: -6,
                  transition: { duration: 0.35, ease: [0.23, 1, 0.32, 1] },
                }}
              >
                <div className="skill-icon" style={{ color: skill.color }}>
                  {skill.icon}
                </div>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 500, color: 'var(--c-text)', marginBottom: 4 }}>
                    {skill.name}
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--c-text-4)', lineHeight: 1.55 }}>
                    {skill.desc}
                  </div>
                </div>
                <LevelBar level={skill.level} />
              </motion.div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
