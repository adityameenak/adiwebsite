import { useEffect, useRef, useState } from 'react';

/**
 * A short silent screen recording. It plays while on screen, never autoplays
 * with reduced motion, and can always be paused.
 */
export default function Clip({ src, poster, alt, width, height }) {
  const ref = useRef(null);
  const [playing, setPlaying] = useState(false);
  // What the visitor last chose; null until they press the button.
  const choice = useRef(null);

  useEffect(() => {
    const video = ref.current;
    if (!video || !('IntersectionObserver' in window)) return undefined;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const observer = new IntersectionObserver(([entry]) => {
      const wanted = choice.current ?? !still;
      if (entry.isIntersecting && wanted) video.play().catch(() => {});
      else video.pause();
    }, { threshold: 0.35 });
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  const toggle = () => {
    const video = ref.current;
    choice.current = video.paused;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  };

  return (
    <span className="clip">
      <video
        ref={ref}
        src={src}
        poster={poster}
        width={width}
        height={height}
        muted
        loop
        playsInline
        preload="none"
        aria-label={alt}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <button type="button" className="clip__toggle" onClick={toggle}>
        {playing ? 'Pause' : 'Play'}
      </button>
    </span>
  );
}
