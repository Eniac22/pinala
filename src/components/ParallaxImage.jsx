import React, { useState, useEffect, useRef } from 'react';
import ImageWithFallback from './ImageWithFallback';

export default function ParallaxImage({ 
  src, 
  alt, 
  fallback,
  className = '',
  speed = 0.5, // Parallax speed (0-1, where 0.5 means moves at half scroll speed)
  ...props 
}) {
  const [offset, setOffset] = useState(0);
  const imageRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (imageRef.current) {
        const rect = imageRef.current.getBoundingClientRect();
        const scrolled = window.pageYOffset;
        const parallax = scrolled * speed;
        
        // Only apply parallax when image is in viewport or just scrolled past
        if (rect.bottom >= 0 && rect.top <= window.innerHeight) {
          setOffset(parallax);
        }
      }
    };

    // Throttle scroll events for performance
    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          handleScroll();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    handleScroll(); // Initial calculation

    return () => {
      window.removeEventListener('scroll', onScroll);
    };
  }, [speed]);

  return (
    <div 
      ref={imageRef}
      className="overflow-hidden"
      style={{ willChange: 'transform' }}
    >
      <ImageWithFallback
        src={src}
        alt={alt}
        fallback={fallback}
        className={className}
        style={{
          transform: `translateY(${offset}px)`,
          transition: 'transform 0.1s ease-out',
        }}
        {...props}
      />
    </div>
  );
}

