import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Mail, Linkedin, Github, Copy } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

const EMAIL = 'laharisikilammetla@gmail.com';

export default function Contact() {
  const [toast, setToast] = useState(false);
  const headingRef = useScrollReveal();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  const copyEmail = () => {
    navigator.clipboard.writeText(EMAIL).catch(() => {});
    setToast(true);
    setTimeout(() => setToast(false), 2500);
  };

  const socials = [
    {
      icon: Mail,
      label: 'Email',
      href: `mailto:${EMAIL}`,
      color: '#a855f7',
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/lahari-sikilammetla-a0481929b/',
      color: '#38bdf8',
    },
    {
      icon: Github,
      label: 'GitHub',
      href: 'https://github.com/lahari-sikilammetla',
      color: '#f472b6',
    },
  ];

  return (
    <section id="contact" style={{ padding: '140px 24px 120px' }}>
      {/* Background glow */}
      <div style={{
        position: 'absolute',
        top: '20%',
        left: '50%',
        transform: 'translateX(-50%)',
        width: 700,
        height: 400,
        borderRadius: '50%',
        background: 'radial-gradient(ellipse, rgba(168,85,247,0.08) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div className="container" style={{ textAlign: 'center', position: 'relative', zIndex: 1 }}>
        <div ref={headingRef} className="reveal">
          <p className="section-eyebrow">What's Next?</p>
          <h2
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(2.2rem, 5vw, 3.8rem)',
              fontWeight: 700,
              lineHeight: 1.12,
              marginBottom: 24,
              maxWidth: 700,
              margin: '0 auto 24px',
            }}
          >
            Let's build something meaningful together.
          </h2>
          <p
            style={{
              color: 'var(--text-muted)',
              fontSize: '1.05rem',
              maxWidth: 520,
              margin: '0 auto 56px',
              lineHeight: 1.75,
            }}
          >
            I'm actively looking for UX research and design internships for Summer/Fall 2026.
            I'd love to chat about your team's work.
          </p>
        </div>

        {/* Email link */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          style={{ marginBottom: 52 }}
        >
          <button
            data-cursor="hover"
            onClick={copyEmail}
            style={{
              background: 'none',
              border: 'none',
              color: 'var(--text)',
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(1.3rem, 3.5vw, 2.2rem)',
              fontWeight: 400,
              cursor: 'none',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 12,
              padding: '8px 4px',
              position: 'relative',
              transition: 'color 0.2s',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.color = '#a855f7'; }}
            onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--text)'; }}
          >
            <span style={{ position: 'relative' }}>
              {EMAIL}
              <span
                style={{
                  position: 'absolute',
                  bottom: -4,
                  left: 0,
                  right: 0,
                  height: 2,
                  background: 'linear-gradient(90deg, #a855f7, #38bdf8)',
                  transform: 'scaleX(0)',
                  transformOrigin: 'left',
                  transition: 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                }}
                className="email-underline"
              />
            </span>
            <Copy size={20} style={{ opacity: 0.4 }} />
          </button>
          <style>{`
            button:hover .email-underline { transform: scaleX(1) !important; }
          `}</style>
        </motion.div>

        {/* Social buttons */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
          style={{
            display: 'flex',
            gap: 16,
            justifyContent: 'center',
            flexWrap: 'wrap',
          }}
        >
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="hover"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 10,
                padding: '12px 24px',
                borderRadius: 999,
                background: 'var(--surface)',
                border: '1px solid var(--border)',
                backdropFilter: 'blur(16px)',
                color: 'var(--text)',
                fontSize: '0.9rem',
                fontWeight: 500,
                transition: 'all 0.25s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = s.color + '50';
                e.currentTarget.style.background = s.color + '10';
                e.currentTarget.style.color = s.color;
                e.currentTarget.style.transform = 'translateY(-3px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'var(--border)';
                e.currentTarget.style.background = 'var(--surface)';
                e.currentTarget.style.color = 'var(--text)';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              <s.icon size={18} />
              {s.label}
            </a>
          ))}
        </motion.div>
      </div>

      {/* Toast */}
      <div className={`toast ${toast ? 'show' : ''}`}>
        Copied to clipboard!
      </div>
    </section>
  );
}
