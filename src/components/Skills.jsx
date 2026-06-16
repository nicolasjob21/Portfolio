import { motion } from 'framer-motion';
import { FaPython } from 'react-icons/fa';
import {
  SiHtml5, SiCss, SiJavascript, SiPhp, SiSharp,
} from 'react-icons/si';

const SKILLS = [
  {
    name: 'HTML',
    icon: <SiHtml5 size={22} />,
    color: '#E34F26',
    desc: 'Semantic markup and web structure using the standard for building web pages',
    level: 95,
  },
  {
    name: 'CSS',
    icon: <SiCss size={22} />,
    color: '#1572B6',
    desc: 'Styling, layouts, animations, and responsive design for modern web interfaces',
    level: 92,
  },
  {
    name: 'JavaScript',
    icon: <SiJavascript size={22} />,
    color: '#F7DF1E',
    desc: 'Dynamic interactivity, animations, and real-time updates on web pages',
    level: 90,
  },
  {
    name: 'PHP',
    icon: <SiPhp size={22} />,
    color: '#777BB4',
    desc: 'Server-side scripting for dynamic content generation and database interaction',
    level: 80,
  },
  {
    name: 'Python',
    icon: <FaPython size={22} />,
    color: '#3776AB',
    desc: 'General-purpose language used in web development, automation, and data science',
    level: 78,
  },
  {
    name: 'C#',
    icon: <SiSharp size={22} />,
    color: '#239120',
    desc: 'Object-oriented language for desktop apps, websites, and games with .NET',
    level: 70,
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
          Programming Languages
        </motion.div>

        <motion.h2
          className="t-headline mb-5"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          Languages I've<br />
          <span className="text-gradient">been using</span>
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
