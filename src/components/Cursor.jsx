import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function Cursor() {
  const [isTouch, setIsTouch] = useState(false);
  const [isHovering, setIsHovering] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const dotX = useSpring(mouseX, { stiffness: 800, damping: 35 });
  const dotY = useSpring(mouseY, { stiffness: 800, damping: 35 });

  const ringX = useSpring(mouseX, { stiffness: 150, damping: 20 });
  const ringY = useSpring(mouseY, { stiffness: 150, damping: 20 });

  useEffect(() => {
    if (window.matchMedia('(hover: none) and (pointer: coarse)').matches) {
      setIsTouch(true);
      return;
    }

    const move = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    const enter = (e) => {
      if (e.target.closest('[data-cursor="hover"]')) {
        setIsHovering(true);
      }
    };

    const leave = (e) => {
      if (e.target.closest('[data-cursor="hover"]')) {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', move);
    document.addEventListener('mouseover', enter);
    document.addEventListener('mouseout', leave);

    return () => {
      window.removeEventListener('mousemove', move);
      document.removeEventListener('mouseover', enter);
      document.removeEventListener('mouseout', leave);
    };
  }, []);

  if (isTouch) return null;

  return (
    <>
      {/* Small dot */}
      <motion.div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: 8,
          height: 8,
          borderRadius: '50%',
          background: '#a855f7',
          pointerEvents: 'none',
          zIndex: 99999,
          translateX: dotX,
          translateY: dotY,
          x: -4,
          y: -4,
        }}
      />
      {/* Ring */}
      <motion.div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: 40,
          height: 40,
          borderRadius: '50%',
          border: '1.5px solid rgba(168, 85, 247, 0.6)',
          background: isHovering ? 'rgba(168, 85, 247, 0.2)' : 'transparent',
          pointerEvents: 'none',
          zIndex: 99998,
          translateX: ringX,
          translateY: ringY,
          x: -20,
          y: -20,
          scale: isHovering ? 2 : 1,
          transition: 'background 0.2s ease',
        }}
        animate={{ scale: isHovering ? 2 : 1 }}
        transition={{ duration: 0.2 }}
      />
    </>
  );
}
