import { motion } from 'framer-motion';
import { FiExternalLink, FiGithub, FiArrowRight } from 'react-icons/fi';


const PROJECTS = [
  {
    title: 'BT Inventory',
    desc: 'A full-featured inventory management system with role-based access control, stock tracking, and real-time updates. Built with Django and deployed on Render.',
    tags: ['Django', 'Python', 'PostgreSQL', 'Bootstrap 5', 'REST API'],
    image: '/bt-inventory.png',
    live: 'https://bt-inventory.onrender.com/accounts/login/',
    github: '#',
    featured: true,
  },
  {
    title: 'SaaS Analytics Dashboard',
    desc: 'Real-time analytics platform with dynamic charts, exportable data tables, and a widget customization system. Onboarded 500+ users in the first month.',
    tags: ['React', 'TypeScript', 'Python', 'PostgreSQL', 'REST API'],
    image: null,
    live: '#',
    github: '#',
    featured: true,
  },
  {
    title: 'Design System',
    desc: 'A comprehensive component library with 80+ accessible components, dark mode, and full Figma integration. Used across 3 production applications.',
    tags: ['React', 'TypeScript', 'Storybook', 'Figma'],
    image: null,
    live: '#',
    github: '#',
    featured: false,
  },
  {
    title: 'Portfolio CMS',
    desc: 'A headless CMS-backed portfolio platform built for creatives. Features drag-and-drop project management, custom theming, and instant deployment.',
    tags: ['Next.js', 'Django', 'Tailwind CSS', 'GitHub Actions'],
    image: null,
    live: '#',
    github: '#',
    featured: false,
  },
];

function Mockup({ image, live, lines }) {
  const isLive = live && live !== '#';

  return (
    <div className="project-mockup">
      {/* Browser chrome bar */}
      <div className="mockup-bar">
        <div className="mockup-dot" />
        <div className="mockup-dot" />
        <div className="mockup-dot" />
        {isLive && (
          <div style={{
            marginLeft: 'auto',
            display: 'flex', alignItems: 'center', gap: 5,
            fontSize: 9, letterSpacing: '0.8px',
            color: 'rgba(100,200,120,0.8)',
          }}>
            <span style={{
              width: 5, height: 5, borderRadius: '50%',
              background: '#4ade80',
              boxShadow: '0 0 5px rgba(74,222,128,0.9)',
              display: 'inline-block',
            }} />
            LIVE
          </div>
        )}
      </div>

      {isLive ? (
        /* Live iframe — scales the real site to fit the mockup area */
        <div style={{
          position: 'relative',
          width: '100%',
          height: 'calc(100% - 28px)',
          overflow: 'hidden',
          background: '#fff',
        }}>
          {/* Static screenshot sits underneath as fallback */}
          {image && (
            <img
              src={image}
              alt="Project screenshot"
              style={{
                position: 'absolute', inset: 0,
                width: '100%', height: '100%',
                objectFit: 'cover', objectPosition: 'top left',
              }}
            />
          )}
          {/* Scaled-down iframe renders the live site */}
          <iframe
            src={live}
            title="Live preview"
            sandbox="allow-scripts allow-same-origin"
            style={{
              position: 'absolute',
              top: 0, left: 0,
              width: '200%',
              height: '200%',
              transform: 'scale(0.5)',
              transformOrigin: 'top left',
              border: 'none',
              pointerEvents: 'none',
            }}
          />
        </div>
      ) : image ? (
        <img
          src={image}
          alt="Project screenshot"
          loading="lazy"
          style={{
            width: '100%',
            height: 'calc(100% - 28px)',
            objectFit: 'cover',
            objectPosition: 'top left',
            display: 'block',
          }}
        />
      ) : (
        <div className="mockup-content">
          {Array.from({ length: lines }).map((_, i) => (
            <div
              key={i}
              className="mockup-line"
              style={{ width: `${[80, 60, 90, 70][i % 4]}%` }}
            />
          ))}
          <div className="mockup-block" />
          <div className="d-flex gap-2 mt-1">
            {[50, 35, 45].map((w, i) => (
              <div
                key={i}
                style={{
                  height: 6,
                  width: `${w}%`,
                  borderRadius: 3,
                  background: 'var(--badge-bg)',
                }}
              />
            ))}
          </div>
        </div>
      )}

      {/* Bottom fade */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'linear-gradient(to bottom, transparent 55%, var(--c-card) 100%)',
        opacity: image ? 0.35 : 0.5,
        pointerEvents: 'none',
      }} />
    </div>
  );
}

