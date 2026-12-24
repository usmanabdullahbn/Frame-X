import { useEffect, useRef } from 'react';

/**
 * Zero-re-render GPU scroll progress bar using direct DOM transform.
 */
export default function ScrollProgress() {
  const barRef = useRef(null);

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      const el = barRef.current;
      if (!el) return;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
      el.style.transform = `scaleX(${progress})`;
    };

    const onScroll = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 right-0 z-[90] h-[3px] bg-transparent"
    >
      <div
        ref={barRef}
        style={{ transform: 'scaleX(0)' }}
        className="h-full w-full origin-left bg-gradient-to-r from-[#5B9BD5] via-[#8BC0EE] to-[#25D366] shadow-[0_0_10px_rgba(91,155,213,0.7)]"
      />
    </div>
  );
}
