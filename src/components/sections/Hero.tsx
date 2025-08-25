import { ArrowDown, Github, Linkedin, Mail, Download, Sparkles, Phone, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useEffect, useState } from 'react';
import ScrollReveal from '@/components/ui/ScrollReveal';
import AnimatedText from '@/components/ui/AnimatedText';

const Hero = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Enhanced background gradient effects */}
      <div className="absolute inset-0 bg-gradient-dark" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-accent/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '3s' }} />
      
      {/* Floating particles */}
      {[...Array(20)].map((_, i) => (
        <div
          key={i}
          className="absolute w-1 h-1 bg-primary/20 rounded-full animate-float"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 5}s`,
            animationDuration: `${3 + Math.random() * 4}s`
          }}
        />
      ))}

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Enhanced Text Content */}
          <ScrollReveal direction="left" delay={200}>
            <div className="space-y-8">
              <div className="space-y-4">
                <AnimatedText delay={400} className="text-primary font-mono text-sm tracking-wider uppercase">
                  Full Stack Developer & AI/ML Enthusiast
                </AnimatedText>
                
                <div className="relative">
                  <AnimatedText delay={600}>
                    <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold leading-tight">
                      <span className="block text-foreground hover:text-shimmer transition-all duration-300">Anush Naik</span>
                      <span className="block gradient-text hover:scale-105 transition-transform duration-300 cursor-default">Full Stack Developer</span>
                      <span className="block text-foreground hover:text-shimmer transition-all duration-300">AI/ML Enthusiast</span>
                    </h1>
                  </AnimatedText>
                  
                  {/* Decorative element */}
                  <div className="absolute -right-4 top-1/2 transform -translate-y-1/2">
                    <Sparkles className="w-8 h-8 text-primary/30 animate-pulse" />
                  </div>
                </div>
                
                <AnimatedText delay={800}>
                  <p className="text-lg md:text-xl text-muted-foreground max-w-lg">
                    Full-stack developer with expertise in React.js, Node.js, and AI/ML. Building efficient web applications and AI solutions.
                  </p>
                  <div className="mt-4 space-y-2">
                    <div className="flex items-center gap-2">
                      <Mail className="w-4 h-4 text-primary" />
                      <a href="mailto:anushnaik951@gmail.com" className="hover:text-primary transition-colors">anushnaik951@gmail.com</a>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-primary" />
                      <a href="tel:+917483418371" className="hover:text-primary transition-colors">+91 7483418371</a>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-primary" />
                      <span>Karnataka, India</span>
                    </div>
                  </div>
                </AnimatedText>
              </div>

              {/* Enhanced CTA Buttons */}
              <AnimatedText delay={1000}>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button 
                    size="lg" 
                    className="bg-gradient-primary hover:scale-105 transition-all duration-300 glow-effect font-mono btn-magnetic group"
                    onClick={() => scrollToSection('projects')}
                  >
                    <span className="group-hover:text-shimmer">View My Work</span>
                    <ArrowDown className="ml-2 h-4 w-4 group-hover:animate-bounce" />
                  </Button>
                  <Button 
                    variant="outline" 
                    size="lg" 
                    className="border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300 font-mono magnetic-hover pulse-border"
                    asChild
                  >
                    <a href="#contact">
                      Contact Me
                      <Mail className="ml-2 h-4 w-4" />
                    </a>
                  </Button>
                </div>
              </AnimatedText>

              {/* Enhanced Social Links */}
              <AnimatedText delay={1200}>
                <div className="flex space-x-6 pt-4">
                  {[
                    { icon: Github, href: 'https://github.com', label: 'GitHub' },
                    { icon: Linkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
                    { icon: Mail, href: 'mailto:contact@example.com', label: 'Email' }
                  ].map((social, index) => {
                    const Icon = social.icon;
                    return (
                      <a 
                        key={social.label}
                        href={social.href}
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-muted-foreground hover:text-primary transition-all duration-300 icon-bounce"
                        style={{ animationDelay: `${index * 0.1}s` }}
                        aria-label={social.label}
                      >
                        <Icon size={24} />
                      </a>
                    );
                  })}
                </div>
              </AnimatedText>
            </div>
          </ScrollReveal>

          {/* Enhanced Profile Image */}
          <ScrollReveal direction="right" delay={400}>
            <div className="flex justify-center lg:justify-end">
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-primary rounded-2xl blur-xl opacity-30 animate-glow-pulse" />
                <div className="relative w-80 h-80 lg:w-96 lg:h-96 rounded-2xl overflow-hidden border-2 border-primary/30 magnetic-hover group">
                  <img
                    src="/lovable-uploads/0ac6faa0-f6ea-47e4-a352-9f299118f4e8.png"
                    alt="Developer Portrait"
                    className="w-full h-full object-cover filter grayscale hover:grayscale-0 transition-all duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
                  
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
                
                {/* Enhanced floating elements */}
                <div className="absolute -top-4 -right-4 w-8 h-8 bg-primary rounded-full animate-glow-pulse icon-bounce" />
                <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-accent rounded-full animate-glow-pulse icon-bounce" style={{ animationDelay: '1s' }} />
                <div className="absolute top-1/2 -left-8 w-4 h-4 bg-primary/50 rounded-full animate-float" style={{ animationDelay: '2s' }} />
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Enhanced scroll indicator */}
        <ScrollReveal direction="up" delay={1400} className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
          <button
            onClick={() => scrollToSection('about')}
            className="flex flex-col items-center space-y-2 text-muted-foreground hover:text-primary transition-all duration-300 group"
          >
            <span className="text-xs font-mono tracking-wider uppercase group-hover:text-shimmer">Scroll Down</span>
            <div className="relative">
              <ArrowDown className="w-5 h-5 animate-bounce group-hover:animate-pulse" />
              <div className="absolute inset-0 bg-primary/20 rounded-full blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          </button>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default Hero;