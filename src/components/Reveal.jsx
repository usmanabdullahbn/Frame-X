import { useInView } from 'react-intersection-observer';

export default function Reveal({
  children,
  className = '',
  delay = 0,
  threshold = 0.08,
}) {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold,
    rootMargin: '0px 0px -30px 0px',
  });

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`reveal-hidden ${inView ? 'reveal-visible' : ''} ${className}`}
    >
      {children}
    </div>
  );
}
