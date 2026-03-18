import { motion, useInView, useMotionValue, useSpring } from 'framer-motion';
import { useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

const projects = [
  {
    id: 1,
    title: 'MedRemind',
    tagline: 'Medication adherence for elderly users',
    problem:
      'Redesigning medication adherence for elderly users struggling with complex pill schedules.',
    tags: ['Healthcare', 'Mobile Design', 'User Research'],
    methods: ['User Interviews', 'Usability Testing', 'Journey Mapping'],
    color: '#a855f7',
    colorBg: 'rgba(168, 85, 247, 0.08)',
    colorBorder: 'rgba(168, 85, 247, 0.3)',
    svgBg: 'medremind',
  },
  {
    id: 2,
    title: 'CampusFlow',
    tagline: 'Intelligent campus wayfinding',
    problem:
      'Improving first-year student wayfinding and orientation through intelligent navigation design.',
    tags: ['Wayfinding', 'Information Architecture', 'User Testing'],
    methods: ['Contextual Inquiry', 'Card Sorting', 'Heuristic Evaluation'],
    color: '#38bdf8',
    colorBg: 'rgba(56, 189, 248, 0.08)',
    colorBorder: 'rgba(56, 189, 248, 0.3)',
    svgBg: 'campusflow',
  },
  {
    id: 3,
    title: 'ShopSense',
    tagline: 'Frictionless e-commerce checkout',
    problem:
      'Streamlining e-commerce checkout to reduce cart abandonment and decision fatigue.',
    tags: ['E-commerce', 'Interaction Design', 'A/B Testing'],
    methods: ['Task Analysis', 'A/B Testing', 'Think-Aloud Protocol'],
    color: '#f472b6',
    colorBg: 'rgba(244, 114, 182, 0.08)',
    colorBorder: 'rgba(244, 114, 182, 0.3)',
    svgBg: 'shopsense',
  },
];

function ProjectSVG({ type, color }) {
  if (type === 'medremind') {
    return (
      <svg viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%' }}>
        <rect width="400" height="300" fill={`${color}10`} rx="16" />
        <rect x="160" y="80" width="80" height="140" rx="24" fill={`${color}20`} stroke={color} strokeWidth="1.5" />
        <rect x="175" y="130" width="50" height="10" rx="5" fill={color} opacity="0.6" />
        <rect x="190" y="115" width="20" height="40" rx="4" fill={color} opacity="0.3" />
        <circle cx="200" cy="105" r="12" fill={`${color}30`} stroke={color} strokeWidth="1.5" />
        <circle cx="140" cy="100" r="28" fill={`${color}15`} stroke={color} strokeWidth="1" strokeDasharray="4 3" />
        <circle cx="260" cy="200" r="20" fill={`${color}15`} stroke={color} strokeWidth="1" strokeDasharray="4 3" />
        <rect x="80" y="155" width="55" height="8" rx="4" fill={color} opacity="0.25" />
        <rect x="80" y="170" width="40" height="6" rx="3" fill={color} opacity="0.15" />
        <rect x="265" y="120" width="55" height="8" rx="4" fill={color} opacity="0.25" />
        <rect x="265" y="135" width="42" height="6" rx="3" fill={color} opacity="0.15" />
        <path d="M168 100 L140 100" stroke={color} strokeWidth="1" strokeDasharray="3 3" opacity="0.4" />
        <path d="M232 200 L260 200" stroke={color} strokeWidth="1" strokeDasharray="3 3" opacity="0.4" />
      </svg>
    );
  }
  if (type === 'campusflow') {
    return (
      <svg viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%' }}>
        <rect width="400" height="300" fill={`${color}10`} rx="16" />
        <path d="M60 240 Q120 140 200 180 Q280 220 340 100" stroke={color} strokeWidth="3" strokeLinecap="round" opacity="0.5" />
        <path d="M60 240 Q120 140 200 180 Q280 220 340 100" stroke={color} strokeWidth="8" strokeLinecap="round" opacity="0.15" />
        <circle cx="60" cy="240" r="10" fill={color} opacity="0.8" />
        <circle cx="200" cy="180" r="8" fill={`${color}50`} stroke={color} strokeWidth="2" />
        <circle cx="340" cy="100" r="12" fill={color} opacity="0.7" />
        <rect x="180" y="58" width="40" height="28" rx="6" fill={`${color}20`} stroke={color} strokeWidth="1.5" />
        <path d="M200 58 L200 50" stroke={color} strokeWidth="2" />
        <rect x="90" y="80" width="60" height="45" rx="8" fill={`${color}10`} stroke={color} strokeWidth="1" />
        <rect x="100" y="90" width="40" height="6" rx="3" fill={color} opacity="0.3" />
        <rect x="100" y="102" width="28" height="4" rx="2" fill={color} opacity="0.2" />
        <rect x="250" y="180" width="60" height="45" rx="8" fill={`${color}10`} stroke={color} strokeWidth="1" />
        <rect x="260" y="190" width="40" height="6" rx="3" fill={color} opacity="0.3" />
        <rect x="260" y="202" width="28" height="4" rx="2" fill={color} opacity="0.2" />
        <circle cx="200" cy="180" r="30" fill="none" stroke={color} strokeWidth="1" strokeDasharray="5 4" opacity="0.3" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%' }}>
      <rect width="400" height="300" fill={`${color}10`} rx="16" />
      <rect x="100" y="80" width="200" height="140" rx="16" fill={`${color}15`} stroke={color} strokeWidth="1.5" />
      <rect x="120" y="105" width="160" height="12" rx="6" fill={color} opacity="0.2" />
      <rect x="120" y="125" width="120" height="8" rx="4" fill={color} opacity="0.15" />
      <rect x="120" y="160" width="70" height="24" rx="8" fill={color} opacity="0.7" />
      <rect x="120" y="160" width="70" height="24" rx="8" fill={color} opacity="0.2" />
      <path d="M135 172 L155 172 M170 168 L178 172 L170 176" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="300" cy="80" r="32" fill={`${color}15`} stroke={color} strokeWidth="1.5" />
      <path d="M290 80 L298 80 L298 72" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="298" cy="80" r="1.5" fill={color} />
      <rect x="60" y="170" width="40" height="50" rx="8" fill={`${color}15`} stroke={color} strokeWidth="1" />
      <path d="M68 195 L92 195 M68 205 L82 205" stroke={color} strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
      <circle cx="60" cy="120" r="18" fill={`${color}10`} stroke={color} strokeWidth="1" strokeDasharray="3 3" />
      <circle cx="340" cy="200" r="18" fill={`${color}10`} stroke={color} strokeWidth="1" strokeDasharray="3 3" />
    </svg>
  );
}

function CaseStudyCard({ project, index, onOpen }) {
  const ref = useRef(null);
  const cardRef = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const isReversed = index % 2 === 1;

  const rotateXVal = useMotionValue(0);
  const rotateYVal = useMotionValue(0);
  const glowX = useMotionValue(50);
  const glowY = useMotionValue(50);

  const rotateX = useSpring(rotateXVal, { stiffness: 160, damping: 22 });
  const rotateY = useSpring(rotateYVal, { stiffness: 160, damping: 22 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width;
    const yPct = (e.clientY - rect.top) / rect.height;
    rotateXVal.set((yPct - 0.5) * -10);
    rotateYVal.set((xPct - 0.5) * 10);
    glowX.set(xPct * 100);
    glowY.set(yPct * 100);
  };

  const handleMouseLeave = () => {
    rotateXVal.set(0);
    rotateYVal.set(0);
    glowX.set(50);
    glowY.set(50);
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
      style={{ perspective: 1200 }}
    >
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        display: 'flex',
        flexDirection: isReversed ? 'row-reverse' : 'row',
        flexWrap: 'wrap',
        gap: 48,
        alignItems: 'center',
        padding: '52px',
        borderRadius: 24,
        background: 'var(--surface)',
        border: `1px solid var(--border)`,
        backdropFilter: 'blur(16px)',
        cursor: 'default',
        position: 'relative',
        overflow: 'hidden',
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
      }}
      whileHover={{
        borderColor: project.colorBorder,
        boxShadow: `0 20px 60px ${project.color}20, 0 0 0 1px ${project.colorBorder}`,
      }}
      transition={{ borderColor: { duration: 0.3 }, boxShadow: { duration: 0.3 } }}
    >
      {/* Moving shine overlay */}
      <motion.div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          borderRadius: 24,
          background: `radial-gradient(circle at ${glowX.get()}% ${glowY.get()}%, rgba(255,255,255,0.06) 0%, transparent 60%)`,
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />
      {/* Text */}
      <div style={{ flex: '1 1 280px', minWidth: 0, position: 'relative', zIndex: 1 }}>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 20 }}>
          {project.tags.map((tag) => (
            <span
              key={tag}
              style={{
                padding: '4px 12px',
                borderRadius: 999,
                fontSize: '0.75rem',
                fontWeight: 600,
                background: `${project.color}15`,
                border: `1px solid ${project.color}30`,
                color: project.color,
              }}
            >
              {tag}
            </span>
          ))}
        </div>

        <h3
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(1.6rem, 3vw, 2.2rem)',
            fontWeight: 700,
            marginBottom: 12,
            color: 'var(--text)',
          }}
        >
          {project.title}
        </h3>
        <p
          style={{
            color: 'var(--text-muted)',
            fontSize: '0.95rem',
            lineHeight: 1.75,
            marginBottom: 24,
          }}
        >
          {project.problem}
        </p>

        <div style={{ marginBottom: 32 }}>
          <p
            style={{
              fontSize: '0.72rem',
              fontWeight: 600,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: 'var(--text-muted)',
              marginBottom: 10,
            }}
          >
            Methods Used
          </p>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {project.methods.map((m) => (
              <span
                key={m}
                style={{
                  padding: '4px 10px',
                  borderRadius: 6,
                  fontSize: '0.78rem',
                  fontWeight: 500,
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid var(--border)',
                  color: 'var(--text-muted)',
                }}
              >
                {m}
              </span>
            ))}
          </div>
        </div>

        <button
          data-cursor="hover"
          onClick={() => onOpen(project)}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            padding: '12px 24px',
            borderRadius: 999,
            background: `${project.color}15`,
            border: `1.5px solid ${project.color}40`,
            color: project.color,
            fontSize: '0.9rem',
            fontWeight: 600,
            cursor: 'none',
            transition: 'all 0.25s ease',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = project.color;
            e.currentTarget.style.color = 'white';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = `${project.color}15`;
            e.currentTarget.style.color = project.color;
          }}
        >
          View Case Study <ArrowRight size={16} />
        </button>
      </div>

      {/* Image */}
      <div
        style={{
          flex: '1 1 280px',
          minWidth: 0,
          position: 'relative',
          zIndex: 1,
          borderRadius: 16,
          overflow: 'hidden',
          aspectRatio: '4/3',
          background: project.colorBg,
          border: `1px solid ${project.colorBorder}`,
        }}
      >
        <ProjectSVG type={project.svgBg} color={project.color} />
      </div>
    </motion.div>
    </motion.div>
  );
}

export default function CaseStudies({ onOpenModal }) {
  const headingRef = useScrollReveal();

  return (
    <section id="work" style={{ padding: '120px 24px' }}>
      <div className="container">
        <div ref={headingRef} className="reveal" style={{ marginBottom: 72 }}>
          <p className="section-eyebrow">Portfolio</p>
          <h2 className="section-heading">Selected Work</h2>
          <p style={{ color: 'var(--text-muted)', maxWidth: 500, fontSize: '1rem' }}>
            Three in-depth case studies spanning healthcare, wayfinding, and e-commerce — each grounded in rigorous research.
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
          {projects.map((project, i) => (
            <CaseStudyCard key={project.id} project={project} index={i} onOpen={onOpenModal} />
          ))}
        </div>
      </div>
    </section>
  );
}
