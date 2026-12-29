import { useEffect, useRef } from 'react';

interface ProjectMediaProps {
  image: string;
  clip?: string;
}

const mediaClass = 'absolute inset-0 h-full w-full object-cover';

// Decorative: the project title always sits next to it.
export const ProjectMedia = ({ image, clip }: ProjectMediaProps) => {
  const videoRef = useRef<HTMLVideoElement>(null);

  // Play only while on screen, and never for visitors who ask for reduced motion.
  useEffect(() => {
    const video = videoRef.current;
    if (!video || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.25 }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [clip]);

  if (!clip) return <img src={image} alt="" loading="lazy" className={mediaClass} />;

  return (
    <video
      ref={videoRef}
      src={clip}
      poster={image}
      muted
      loop
      playsInline
      preload="none"
      aria-hidden="true"
      tabIndex={-1}
      className={mediaClass}
    />
  );
};
