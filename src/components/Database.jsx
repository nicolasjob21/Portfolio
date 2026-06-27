import { motion } from 'framer-motion';
import { SiMysql, SiMongodb } from 'react-icons/si';

const DATABASES = [
  {
    name: 'MySQL',
    icon: <SiMysql size={22} />,
    color: '#4479A1',
    desc: 'Relational database management using SQL for data storage and retrieval',
    level: 82,
  },
  {
    name: 'MongoDB',
    icon: <SiMongodb size={22} />,
    color: '#47A248',
    desc: 'NoSQL document database for flexible, schema-less data storage',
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

export default function Database() {
  return (
    <section id="database" className="section">
      <div className="container">
        <motion.div
          className="t-label mb-3"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          Databases
        </motion.div>

        <motion.h2
          className="t-headline mb-5"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          Databases I've<br />
          <span className="text-gradient">worked with</span>
        </motion.h2>

        <motion.div
          className="row g-3"
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {DATABASES.map((db) => (
            <div key={db.name} className="col-6 col-lg-4 col-xl-3">
              <motion.div
                variants={card}
                className="glass glass-card skill-card"
                whileHover={{
                  y: -6,
                  transition: { duration: 0.35, ease: [0.23, 1, 0.32, 1] },
                }}
              >
                <div className="skill-icon" style={{ color: db.color }}>
                  {db.icon}
                </div>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 500, color: 'var(--c-text)', marginBottom: 4 }}>
                    {db.name}
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--c-text-4)', lineHeight: 1.55 }}>
                    {db.desc}
                  </div>
                </div>
                <LevelBar level={db.level} />
              </motion.div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
