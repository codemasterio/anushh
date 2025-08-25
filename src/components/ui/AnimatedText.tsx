import { useEffect, useState } from 'react';
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver';

interface AnimatedTextProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  animation?: 'fadeUp' | 'slideIn' | 'typewriter' | 'wave';
}

const AnimatedText = ({ 
  children, 
  className = '', 
  delay = 0,
  animation = 'fadeUp'
}: AnimatedTextProps) => {
  const { ref, isIntersecting } = useIntersectionObserver({ threshold: 0.3 });
  const [shouldAnimate, setShouldAnimate] = useState(false);

  useEffect(() => {
    if (isIntersecting) {
      const timer = setTimeout(() => {
        setShouldAnimate(true);
      }, delay);
      return () => clearTimeout(timer);
    }
  }, [isIntersecting, delay]);

  const getAnimationClass = () => {
    if (!shouldAnimate) {
      switch (animation) {
        case 'fadeUp':
          return 'opacity-0 translate-y-8';
        case 'slideIn':
          return 'opacity-0 -translate-x-8';
        case 'wave':
          return 'opacity-0 scale-95';
        default:
          return 'opacity-0';
      }
    }

    switch (animation) {
      case 'fadeUp':
        return 'opacity-100 translate-y-0 transition-all duration-700 ease-out';
      case 'slideIn':
        return 'opacity-100 translate-x-0 transition-all duration-700 ease-out';
      case 'wave':
        return 'opacity-100 scale-100 transition-all duration-500 ease-out';
      default:
        return 'opacity-100 transition-opacity duration-700';
    }
  };

  return (
    <div ref={ref as any} className={`${getAnimationClass()} ${className}`}>
      {children}
    </div>
  );
};

export default AnimatedText;