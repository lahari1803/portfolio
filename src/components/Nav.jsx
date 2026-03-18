import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const links = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Process', href: '#process' },
  { label: 'Contact', href: '#contact' },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (href) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        padding: '0 24px',
        height: 72,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        WebkitBackdropFilter: scrolled ? 'blur(20px)' : 'none',
        background: scrolled ? 'rgba(5, 5, 8, 0.85)' : 'transparent',
        borderBottom: scrolled ? '1px solid rgba(255,255,255,0.06)' : 'none',
        transition: 'all 0.4s ease',
      }}
    >
      {/* Logo */}
      <a
        href="#"
        data-cursor="hover"
        onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
        style={{ display: 'flex', alignItems: 'center', gap: 10, zIndex: 1001 }}
      >
        <div style={{
          width: 38,
          height: 38,
          borderRadius: 10,
          background: 'linear-gradient(135deg, #a855f7, #38bdf8)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: 'var(--font-serif)',
          fontWeight: 700,
          fontSize: '0.95rem',
          color: 'white',
          letterSpacing: '-0.02em',
        }}>LS</div>
      </a>

      {/* Desktop links */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }} className="desktop-nav">
        {links.map((l) => (
          <button
            key={l.label}
            data-cursor="hover"
            onClick={() => handleNav(l.href)}
            style={{
              padding: '8px 16px',
              borderRadius: 8,
              background: 'transparent',
              color: 'rgba(240,240,245,0.7)',
              fontSize: '0.9rem',
              fontWeight: 500,
              transition: 'color 0.2s, background 0.2s',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = 'var(--text)';
              e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = 'rgba(240,240,245,0.7)';
              e.currentTarget.style.background = 'transparent';
            }}
          >
            {l.label}
          </button>
        ))}
        <a
          href="/resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          data-cursor="hover"
          style={{
            padding: '8px 20px',
            borderRadius: 999,
            border: '1.5px solid #a855f7',
            color: '#a855f7',
            fontSize: '0.875rem',
            fontWeight: 600,
            marginLeft: 8,
            transition: 'all 0.25s ease',
            display: 'inline-block',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = '#a855f7';
            e.currentTarget.style.color = 'white';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'transparent';
            e.currentTarget.style.color = '#a855f7';
          }}
        >
          Resume
        </a>
      </div>

      {/* Mobile hamburger */}
      <button
        data-cursor="hover"
        onClick={() => setMenuOpen(!menuOpen)}
        style={{
          display: 'none',
          color: 'var(--text)',
          padding: 8,
          zIndex: 1001,
        }}
        className="hamburger"
      >
        {menuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            style={{
              position: 'fixed',
              top: 72,
              left: 0,
              right: 0,
              background: 'rgba(5, 5, 8, 0.97)',
              backdropFilter: 'blur(20px)',
              borderBottom: '1px solid var(--border)',
              padding: '24px',
              display: 'flex',
              flexDirection: 'column',
              gap: 4,
              zIndex: 999,
            }}
          >
            {links.map((l) => (
              <button
                key={l.label}
                data-cursor="hover"
                onClick={() => handleNav(l.href)}
                style={{
                  padding: '14px 16px',
                  textAlign: 'left',
                  color: 'var(--text)',
                  fontSize: '1.1rem',
                  fontWeight: 500,
                  borderRadius: 8,
                  background: 'transparent',
                  transition: 'background 0.2s',
                }}
              >
                {l.label}
              </button>
            ))}
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                marginTop: 12,
                padding: '12px 20px',
                borderRadius: 999,
                border: '1.5px solid #a855f7',
                color: '#a855f7',
                textAlign: 'center',
                fontWeight: 600,
              }}
            >
              Resume
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .hamburger { display: flex !important; }
        }
      `}</style>
    </motion.nav>
  );
}
