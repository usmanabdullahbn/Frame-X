import { Suspense } from 'react';
import { useInView } from 'react-intersection-observer';

/**
 * Scroll-based dynamic section loader using Intersection Observer.
 * Defers downloading & mounting below-the-fold section chunks until
 * the user scrolls within 260px of the section (EP-10 optimization).
 */
export default function LazySection({
  children,
  minHeight = '320px',
  rootMargin = '260px 0px',
}) {
  const { ref, inView } = useInView({
    triggerOnce: true,
    rootMargin,
  });

  return (
    <div ref={ref} style={{ minHeight: inView ? undefined : minHeight }}>
      {inView ? (
        <Suspense
          fallback={
            <div
              className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8"
              style={{ minHeight }}
            >
              <div className="skeleton-shimmer h-8 w-56 rounded-lg mb-4" />
              <div className="skeleton-shimmer h-4 w-80 rounded mb-10" />
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="skeleton-shimmer h-64 rounded-2xl" />
                <div className="skeleton-shimmer h-64 rounded-2xl" />
                <div className="skeleton-shimmer h-64 rounded-2xl hidden lg:block" />
              </div>
            </div>
          }
        >
          {children}
        </Suspense>
      ) : null}
    </div>
  );
}
