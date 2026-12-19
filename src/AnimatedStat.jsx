import { useEffect, useRef, useState } from 'react';

function AnimatedStat({ value, className = '' }) {
  const elementRef = useRef(null);
  const [count, setCount] = useState(0);
  const parts = /^([^0-9]*)(\d+(?:\.\d+)?)(.*)$/.exec(value);
  const target = parts ? Number(parts[2]) : null;
  const precision = parts?.[2].split('.')[1]?.length ?? 0;

  useEffect(() => {
    if (target === null) return undefined;

    let frameId = 0;
    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !('IntersectionObserver' in window)
    ) {
      frameId = window.requestAnimationFrame(() => setCount(target));
      return () => window.cancelAnimationFrame(frameId);
    }

    let startedAt;
    const animate = (timestamp) => {
      if (startedAt === undefined) startedAt = timestamp;
      const progress = Math.min((timestamp - startedAt) / 1400, 1);
      const easedProgress = 1 - (1 - progress) ** 4;
      setCount(target * easedProgress);

      if (progress < 1) {
        frameId = window.requestAnimationFrame(animate);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          frameId = window.requestAnimationFrame(animate);
        }
      },
      { threshold: 0.35 }
    );

    if (elementRef.current) observer.observe(elementRef.current);

    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(frameId);
    };
  }, [target]);

  if (!parts) return <span className={className}>{value}</span>;

  return (
    <span ref={elementRef} className={className} aria-label={value}>
      {parts[1]}
      {count.toFixed(precision)}
      {parts[3]}
    </span>
  );
}

export default AnimatedStat;