function ProjectLinks({ live, github, size = 12 }) {
  const linkStyle = {
    fontSize: size,
    color: 'var(--c-text-4)',
    transition: 'color 0.2s',
    display: 'inline-flex',
    alignItems: 'center',
    gap: 4,
  };
  return (
    <div className="d-flex gap-3">
      {live !== '#' && (
        <a
          href={live}
          target="_blank"
          rel="noopener noreferrer"
          style={linkStyle}
          onClick={e => e.stopPropagation()}
          onMouseEnter={e => e.currentTarget.style.color = 'var(--c-text)'}
          onMouseLeave={e => e.currentTarget.style.color = 'var(--c-text-4)'}
        >
          <FiExternalLink size={size} /> Live demo
        </a>
      )}
      {github !== '#' && (
        <a
          href={github}
          target="_blank"
          rel="noopener noreferrer"
          style={linkStyle}
          onClick={e => e.stopPropagation()}
          onMouseEnter={e => e.currentTarget.style.color = 'var(--c-text)'}
          onMouseLeave={e => e.currentTarget.style.color = 'var(--c-text-4)'}
        >
          <FiGithub size={size} /> GitHub
        </a>
      )}
    </div>
  );
}

function ProjectCard({ project, featured, delay }) {
  const isLive = project.live !== '#';

  const handleClick = () => {
    if (isLive) window.open(project.live, '_blank', 'noopener,noreferrer');
  };

  return (
    <motion.div
      className="glass project-card"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ delay, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{
        y: featured ? -8 : -6,
        transition: { duration: 0.4, ease: [0.23, 1, 0.32, 1] },
      }}
      onClick={handleClick}
      style={{ cursor: isLive ? 'pointer' : 'default' }}
      role={isLive ? 'link' : undefined}
    >
      <Mockup image={project.image} live={project.live} lines={project.mockupLines || 3} />
      <div className="project-info">
        <div className="d-flex align-items-start justify-content-between gap-2 mb-2">
          <h3 style={{
            fontSize: featured ? 19 : 17,
            fontWeight: 400,
            color: 'var(--c-text)',
            margin: 0,
            letterSpacing: featured ? -0.4 : -0.3,
          }}>
            {project.title}
          </h3>
          {isLive && (
            <FiExternalLink size={14} style={{ color: 'var(--c-text-4)', flexShrink: 0, marginTop: 3 }} />
          )}
        </div>
        <p className="t-body mb-4" style={{ fontSize: 13 }}>
          {project.desc}
        </p>
        <div className="d-flex flex-wrap gap-2 mb-3">
          {project.tags.map(tag => (
            <span key={tag} className="tech-badge">{tag}</span>
          ))}
        </div>
        <ProjectLinks live={project.live} github={project.github} />
      </div>
    </motion.div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <motion.div
          className="t-label mb-3"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.1 }}
        >
          Selected work
        </motion.div>

        <div className="d-flex align-items-end justify-content-between flex-wrap gap-3 mb-5">
          <motion.h2
            className="t-headline mb-0"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            Things I've<br />
            <span className="text-gradient">built &amp; shipped</span>
          </motion.h2>
          <motion.a
            href="#contact"
            onClick={(e) => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }); }}
            className="d-flex align-items-center gap-2"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.1 }}
            style={{ fontSize: 13, color: 'var(--c-text-4)', fontWeight: 400 }}
            whileHover={{ color: 'var(--c-text-2)' }}
          >
            See all work <FiArrowRight size={13} />
          </motion.a>
        </div>

        {/* Featured */}
        <div className="row g-4 mb-4">
          {PROJECTS.filter(p => p.featured).map((project, i) => (
            <div key={project.title} className="col-md-6">
              <ProjectCard project={project} featured delay={i * 0.12} />
            </div>
          ))}
        </div>

        {/* Additional */}
        <div className="row g-4">
          {PROJECTS.filter(p => !p.featured).map((project, i) => (
            <div key={project.title} className="col-md-6">
              <ProjectCard project={project} featured={false} delay={i * 0.1} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
