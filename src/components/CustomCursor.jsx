import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

export default function CustomCursor() {
  const prefersReduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [ringPos, setRingPos] = useState({ x: -100, y: -100 });
  const [hovering, setHovering] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (prefersReduced) return;
    const isFine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!isFine) return;
    setEnabled(true);

    let rafId = null;
    const target = { x: -100, y: -100 };
    const current = { x: -100, y: -100 };

    const handleMove = (e) => {
      target.x = e.clientX;
      target.y = e.clientY;
      setPos({ x: e.clientX, y: e.clientY });
      setVisible(true);

      const el = e.target;
      const interactive = el?.closest?.('a, button, input, textarea, [role="button"], .interactive-hover');
      setHovering(Boolean(interactive));
    };

    const handleLeave = () => setVisible(false);

    const tick = () => {
      current.x += (target.x - current.x) * 0.16;
      current.y += (target.y - current.y) * 0.16;
      setRingPos({ x: current.x, y: current.y });
      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('pointerleave', handleLeave);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('pointerleave', handleLeave);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [prefersReduced]);

  if (!enabled || prefersReduced) return null;

  return (
    <>
      <div
        className="cursor-spotlight"
        aria-hidden="true"
        style={{
          background: visible
            ? `radial-gradient(560px circle at ${ringPos.x}px ${ringPos.y}px, rgba(0, 191, 166, 0.055), transparent 65%)`
            : 'none',
        }}
      />
      <div
        className="custom-cursor-dot"
        aria-hidden="true"
        style={{
          left: `${pos.x}px`,
          top: `${pos.y}px`,
          opacity: visible ? 1 : 0,
        }}
      />
      <div
        className={`custom-cursor-ring ${hovering ? 'is-hovering' : ''}`}
        aria-hidden="true"
        style={{
          left: `${ringPos.x}px`,
          top: `${ringPos.y}px`,
          opacity: visible ? 1 : 0,
        }}
      />
    </>
  );
}
