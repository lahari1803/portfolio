import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Search, Target, Lightbulb, Layers, Users, BarChart2, BookOpen } from 'lucide-react';
import { caseStudyData } from './caseStudyData.js';

function Section({ title, children, icon: Icon }) {
  return (
    <div style={{ marginBottom: 48 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
        {Icon && (
          <div style={{
            width: 36,
            height: 36,
            borderRadius: 10,
            background: 'rgba(168,85,247,0.1)',
            border: '1px solid rgba(168,85,247,0.2)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#a855f7',
            flexShrink: 0,
          }}>
            <Icon size={18} />
          </div>
        )}
        <h3 style={{
          fontFamily: 'var(--font-serif)',
          fontSize: '1.35rem',
          fontWeight: 700,
          color: 'var(--text)',
        }}>
          {title}
        </h3>
      </div>
      {children}
    </div>
  );
}

export default function CaseStudyModal({ project, onClose }) {
  const data = project ? caseStudyData[project.id] : null;

  useEffect(() => {
    if (!project) return;
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && data && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
            style={{
              position: 'fixed',
              inset: 0,
              background: 'rgba(0,0,0,0.88)',
              backdropFilter: 'blur(12px)',
              zIndex: 10000,
            }}
          />

          {/* Modal wrapper — flex centers the panel */}
          <div
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 10001,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '24px',
              pointerEvents: 'none',
            }}
          >
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 20 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            style={{
              width: '90vw',
              maxWidth: 900,
              maxHeight: '88vh',
              overflowY: 'auto',
              background: 'rgba(10, 10, 18, 0.97)',
              backdropFilter: 'blur(24px)',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: 24,
              padding: '48px',
              scrollbarWidth: 'thin',
              scrollbarColor: '#a855f7 transparent',
              pointerEvents: 'all',
            }}
          >
            {/* Close button */}
            <button
              data-cursor="hover"
              onClick={onClose}
              style={{
                position: 'sticky',
                top: 0,
                float: 'right',
                width: 40,
                height: 40,
                borderRadius: 10,
                background: 'rgba(255,255,255,0.06)',
                border: '1px solid rgba(255,255,255,0.1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--text)',
                cursor: 'none',
                transition: 'background 0.2s',
                zIndex: 1,
                marginLeft: 'auto',
                marginBottom: 24,
              }}
              onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.12)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.06)'; }}
            >
              <X size={18} />
            </button>

            {/* Header */}
            <div style={{ marginBottom: 48 }}>
              <div style={{
                display: 'flex',
                gap: 8,
                flexWrap: 'wrap',
                marginBottom: 16,
              }}>
                {project.tags.map((tag) => (
                  <span key={tag} style={{
                    padding: '4px 12px',
                    borderRadius: 999,
                    fontSize: '0.75rem',
                    fontWeight: 600,
                    background: `${project.color}15`,
                    border: `1px solid ${project.color}30`,
                    color: project.color,
                  }}>{tag}</span>
                ))}
              </div>
              <h2 style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(2rem, 4vw, 3rem)',
                fontWeight: 700,
                marginBottom: 12,
              }}>
                {data.title}
              </h2>
              <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', lineHeight: 1.7 }}>
                {data.subtitle}
              </p>
            </div>

            {/* 1. Problem & Context */}
            <Section title="Problem & Context" icon={BookOpen}>
              <p style={{ color: 'var(--text-muted)', lineHeight: 1.8, fontSize: '0.95rem' }}>
                {data.context}
              </p>
            </Section>

            {/* 2. Your Role */}
            <Section title="My Role" icon={Users}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                {data.role.map((r) => (
                  <span key={r} style={{
                    padding: '8px 18px',
                    borderRadius: 999,
                    background: 'rgba(168,85,247,0.08)',
                    border: '1px solid rgba(168,85,247,0.2)',
                    color: '#a855f7',
                    fontSize: '0.875rem',
                    fontWeight: 500,
                  }}>{r}</span>
                ))}
              </div>
            </Section>

            {/* 3. Research Methods */}
            <Section title="Research Methods" icon={Search}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 16 }}>
                {data.methods.map((m) => (
                  <div key={m.name} style={{
                    padding: '20px',
                    borderRadius: 14,
                    background: 'var(--surface)',
                    border: '1px solid var(--border)',
                  }}>
                    <div style={{ fontWeight: 600, marginBottom: 8, color: 'var(--text)', fontSize: '0.9rem' }}>
                      {m.name}
                    </div>
                    <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem', lineHeight: 1.65 }}>
                      {m.why}
                    </div>
                  </div>
                ))}
              </div>
            </Section>

            {/* 4. Key Insights */}
            <Section title="Key Insights" icon={Lightbulb}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {data.insights.map((ins, i) => (
                  <div key={i} style={{
                    padding: '24px',
                    borderRadius: 16,
                    background: 'var(--surface)',
                    border: '1px solid var(--border)',
                    borderLeft: `3px solid ${project.color}`,
                  }}>
                    <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                      <span style={{
                        fontFamily: 'var(--font-serif)',
                        fontSize: '1.1rem',
                        fontWeight: 700,
                        color: project.color,
                        flexShrink: 0,
                        marginTop: 2,
                      }}>
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <div>
                        <p style={{ fontWeight: 600, marginBottom: 10, fontSize: '0.95rem', lineHeight: 1.5 }}>
                          {ins.statement}
                        </p>
                        <p style={{
                          fontStyle: 'italic',
                          color: 'var(--text-muted)',
                          fontSize: '0.875rem',
                          marginBottom: 10,
                          borderLeft: '2px solid rgba(255,255,255,0.1)',
                          paddingLeft: 12,
                          lineHeight: 1.65,
                        }}>
                          {ins.quote}
                        </p>
                        <p style={{ color: project.color, fontSize: '0.85rem', fontWeight: 500 }}>
                          Implication: {ins.implication}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Section>

            {/* 5. Design Decisions */}
            <Section title="Design Decisions" icon={Layers}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16, marginBottom: 20 }}>
                <div style={{
                  padding: '24px',
                  borderRadius: 14,
                  background: 'rgba(239,68,68,0.06)',
                  border: '1px solid rgba(239,68,68,0.2)',
                }}>
                  <div style={{ fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(239,68,68,0.7)', marginBottom: 12 }}>
                    Before
                  </div>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.7 }}>
                    {data.decisions.before}
                  </p>
                </div>
                <div style={{
                  padding: '24px',
                  borderRadius: 14,
                  background: `${project.color}08`,
                  border: `1px solid ${project.color}25`,
                }}>
                  <div style={{ fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: project.color, marginBottom: 12, opacity: 0.8 }}>
                    After
                  </div>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.7 }}>
                    {data.decisions.after}
                  </p>
                </div>
              </div>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', fontStyle: 'italic', lineHeight: 1.65 }}>
                Rationale: {data.decisions.rationale}
              </p>
            </Section>

            {/* 6. Outcomes */}
            <Section title="Outcomes & Evaluation" icon={BarChart2}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 16, marginBottom: 24 }}>
                {data.outcomes.map((o) => (
                  <div key={o.label} style={{
                    padding: '24px 20px',
                    borderRadius: 14,
                    background: 'var(--surface)',
                    border: '1px solid var(--border)',
                    textAlign: 'center',
                  }}>
                    <div style={{
                      fontFamily: 'var(--font-serif)',
                      fontSize: 'clamp(1.8rem, 3vw, 2.2rem)',
                      fontWeight: 700,
                      background: `linear-gradient(135deg, ${project.color}, #38bdf8)`,
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text',
                      marginBottom: 6,
                    }}>
                      {o.metric}
                    </div>
                    <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem', lineHeight: 1.5 }}>
                      {o.label}
                    </div>
                  </div>
                ))}
              </div>
              <div style={{
                padding: '20px',
                borderRadius: 12,
                background: 'rgba(255,255,255,0.02)',
                border: '1px solid var(--border)',
              }}>
                <div style={{ fontSize: '0.72rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: 8 }}>
                  What didn't work
                </div>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.7 }}>
                  {data.notWorked}
                </p>
              </div>
            </Section>

            {/* 7. Reflection */}
            <Section title="Reflection & Next Steps" icon={Target}>
              <p style={{
                color: 'var(--text-muted)',
                lineHeight: 1.8,
                fontSize: '0.95rem',
                marginBottom: 28,
                borderLeft: `3px solid ${project.color}`,
                paddingLeft: 20,
              }}>
                {data.reflection}
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 12 }}>
                {data.nextSteps.map((step, i) => (
                  <div key={i} style={{
                    padding: '16px 20px',
                    borderRadius: 12,
                    background: 'var(--surface)',
                    border: '1px solid var(--border)',
                    display: 'flex',
                    gap: 12,
                    alignItems: 'flex-start',
                  }}>
                    <span style={{
                      width: 24,
                      height: 24,
                      borderRadius: '50%',
                      background: `${project.color}20`,
                      border: `1px solid ${project.color}40`,
                      color: project.color,
                      fontSize: '0.72rem',
                      fontWeight: 700,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}>
                      {i + 1}
                    </span>
                    <span style={{ color: 'var(--text-muted)', fontSize: '0.875rem', lineHeight: 1.6 }}>
                      {step}
                    </span>
                  </div>
                ))}
              </div>
            </Section>
          </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
