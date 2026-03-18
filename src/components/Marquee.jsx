export default function Marquee() {
  const items = [
    'User Research', 'Interaction Design', 'Usability Testing',
    'Information Architecture', 'Prototyping', 'Design Systems',
    'Wireframing', 'Journey Mapping',
  ];

  const text = [...items, ...items, ...items].join('  ·  ');

  return (
    <div
      style={{
        overflow: 'hidden',
        background: 'rgba(168, 85, 247, 0.06)',
        borderTop: '1px solid rgba(168, 85, 247, 0.2)',
        borderBottom: '1px solid rgba(168, 85, 247, 0.2)',
        padding: '14px 0',
        position: 'relative',
        zIndex: 1,
      }}
    >
      <div
        style={{
          display: 'flex',
          whiteSpace: 'nowrap',
          animation: 'marquee 30s linear infinite',
          willChange: 'transform',
        }}
        onMouseEnter={(e) => { e.currentTarget.style.animationPlayState = 'paused'; }}
        onMouseLeave={(e) => { e.currentTarget.style.animationPlayState = 'running'; }}
      >
        {[0, 1].map((i) => (
          <span
            key={i}
            style={{
              fontSize: '0.82rem',
              fontWeight: 600,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: 'rgba(168, 85, 247, 0.75)',
              paddingRight: '3rem',
              flexShrink: 0,
            }}
          >
            {text}&nbsp;&nbsp;·&nbsp;&nbsp;
          </span>
        ))}
      </div>
    </div>
  );
}
