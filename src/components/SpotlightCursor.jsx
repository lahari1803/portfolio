import { useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function SpotlightCursor() {
  const mouseX = useMotionValue(
    typeof window !== 'undefined' ? window.innerWidth / 2 : 0
  );
  const mouseY = useMotionValue(
    typeof window !== 'undefined' ? window.innerHeight / 2 : 0
  );

  const x = useSpring(mouseX, { stiffness: 35, damping: 22 });
  const y = useSpring(mouseY, { stiffness: 35, damping: 22 });

  useEffect(() => {
    const move = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener('mousemove', move);
    return () => window.removeEventListener('mousemove', move);
  }, []);

  return (
    <motion.div
      aria-hidden="true"
      style={{
        position: 'fixed',
        width: 700,
        height: 700,
        borderRadius: '50%',
        background:
          'radial-gradient(circle, rgba(168,85,247,0.07) 0%, rgba(56,189,248,0.03) 40%, transparent 70%)',
        pointerEvents: 'none',
        zIndex: 0,
        translateX: x,
        translateY: y,
        x: -350,
        y: -350,
        mixBlendMode: 'screen',
      }}
    />
  );
}
