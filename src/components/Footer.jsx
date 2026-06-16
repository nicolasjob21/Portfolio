import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin } from 'react-icons/fi';
import { FaInstagram } from 'react-icons/fa';

export default function Footer() {
  const goTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="footer">
      <div className="container">
        <div className="d-flex flex-column flex-sm-row align-items-center justify-content-between gap-4">
          {/* Left */}
          <div className="d-flex align-items-center gap-4">
            <span style={{ fontSize: 12, color: 'var(--c-text-4)' }}>
              © {new Date().getFullYear()} Nicolas. All rights reserved.
            </span>
          </div>

          {/* Socials */}
          <div className="d-flex align-items-center gap-3">
            {[
              { icon: <FiGithub size={15} />, href: 'https://github.com/nicolasjob21' },
              { icon: <FiLinkedin size={15} />, href: 'https://www.linkedin.com/in/manuel-job-nicolas-069b19347/' },
              { icon: <FaInstagram size={15} />, href: 'https://www.instagram.com/nclsjobbb/' },
            ].map(({ icon, href }, i) => (
              <motion.a
                key={i}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="glass glass-pill"
                style={{
                  width: 34, height: 34,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: 'var(--c-text-3)',
                }}
                whileHover={{ scale: 1.12, color: 'var(--c-text)' }}
                whileTap={{ scale: 0.93 }}
              >
                {icon}
              </motion.a>
            ))}

            {/* Back to top */}
            <motion.button
              onClick={goTop}
              className="glass glass-pill"
              style={{
                padding: '7px 16px',
                fontSize: 11,
                color: 'var(--c-text-3)',
                border: 'none',
                cursor: 'pointer',
                letterSpacing: '0.5px',
              }}
              whileHover={{ scale: 1.05, color: 'var(--c-text-2)' }}
              whileTap={{ scale: 0.95 }}
            >
              ↑ Top
            </motion.button>
          </div>
        </div>
      </div>
    </footer>
  );
}
