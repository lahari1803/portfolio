import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Search, Target, Lightbulb, Layers, Users } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

const steps = [
  {
    number: '01',
    icon: Search,
    title: 'Discover',
    description:
      'I begin with open-ended inquiry: interviews, observations, and contextual studies. The goal is to understand the problem space before touching any design tool.',
  },
  {
    number: '02',
    icon: Target,
    title: 'Define',
    description:
      'Synthesizing research into affinity maps, personas, and opportunity statements. I identify the core tension between user needs and system constraints.',
  },
  {
    number: '03',
    icon: Lightbulb,
    title: 'Ideate',
    description:
      'Rapid sketching, crazy-8s, and design studios generate divergent ideas. I push past first solutions to find ones that are genuinely novel.',
  },
  {
    number: '04',
    icon: Layers,
    title: 'Prototype',
    description:
      "From paper sketches to high-fidelity Figma prototypes. I build only what\u2019s needed to test the riskiest assumptions.",
  },
  {
    number: '05',
    icon: Users,
    title: 'Test',
    description:
      'Moderated usability sessions, think-aloud protocols, and heuristic evaluations. Findings loop back into the next iteration.',
  },
];

function ProcessCard({ step, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const Icon = step.icon;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: index * 0.1 }}
      whileHover={{ y: -8, transition: { duration: 0.25 } }}
      data-cursor="hover"
      style={{
        padding: '32px 28px',
        borderRadius: 20,
        background: 'var(--surface)',
        border: '1px solid var(--border)',
        backdropFilter: 'blur(16px)',
        position: 'relative',
        overflow: 'hidden',
        willChange: 'transform',
        flex: '1 1 200px',
        minWidth: 0,
      }}
    >
      {/* Gradient corner */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: 2,
        background: 'linear-gradient(90deg, #a855f7, #38bdf8)',
        opacity: 0.6,
      }} />

      {/* Step number */}
      <div
        style={{
          fontFamily: 'var(--font-serif)',
          fontSize: '3rem',
          fontWeight: 700,
          background: 'linear-gradient(135deg, #a855f7 0%, rgba(168,85,247,0.2) 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          lineHeight: 1,
          marginBottom: 20,
        }}
      >
        {step.number}
      </div>

      {/* Icon */}
      <div
        style={{
          width: 44,
          height: 44,
          borderRadius: 12,
          background: 'rgba(168,85,247,0.1)',
          border: '1px solid rgba(168,85,247,0.2)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: 16,
          color: '#a855f7',
        }}
      >
        <Icon size={20} />
      </div>

      <h3
        style={{
          fontFamily: 'var(--font-serif)',
          fontSize: '1.2rem',
          fontWeight: 700,
          marginBottom: 10,
          color: 'var(--text)',
        }}
      >
        {step.title}
      </h3>

      <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.7 }}>
        {step.description}
      </p>
    </motion.div>
  );
}

export default function Process() {
  const headingRef = useScrollReveal();

  return (
    <section id="process" style={{ padding: '120px 24px' }}>
      <div className="container">
        <div ref={headingRef} className="reveal" style={{ marginBottom: 64, textAlign: 'center' }}>
          <p className="section-eyebrow">My Approach</p>
          <h2 className="section-heading">How I Work</h2>
          <p style={{ color: 'var(--text-muted)', maxWidth: 480, margin: '0 auto', fontSize: '1rem' }}>
            A rigorous, iterative process grounded in evidence and empathy.
          </p>
        </div>

        <div
          style={{
            display: 'flex',
            gap: 20,
            overflowX: 'auto',
            paddingBottom: 12,
            scrollbarWidth: 'none',
          }}
        >
          {steps.map((step, i) => (
            <ProcessCard key={step.number} step={step} index={i} />
          ))}
        </div>

        {/* Connecting dots on desktop */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: 0,
            marginTop: 24,
          }}
        >
          {steps.map((s, i) => (
            <div key={s.number} style={{ display: 'flex', alignItems: 'center' }}>
              <div style={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #a855f7, #38bdf8)',
              }} />
              {i < steps.length - 1 && (
                <div style={{
                  width: 'calc(20vw - 40px)',
                  maxWidth: 180,
                  height: 1,
                  background: 'linear-gradient(90deg, rgba(168,85,247,0.4), rgba(56,189,248,0.4))',
                }} />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
