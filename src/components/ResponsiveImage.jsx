import { useState, useRef, useEffect } from 'react';

/**
 * Performance-first responsive WebP image component.
 * Bug-fixed: checks imgRef.current.complete on mount/imageKey change so
 * cached images never get stuck at opacity-0.
 */
export default function ResponsiveImage({
  imageKey,
  alt,
  sizes = '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw',
  className = '',
  priority = false,
  width = 800,
  height = 600,
}) {
  const imgRef = useRef(null);
  const [loaded, setLoaded] = useState(priority);

  const src480 = `/images/${imageKey}-480.webp`;
  const src800 = `/images/${imageKey}-800.webp`;
  const src1200 = `/images/${imageKey}-1200.webp`;

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setLoaded(true);
    }
  }, [imageKey]);

  return (
    <img
      ref={imgRef}
      src={priority ? src1200 : src800}
      srcSet={`${src480} 480w, ${src800} 800w, ${src1200} 1200w`}
      sizes={sizes}
      alt={alt}
      width={width}
      height={height}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      fetchPriority={priority ? 'high' : 'auto'}
      onLoad={() => setLoaded(true)}
      onError={() => setLoaded(true)}
      className={`transition-opacity duration-500 ${
        loaded ? 'opacity-100' : 'opacity-0'
      } ${className}`}
    />
  );
}
