import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiLinkedin, FiGithub, FiSend } from 'react-icons/fi';

const SOCIALS = [
  { icon: <FiMail size={18} />, label: 'Email', value: 'hello@yourname.com', href: 'mailto:hello@yourname.com' },
  { icon: <FiLinkedin size={18} />, label: 'LinkedIn', value: 'in/yourname', href: 'https://linkedin.com' },
  { icon: <FiGithub size={18} />, label: 'GitHub', value: '@yourhandle', href: 'https://github.com' },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

  const onChange = (e) => setForm(p => ({ ...p, [e.target.name]: e.target.value }));

  const onSubmit = (e) => {
    e.preventDefault();
    setSending(true);
    setTimeout(() => { setSending(false); setSent(true); }, 1200);
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <motion.div
          className="t-label mb-3"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.1 }}
        >
          Contact
        </motion.div>

        <motion.h2
          className="t-headline mb-3"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          Let's build something<br />
          <span className="text-gradient">remarkable together</span>
        </motion.h2>

        <motion.p
          className="t-body mb-5"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ delay: 0.15 }}
          style={{ maxWidth: 480 }}
        >
          Whether you have a project in mind, a question, or just want to say hi —
          my inbox is always open. I typically respond within 24 hours.
        </motion.p>

        <div className="row g-4">
          {/* Left: contact info */}
          <div className="col-lg-4">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.7 }}
              className="d-flex flex-column gap-3"
            >
              {SOCIALS.map((s, i) => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith('mailto') ? undefined : '_blank'}
                  rel="noopener noreferrer"
                  className="contact-info-card glass"
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ delay: i * 0.1, duration: 0.6 }}
                  whileHover={{
                    y: -4,
                    transition: { duration: 0.35 },
                  }}
                >
                  <div className="contact-icon" style={{ color: 'var(--c-text-2)' }}>
                    {s.icon}
                  </div>
                  <div>
                    <div className="t-label mb-1">{s.label}</div>
                    <div style={{ fontSize: 13, color: 'var(--c-text-2)', fontWeight: 400 }}>
                      {s.value}
                    </div>
                  </div>
                </motion.a>
              ))}

              {/* Availability badge */}
              <motion.div
                className="glass glass-card"
                style={{ padding: '20px 24px' }}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ delay: 0.35 }}
              >
                <div className="d-flex align-items-center gap-3">
                  <div style={{
                    width: 8, height: 8, borderRadius: '50%',
                    background: '#4ade80',
                    boxShadow: '0 0 10px rgba(74,222,128,0.5)',
                    flexShrink: 0,
                  }} />
                  <div>
                    <div style={{ fontSize: 12, color: 'var(--c-text-2)', fontWeight: 400 }}>
                      Currently available
                    </div>
                    <div style={{ fontSize: 11, color: 'var(--c-text-4)', marginTop: 2 }}>
                      Response time &lt; 24 hours
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>

          {/* Right: form */}
          <div className="col-lg-8">
            <motion.div
              className="glass glass-card"
              style={{ padding: 36 }}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              {sent ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-5"
                >
                  <div style={{ fontSize: 48, marginBottom: 16 }}>🎉</div>
                  <h3 style={{ fontSize: 22, fontWeight: 300, color: 'var(--c-text)', marginBottom: 8 }}>
                    Message sent!
                  </h3>
                  <p className="t-body mb-4">
                    Thank you for reaching out. I'll get back to you shortly.
                  </p>
                  <button
                    onClick={() => { setSent(false); setForm({ name: '', email: '', subject: '', message: '' }); }}
                    className="btn-glass btn-secondary-glass"
                  >
                    Send another
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={onSubmit}>
                  <div className="row g-3 mb-3">
                    <div className="col-sm-6">
                      <label className="t-label" style={{ marginBottom: 8, display: 'block' }}>
                        Name
                      </label>
                      <input
                        name="name"
                        value={form.name}
                        onChange={onChange}
                        placeholder="John Doe"
                        required
                        className="input-glass"
                      />
                    </div>
                    <div className="col-sm-6">
                      <label className="t-label" style={{ marginBottom: 8, display: 'block' }}>
                        Email
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={onChange}
                        placeholder="john@example.com"
                        required
                        className="input-glass"
                      />
                    </div>
                  </div>
                  <div className="mb-3">
                    <label className="t-label" style={{ marginBottom: 8, display: 'block' }}>
                      Subject
                    </label>
                    <input
                      name="subject"
                      value={form.subject}
                      onChange={onChange}
                      placeholder="Project inquiry, collaboration..."
                      className="input-glass"
                    />
                  </div>
                  <div className="mb-4">
                    <label className="t-label" style={{ marginBottom: 8, display: 'block' }}>
                      Message
                    </label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={onChange}
                      placeholder="Tell me about your project or idea..."
                      rows={5}
                      required
                      className="input-glass"
                      style={{ resize: 'none' }}
                    />
                  </div>
                  <motion.button
                    type="submit"
                    disabled={sending}
                    className="btn-glass btn-primary-glass"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    style={{ minWidth: 160 }}
                  >
                    {sending ? (
                      <span style={{ opacity: 0.6 }}>Sending…</span>
                    ) : (
                      <><FiSend size={13} /> Send message</>
                    )}
                  </motion.button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
