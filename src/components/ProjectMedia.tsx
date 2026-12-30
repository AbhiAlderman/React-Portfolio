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
    if (!video) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let isVisible = false;
    const updatePlayback = () => {
      if (isVisible && !reducedMotion.matches) video.play().catch(() => {});
      else video.pause();
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        updatePlayback();
      },
      { threshold: 0.25 }
    );
    observer.observe(video);
    reducedMotion.addEventListener('change', updatePlayback);
    return () => {
      reducedMotion.removeEventListener('change', updatePlayback);
      observer.disconnect();
    };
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
