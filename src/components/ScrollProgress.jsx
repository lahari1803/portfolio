import { useState, useEffect } from 'react';

export default function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const update = () => {
      const scrolled = window.scrollY;
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(total > 0 ? (scrolled / total) * 100 : 0);
    };
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        height: 2,
        width: `${progress}%`,
        background: 'linear-gradient(90deg, #a855f7, #38bdf8, #f472b6)',
        zIndex: 99999,
        boxShadow: '0 0 10px rgba(168,85,247,0.9), 0 0 20px rgba(56,189,248,0.4)',
        transition: 'width 0.05s linear',
        pointerEvents: 'none',
      }}
    />
  );
}
