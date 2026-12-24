import { useEffect, useState } from 'react';
import { useInView } from 'react-intersection-observer';

export default function AnimatedCounter({ value }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

  // Parse leading number and suffix, e.g. "1,200+" -> 1200, "+" ; "42 dB" -> 42, " dB"
  const match = String(value).match(/^([\d,]+)(.*)$/);
  const target = match ? parseInt(match[1].replace(/,/g, ''), 10) : null;
  const suffix = match ? match[2] : '';

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!inView || target === null) return;
    let frame = 0;
    const duration = 1100;
    const start = performance.now();

    const tick = (now) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      // easeOutExpo
      const eased = t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
      setCurrent(Math.round(target * eased));
      if (t < 1) {
        frame = requestAnimationFrame(tick);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, target]);

  if (target === null) return <span>{value}</span>;

  return (
    <span ref={ref}>
      {inView ? current.toLocaleString() : '0'}
      {suffix}
    </span>
  );
}
