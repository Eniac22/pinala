import React, { useState, useEffect, useRef } from 'react';

export default function ImageWithFallback({ 
  src, 
  alt, 
  fallback = 'https://images.unsplash.com/photo-1519457431-44ccd64a579b?w=800&h=1066&fit=crop',
  className = '',
  zoom = false,
  zoomIntensity = 0.1,
  ...props 
}) {
  const [imgSrc, setImgSrc] = useState(src);
  const [hasError, setHasError] = useState(false);
  const [scale, setScale] = useState(1);
  const imageRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    setImgSrc(src);
    setHasError(false);
  }, [src]);

  useEffect(() => {
    if (!zoom || !containerRef.current) return;

    const handleScroll = () => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        const windowHeight = window.innerHeight;
        const elementTop = rect.top;
        const elementBottom = rect.bottom;
        const elementHeight = rect.height;

        // Calculate how much of the element is visible
        const visibleTop = Math.max(0, -elementTop);
        const visibleBottom = Math.min(elementHeight, windowHeight - elementTop);
        const visibleHeight = Math.max(0, visibleBottom - visibleTop);
        const visibilityRatio = visibleHeight / elementHeight;

        // Apply zoom based on visibility (more visible = more zoom)
        if (visibilityRatio > 0) {
          const newScale = 1 + (zoomIntensity * visibilityRatio);
          setScale(newScale);
        } else {
          setScale(1);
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
  }, [zoom, zoomIntensity]);

  const handleError = () => {
    if (!hasError) {
      setHasError(true);
      setImgSrc(fallback);
    }
  };

  const imageStyle = zoom 
    ? { 
        transform: `scale(${scale})`,
        transition: 'transform 0.3s ease-out',
        willChange: 'transform',
        ...props.style 
      }
    : props.style;

  const imgElement = (
    <img
      ref={imageRef}
      src={imgSrc || fallback}
      alt={alt}
      className={className}
      onError={handleError}
      loading="lazy"
      style={imageStyle}
      {...props}
    />
  );

  if (zoom) {
    return (
      <div 
        ref={containerRef}
        className="overflow-hidden w-full h-full"
      >
        {imgElement}
      </div>
    );
  }

  return imgElement;
}

