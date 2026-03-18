import { motion, useMotionValue, useSpring } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { useRef, useEffect, useState } from 'react';

function MagneticButton({ children, strength = 0.35 }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 280, damping: 22 });
  const sy = useSpring(y, { stiffness: 280, damping: 22 });

  const handleMouseMove = (e) => {
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left - rect.width / 2) * strength);
    y.set((e.clientY - rect.top - rect.height / 2) * strength);
  };
  const handleMouseLeave = () => { x.set(0); y.set(0); };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: sx, y: sy, display: 'inline-block' }}
    >
      {children}
    </motion.div>
  );
}

function ScrambleText({ text }) {
  const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%';
  const [display, setDisplay] = useState(text);
  useEffect(() => {
    let frame = 0;
    const total = 28;
    const id = setInterval(() => {
      frame++;
      const progress = frame / total;
      const revealed = Math.floor(progress * text.length);
      setDisplay(
        text.split('').map((ch, i) => {
          if (ch === ' ' || i < revealed) return ch;
          return CHARS[Math.floor(Math.random() * CHARS.length)];
        }).join('')
      );
      if (frame >= total) { setDisplay(text); clearInterval(id); }
    }, 45);
    return () => clearInterval(id);
  }, [text]);
  return <span>{display}</span>;
}

const headingWords = ['Designing', 'experiences', 'that', 'feel', 'inevitable.'];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1, delayChildren: 0.3 },
  },
};

const wordVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1], delay },
  }),
};

export default function Hero() {
  return (
    <section
      id="hero"
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
        padding: '120px 24px 80px',
      }}
    >
      {/* Background orbs */}
      <motion.div
        animate={{ x: [0, 30, 0], y: [0, -40, 0], scale: [1, 1.1, 1] }}
        transition={{ duration: 8, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}
        style={{
          position: 'absolute',
          width: 600,
          height: 600,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(168,85,247,0.18) 0%, transparent 70%)',
          top: '10%',
          left: '-10%',
          pointerEvents: 'none',
          willChange: 'transform',
        }}
      />
      <motion.div
        animate={{ x: [0, -25, 0], y: [0, 35, 0], scale: [1, 1.15, 1] }}
        transition={{ duration: 10, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut', delay: 1 }}
        style={{
          position: 'absolute',
          width: 500,
          height: 500,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(56,189,248,0.14) 0%, transparent 70%)',
          top: '30%',
          right: '-8%',
          pointerEvents: 'none',
          willChange: 'transform',
        }}
      />
      <motion.div
        animate={{ x: [0, 20, 0], y: [0, 25, 0], scale: [1, 1.08, 1] }}
        transition={{ duration: 9, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut', delay: 2 }}
        style={{
          position: 'absolute',
          width: 400,
          height: 400,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(244,114,182,0.12) 0%, transparent 70%)',
          bottom: '5%',
          left: '35%',
          pointerEvents: 'none',
          willChange: 'transform',
        }}
      />

      {/* Dot grid overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'radial-gradient(rgba(255,255,255,0.06) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
          pointerEvents: 'none',
          maskImage: 'radial-gradient(ellipse 80% 80% at 50% 50%, black 30%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 80% 80% at 50% 50%, black 30%, transparent 100%)',
        }}
      />

      {/* Content */}
      <div
        style={{
          position: 'relative',
          zIndex: 1,
          maxWidth: 900,
          width: '100%',
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 0,
        }}
      >
        {/* Availability badge */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            padding: '8px 18px',
            borderRadius: 999,
            background: 'rgba(34, 197, 94, 0.08)',
            border: '1px solid rgba(34, 197, 94, 0.25)',
            fontSize: '0.82rem',
            fontWeight: 500,
            color: 'rgba(134, 239, 172, 0.9)',
            marginBottom: 40,
            letterSpacing: '0.01em',
          }}
        >
          <span style={{
            width: 7,
            height: 7,
            borderRadius: '50%',
            background: '#22c55e',
            boxShadow: '0 0 8px #22c55e',
            flexShrink: 0,
          }} />
          Available for internships · Spring 2026
        </motion.div>

        {/* Main heading */}
        <motion.h1
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(52px, 9vw, 96px)',
            fontWeight: 700,
            lineHeight: 1.08,
            letterSpacing: '-0.02em',
            marginBottom: 32,
            display: 'flex',
            flexWrap: 'wrap',
            gap: '0.25em',
            justifyContent: 'center',
          }}
        >
          {headingWords.map((word, i) => (
            <motion.span key={i} variants={wordVariants} style={{ display: 'inline-block' }}>
              {word === 'inevitable.' ? (
                <span style={{
                  background: 'linear-gradient(135deg, #a855f7 0%, #38bdf8 50%, #f472b6 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}>
                  {word}
                </span>
              ) : word}
            </motion.span>
          ))}
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0.9}
          style={{
            fontSize: 'clamp(1rem, 2vw, 1.2rem)',
            color: 'var(--text-muted)',
            maxWidth: 560,
            lineHeight: 1.7,
            marginBottom: 48,
          }}
        >
          <ScrambleText text="UX Designer & Researcher — I turn messy complexity" /><br />
          <ScrambleText text="into clarity that feels obvious in hindsight." />
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={1.1}
          style={{
            display: 'flex',
            gap: 16,
            flexWrap: 'wrap',
            justifyContent: 'center',
          }}
        >
          <MagneticButton>
            <button
              data-cursor="hover"
              onClick={() => document.querySelector('#work')?.scrollIntoView({ behavior: 'smooth' })}
              style={{
                padding: '14px 32px',
                borderRadius: 999,
                background: 'linear-gradient(135deg, #a855f7, #38bdf8)',
                color: 'white',
                fontSize: '0.95rem',
                fontWeight: 600,
                cursor: 'none',
                transition: 'opacity 0.2s, box-shadow 0.2s',
                display: 'flex',
                alignItems: 'center',
                gap: 8,
              }}
              onMouseEnter={(e) => { e.currentTarget.style.boxShadow = '0 0 30px rgba(168,85,247,0.6)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.boxShadow = 'none'; }}
            >
              View My Work →
            </button>
          </MagneticButton>
          <MagneticButton>
            <button
              data-cursor="hover"
              onClick={() => document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' })}
              style={{
                padding: '14px 32px',
                borderRadius: 999,
                background: 'transparent',
                border: '1.5px solid rgba(255,255,255,0.15)',
                color: 'var(--text)',
                fontSize: '0.95rem',
                fontWeight: 600,
                cursor: 'none',
                transition: 'border-color 0.2s, background 0.2s',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.4)';
                e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)';
                e.currentTarget.style.background = 'transparent';
              }}
            >
              Read My Story
            </button>
          </MagneticButton>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <div
        style={{
          position: 'absolute',
          bottom: 36,
          left: '50%',
          animation: 'bounce-y 2s ease-in-out infinite',
          color: 'rgba(240,240,245,0.3)',
        }}
      >
        <ChevronDown size={24} />
      </div>
    </section>
  );
}
