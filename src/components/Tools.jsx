import { motion } from 'framer-motion';
import { useScrollReveal } from '../hooks/useScrollReveal';

const toolGroups = [
  {
    category: 'Frontend',
    tools: [
      { name: 'React', icon: '⚛️' },
      { name: 'Next.js', icon: '▲' },
      { name: 'TypeScript', icon: '🔷' },
      { name: 'JavaScript', icon: '🟨' },
      { name: 'HTML5', icon: '🌐' },
      { name: 'CSS3', icon: '🎨' },
    ],
  },
  {
    category: 'Styling',
    tools: [
      { name: 'Tailwind', icon: '💨' },
      { name: 'Framer Motion', icon: '🎭' },
      { name: 'GSAP', icon: '🟢' },
      { name: 'Sass', icon: '💅' },
    ],
  },
  {
    category: 'Design',
    tools: [
      { name: 'Figma', icon: '🖊️' },
      { name: 'Adobe XD', icon: '🟣' },
      { name: 'Illustrator', icon: '🦊' },
      { name: 'Photoshop', icon: '🔵' },
    ],
  },
  {
    category: 'Dev Tools',
    tools: [
      { name: 'Git', icon: '🌿' },
      { name: 'VS Code', icon: '💙' },
      { name: 'Vite', icon: '⚡' },
      { name: 'Webpack', icon: '📦' },
      { name: 'Node.js', icon: '🟩' },
    ],
  },
];

export default function Tools() {
  const { ref, isInView } = useScrollReveal();

  return (
    <section id="tools" className="py-28 px-6 relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-px bg-gradient-to-r from-transparent via-[#7c6af7]/30 to-transparent" />

      <div className="max-w-6xl mx-auto">
        <div ref={ref}>
          <motion.span
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            className="text-xs text-[#7c6af7] tracking-widest uppercase font-medium"
          >
            Tech Stack
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl font-bold text-[#e8e8f0] mt-3 mb-14"
          >
            My <span className="text-[#7c6af7]">toolbox</span>
          </motion.h2>

          <div className="flex flex-col gap-12">
            {toolGroups.map((group, gi) => (
              <motion.div
                key={group.category}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.15 + gi * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              >
                <h3 className="text-[#7878a0] text-xs font-medium uppercase tracking-widest mb-5">
                  {group.category}
                </h3>
                <div className="flex flex-wrap gap-3">
                  {group.tools.map((tool, ti) => (
                    <motion.div
                      key={tool.name}
                      initial={{ opacity: 0, scale: 0.85 }}
                      animate={isInView ? { opacity: 1, scale: 1 } : {}}
                      transition={{ delay: 0.2 + gi * 0.1 + ti * 0.05, duration: 0.4 }}
                      whileHover={{
                        scale: 1.06,
                        borderColor: 'rgba(124,106,247,0.35)',
                        boxShadow: '0 0 20px rgba(124,106,247,0.12)',
                      }}
                      className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-[#13131a] border border-white/5 cursor-default transition-colors duration-200"
                    >
                      <span className="text-lg leading-none">{tool.icon}</span>
                      <span className="text-[#e8e8f0] text-sm font-medium">{tool.name}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
