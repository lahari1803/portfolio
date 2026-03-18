import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { useScrollReveal } from '../hooks/useScrollReveal';

function CountUp({ target, suffix = '', duration = 2000 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  useEffect(() => {
    if (!inView) return;
    const start = Date.now();
    const end = Date.now() + duration;
    const step = () => {
      const now = Date.now();
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (now < end) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [inView, target, duration]);

  return (
    <span ref={ref}>
      {count}{suffix}
    </span>
  );
}

export default function About() {
  const sectionRef = useScrollReveal();
  const rightRef = useScrollReveal();

  const tags = [
    { label: 'HCI 440', top: '-18px', right: '-10px' },
    { label: 'UX Research', bottom: '10%', left: '-30px' },
    { label: 'Spring 2026', bottom: '-16px', right: '10%' },
  ];

  return (
    <section id="about" style={{ padding: '120px 24px' }}>
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '80px',
            alignItems: 'center',
          }}
        >
          {/* Left — Avatar */}
          <div
            ref={sectionRef}
            className="reveal"
            style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              position: 'relative',
              padding: '60px',
            }}
          >
            {/* Rotating dashed ring */}
            <div
              style={{
                position: 'absolute',
                width: 340,
                height: 340,
                borderRadius: '50%',
                border: '2px dashed rgba(168, 85, 247, 0.3)',
                animation: 'spin-slow 18s linear infinite',
                willChange: 'transform',
              }}
            />
            {/* Inner ring */}
            <div
              style={{
                position: 'absolute',
                width: 310,
                height: 310,
                borderRadius: '50%',
                border: '1px solid rgba(56, 189, 248, 0.15)',
              }}
            />
            {/* Avatar circle */}
            <div
              style={{
                width: 280,
                height: 280,
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #a855f7, #38bdf8, #f472b6)',
                padding: 3,
                position: 'relative',
                flexShrink: 0,
              }}
            >
              <div style={{
                width: '100%',
                height: '100%',
                borderRadius: '50%',
                overflow: 'hidden',
                background: '#0a0a12',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                <img
                  src="/profile.jpg"
                  alt="Lahari Sikilammetla"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'contain',
                    display: 'block',
                  }}
                />
              </div>
            </div>

            {/* Floating tags */}
            {tags.map((tag) => (
              <div
                key={tag.label}
                style={{
                  position: 'absolute',
                  ...tag,
                  padding: '6px 14px',
                  borderRadius: 999,
                  background: 'rgba(5,5,8,0.85)',
                  border: '1px solid rgba(168,85,247,0.3)',
                  backdropFilter: 'blur(12px)',
                  fontSize: '0.78rem',
                  fontWeight: 600,
                  color: 'rgba(168,85,247,0.9)',
                  whiteSpace: 'nowrap',
                  zIndex: 2,
                }}
              >
                {tag.label}
              </div>
            ))}
          </div>

          {/* Right — Content */}
          <div ref={rightRef} className="reveal">
            <p className="section-eyebrow">About Me</p>
            <h2 className="section-heading">Hello, I'm Lahari.</h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 20, marginBottom: 48 }}>
              <p style={{ color: 'var(--text-muted)', lineHeight: 1.8, fontSize: '1rem' }}>
                I'm a UX designer and researcher with a passion for human-centered design. I believe
                the best interfaces are the ones users never have to think about — they just work.
              </p>
              <p style={{ color: 'var(--text-muted)', lineHeight: 1.8, fontSize: '1rem' }}>
                My process is rooted in evidence. I conduct user research not to validate assumptions,
                but to discover what I don't yet know. Every design decision I make traces back to
                something real — an observation, a quote, a pattern.
              </p>
              <p style={{ color: 'var(--text-muted)', lineHeight: 1.8, fontSize: '1rem' }}>
                Currently studying HCI at DePaul University in Chicago, I've led research
                initiatives and design sprints across healthcare, education, and e-commerce
                domains.
              </p>
            </div>

            {/* Stats */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: 24,
              }}
            >
              {[
                { value: 12, suffix: '', label: 'User Interviews' },
                { value: 3, suffix: '', label: 'Case Studies' },
                { value: 40, suffix: '+', label: 'Research Hours' },
              ].map((stat) => (
                <div
                  key={stat.label}
                  style={{
                    padding: '20px 16px',
                    borderRadius: 16,
                    background: 'var(--surface)',
                    border: '1px solid var(--border)',
                    textAlign: 'center',
                  }}
                >
                  <div
                    style={{
                      fontFamily: 'var(--font-serif)',
                      fontSize: 'clamp(1.8rem, 3vw, 2.4rem)',
                      fontWeight: 700,
                      background: 'linear-gradient(135deg, #a855f7, #38bdf8)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text',
                      lineHeight: 1,
                      marginBottom: 6,
                    }}
                  >
                    <CountUp target={stat.value} suffix={stat.suffix} />
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 500 }}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
