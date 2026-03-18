import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';

const researchMethods = [
  'User Interviews',
  'Contextual Inquiry',
  'Usability Testing',
  'Heuristic Evaluation',
  'Affinity Mapping',
  'Task Analysis',
  'Card Sorting',
  'Think-Aloud Protocol',
  'Diary Studies',
  'Journey Mapping',
];

const designTools = [
  'Figma',
  'FigJam',
  'Maze',
  'Miro',
  'Notion',
  'Framer',
  'VS Code',
  'Zotero',
  'Optimal Workshop',
  'Lookback',
];

function PillGroup({ items, delay = 0 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <div ref={ref} style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
      {items.map((item, i) => (
        <motion.span
          key={item}
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{
            duration: 0.5,
            ease: [0.16, 1, 0.3, 1],
            delay: delay + i * 0.05,
          }}
          className="skill-pill"
          style={{ cursor: 'default' }}
        >
          {item}
        </motion.span>
      ))}
    </div>
  );
}

export default function Skills() {
  const headingRef = useScrollReveal();

  return (
    <section id="skills" style={{ padding: '120px 24px' }}>
      <div className="container">
        <div ref={headingRef} className="reveal" style={{ marginBottom: 64, textAlign: 'center' }}>
          <p className="section-eyebrow">Capabilities</p>
          <h2 className="section-heading">My Toolkit</h2>
          <p style={{ color: 'var(--text-muted)', maxWidth: 460, margin: '0 auto', fontSize: '1rem' }}>
            Methods and tools I use to move from ambiguity to clarity.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: 40,
          }}
        >
          {/* Research Methods */}
          <div
            style={{
              padding: '40px',
              borderRadius: 20,
              background: 'var(--surface)',
              border: '1px solid var(--border)',
              backdropFilter: 'blur(16px)',
            }}
          >
            <div style={{ marginBottom: 28 }}>
              <div style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                padding: '6px 14px',
                borderRadius: 999,
                background: 'rgba(168,85,247,0.1)',
                border: '1px solid rgba(168,85,247,0.2)',
                marginBottom: 16,
              }}>
                <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#a855f7' }} />
                <span style={{ fontSize: '0.75rem', fontWeight: 600, color: '#a855f7', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                  Research Methods
                </span>
              </div>
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', fontWeight: 700 }}>
                How I understand people
              </h3>
            </div>
            <PillGroup items={researchMethods} delay={0} />
          </div>

          {/* Design & Tools */}
          <div
            style={{
              padding: '40px',
              borderRadius: 20,
              background: 'var(--surface)',
              border: '1px solid var(--border)',
              backdropFilter: 'blur(16px)',
            }}
          >
            <div style={{ marginBottom: 28 }}>
              <div style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                padding: '6px 14px',
                borderRadius: 999,
                background: 'rgba(56,189,248,0.1)',
                border: '1px solid rgba(56,189,248,0.2)',
                marginBottom: 16,
              }}>
                <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#38bdf8' }} />
                <span style={{ fontSize: '0.75rem', fontWeight: 600, color: '#38bdf8', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                  Design & Tools
                </span>
              </div>
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', fontWeight: 700 }}>
                How I craft solutions
              </h3>
            </div>
            <PillGroup items={designTools} delay={0.1} />
          </div>
        </div>
      </div>
    </section>
  );
}
