import { Code2, Zap, Heart, Target } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const About = () => {
  const values = [
    {
      icon: Code2,
      title: 'Clean Code',
      description: 'Writing maintainable, scalable, and efficient code that stands the test of time.'
    },
    {
      icon: Zap,
      title: 'Performance',
      description: 'Optimizing every detail to deliver lightning-fast user experiences.'
    },
    {
      icon: Heart,
      title: 'Passion',
      description: 'Genuine love for technology and creating solutions that make a difference.'
    },
    {
      icon: Target,
      title: 'Focus',
      description: 'Dedicated attention to detail and commitment to exceeding expectations.'
    }
  ];

  const skills = [
    'React', 'TypeScript', 'Node.js', 'Python', 'PostgreSQL', 'MongoDB',
    'AWS', 'Docker', 'Git', 'Tailwind CSS', 'Next.js', 'Express.js'
  ];

  return (
    <section id="about" className="py-20 bg-card/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <p className="text-primary font-mono text-sm tracking-wider uppercase mb-4">
              /02 — About Me
            </p>
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">
              Building <span className="gradient-text">Tomorrow's</span> Solutions
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              I'm a passionate software developer with a keen eye for detail and a drive 
              to create exceptional digital experiences. My journey in technology is fueled 
              by curiosity and the desire to solve complex problems through elegant code.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            {/* Story */}
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-foreground">My Journey</h3>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  My passion for technology began early, driven by curiosity about how 
                  digital systems work. This led me to pursue software development, where 
                  I discovered the perfect blend of logic, creativity, and problem-solving.
                </p>
                <p>
                  Over the years, I've honed my skills across various technologies and 
                  frameworks, always staying current with industry trends. I believe in 
                  writing code that not only works but is also maintainable, scalable, 
                  and efficient.
                </p>
                <p>
                  When I'm not coding, you'll find me exploring new technologies, 
                  contributing to open-source projects, or mentoring fellow developers. 
                  I'm always eager to take on new challenges and push the boundaries 
                  of what's possible.
                </p>
              </div>
            </div>

            {/* Skills */}
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-foreground">Technical Skills</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {skills.map((skill, index) => (
                  <div
                    key={skill}
                    className="bg-secondary/50 rounded-lg px-3 py-2 text-center text-sm font-mono border border-border hover:border-primary/50 transition-all duration-300 hover:bg-primary/10 animate-fade-in"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    {skill}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Values */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <Card 
                  key={value.title}
                  className="bg-card/50 border-border hover:border-primary/50 transition-all duration-500 card-hover animate-fade-in group"
                  style={{ animationDelay: `${index * 0.2}s` }}
                >
                  <CardContent className="p-6 text-center">
                    <div className="mb-4 flex justify-center">
                      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                        <Icon className="w-6 h-6 text-primary" />
                      </div>
                    </div>
                    <h4 className="text-lg font-semibold text-foreground mb-2">{value.title}</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">{value.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;