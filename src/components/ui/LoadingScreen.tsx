import { useState, useEffect } from 'react';
import { Code2, Terminal, Zap } from 'lucide-react';

interface LoadingScreenProps {
  onComplete: () => void;
}

const LoadingScreen = ({ onComplete }: LoadingScreenProps) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [showCursor, setShowCursor] = useState(true);

  const loadingSteps = [
    { text: 'Initializing portfolio...', delay: 0 },
    { text: 'Loading components...', delay: 800 },
    { text: 'Compiling experiences...', delay: 1600 },
    { text: 'Optimizing performance...', delay: 2200 },
    { text: 'Ready to showcase!', delay: 2800 }
  ];

  const typewriterEffect = (text: string, callback?: () => void) => {
    let index = 0;
    setDisplayText('');
    
    const timer = setInterval(() => {
      if (index < text.length) {
        setDisplayText(prev => prev + text.charAt(index));
        index++;
      } else {
        clearInterval(timer);
        if (callback) {
          setTimeout(callback, 200);
        }
      }
    }, 50);

    return timer;
  };

  useEffect(() => {
    const executeStep = (stepIndex: number) => {
      if (stepIndex < loadingSteps.length) {
        const step = loadingSteps[stepIndex];
        
        setTimeout(() => {
          typewriterEffect(step.text, () => {
            if (stepIndex < loadingSteps.length - 1) {
              setCurrentStep(stepIndex + 1);
              executeStep(stepIndex + 1);
            } else {
              setTimeout(() => {
                onComplete();
              }, 500);
            }
          });
        }, step.delay);
      }
    };

    executeStep(0);

    // Cursor blinking effect
    const cursorInterval = setInterval(() => {
      setShowCursor(prev => !prev);
    }, 500);

    return () => {
      clearInterval(cursorInterval);
    };
  }, [onComplete]);

  const progress = ((currentStep + 1) / loadingSteps.length) * 100;

  return (
    <div className="fixed inset-0 bg-background z-50 flex items-center justify-center">
      {/* Animated background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-accent/5 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
        
        {/* Floating code elements */}
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="absolute text-primary/10 font-mono text-sm animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${3 + Math.random() * 2}s`
            }}
          >
            {['{ }', '< />', '( )', '[ ]', '=>', '&&', '||', '++'][Math.floor(Math.random() * 8)]}
          </div>
        ))}
      </div>

      <div className="relative z-10 text-center space-y-8 max-w-md mx-auto px-4">
        {/* Logo with pulse animation */}
        <div className="relative">
          <div className="w-20 h-20 mx-auto bg-gradient-primary rounded-2xl flex items-center justify-center animate-glow-pulse">
            <Code2 className="w-10 h-10 text-primary-foreground" />
          </div>
          <div className="absolute -inset-4 bg-gradient-primary rounded-3xl blur-xl opacity-20 animate-glow-pulse" />
        </div>

        {/* Terminal-style output */}
        <div className="bg-card/50 rounded-lg border border-border p-6 backdrop-blur-sm">
          <div className="flex items-center space-x-2 mb-4">
            <Terminal className="w-4 h-4 text-primary" />
            <span className="text-primary font-mono text-sm">developer@portfolio:~$</span>
          </div>
          
          <div className="font-mono text-sm text-left space-y-2">
            {loadingSteps.slice(0, currentStep).map((step, index) => (
              <div key={index} className="text-muted-foreground opacity-60">
                <span className="text-success mr-2">✓</span>
                {step.text}
              </div>
            ))}
            
            <div className="text-foreground flex items-center">
              <Zap className="w-3 h-3 text-primary mr-2 animate-pulse" />
              {displayText}
              {showCursor && <span className="ml-1 bg-primary w-2 h-4 inline-block animate-pulse" />}
            </div>
          </div>
        </div>

        {/* Progress bar */}
        <div className="space-y-2">
          <div className="flex justify-between text-xs font-mono text-muted-foreground">
            <span>Loading Progress</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <div className="w-full bg-secondary/30 rounded-full h-2 overflow-hidden">
            <div 
              className="h-full bg-gradient-primary transition-all duration-500 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Loading dots */}
        <div className="flex justify-center space-x-1">
          {[...Array(3)].map((_, i) => (
            <div
              key={i}
              className="w-2 h-2 bg-primary rounded-full animate-bounce"
              style={{ animationDelay: `${i * 0.2}s` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default LoadingScreen;