import { useIntersectionObserver } from '@/hooks/useIntersectionObserver';

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right' | 'scale' | 'fade';
  threshold?: number;
}

const ScrollReveal = ({ 
  children, 
  className = '',
  delay = 0,
  direction = 'up',
  threshold = 0.1
}: ScrollRevealProps) => {
  const { ref, isIntersecting } = useIntersectionObserver({ threshold });

  const getInitialTransform = () => {
    switch (direction) {
      case 'up':
        return 'translate-y-16 opacity-0';
      case 'down':
        return '-translate-y-16 opacity-0';
      case 'left':
        return 'translate-x-16 opacity-0';
      case 'right':
        return '-translate-x-16 opacity-0';
      case 'scale':
        return 'scale-95 opacity-0';
      case 'fade':
        return 'opacity-0';
      default:
        return 'translate-y-16 opacity-0';
    }
  };

  const getAnimatedTransform = () => {
    switch (direction) {
      case 'scale':
        return 'scale-100 opacity-100';
      case 'fade':
        return 'opacity-100';
      default:
        return 'translate-x-0 translate-y-0 opacity-100';
    }
  };

  return (
    <div
      ref={ref as any}
      className={`transition-all duration-700 ease-out ${
        isIntersecting ? getAnimatedTransform() : getInitialTransform()
      } ${className}`}
      style={{
        transitionDelay: isIntersecting ? `${delay}ms` : '0ms'
      }}
    >
      {children}
    </div>
  );
};

export default ScrollReveal;