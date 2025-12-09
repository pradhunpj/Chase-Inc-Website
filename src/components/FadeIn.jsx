import React, { useState, useEffect, useRef } from 'react';

// Hook to detect when element enters screen
const useOnScreen = (options) => {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      // MODIFIED: We now update state every time visibility changes
      // instead of disconnecting after the first time.
      setIsVisible(entry.isIntersecting);
    }, options);

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref, options]);

  return [ref, isVisible];
};

const FadeIn = ({ children, delay = 0, className = "" }) => {
  const [ref, isVisible] = useOnScreen({ threshold: 0.1 });

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      // THE MAGIC SAUCE:
      // 1. duration-1000: Slower animation (1 second)
      // 2. ease-[cubic-bezier...]: The "Spring" physics math
      // 3. scale-90 -> scale-100: The "Pop" effect
      className={`transition-all duration-1000 ease-[cubic-bezier(0.175,0.885,0.32,1.275)] transform ${
        isVisible 
          ? 'opacity-100 translate-y-0 scale-100' 
          : 'opacity-0 translate-y-24 scale-90'
      } ${className}`}
    >
      {children}
    </div>
  );
};

export default FadeIn;