import { Trophy, Award, Star, Users, Calendar, Code } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const Achievements = () => {
  const achievements = [
    {
      icon: Trophy,
      title: 'Hackathon Winner',
      description: 'First place in Regional Web Development Competition 2024',
      date: '2024',
      highlight: true
    },
    {
      icon: Award,
      title: 'Certified Developer',
      description: 'AWS Certified Solutions Architect - Associate',
      date: '2023',
      highlight: false
    },
    {
      icon: Star,
      title: 'Open Source Contributor',
      description: 'Active contributor to React ecosystem with 500+ GitHub stars',
      date: 'Ongoing',
      highlight: false
    },
    {
      icon: Users,
      title: 'Team Leadership',
      description: 'Led a team of 5 developers in delivering enterprise solution',
      date: '2023',
      highlight: true
    },
    {
      icon: Code,
      title: 'Full Stack Mastery',
      description: 'Completed comprehensive full-stack development certification',
      date: '2022',
      highlight: false
    },
    {
      icon: Calendar,
      title: 'Conference Speaker',
      description: 'Spoke at DevCon 2023 about Modern React Patterns',
      date: '2023',
      highlight: false
    }
  ];

  const stats = [
    { number: '50+', label: 'Projects Completed' },
    { number: '3+', label: 'Years Experience' },
    { number: '15+', label: 'Technologies Mastered' },
    { number: '100%', label: 'Client Satisfaction' }
  ];

  return (
    <section id="achievements" className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <p className="text-primary font-mono text-sm tracking-wider uppercase mb-4">
              /03 — Achievements
            </p>
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">
              Milestones & <span className="gradient-text">Recognition</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              A journey of continuous learning, growth, and achievement in the world 
              of software development and technology innovation.
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {stats.map((stat, index) => (
              <div 
                key={stat.label}
                className="text-center animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="text-4xl lg:text-5xl font-bold gradient-text mb-2">
                  {stat.number}
                </div>
                <div className="text-muted-foreground font-mono text-sm tracking-wider uppercase">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          {/* Achievements Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {achievements.map((achievement, index) => {
              const Icon = achievement.icon;
              return (
                <Card 
                  key={achievement.title}
                  className={`bg-card/50 border-border transition-all duration-500 card-hover animate-fade-in group ${
                    achievement.highlight 
                      ? 'border-primary/50 bg-primary/5' 
                      : 'hover:border-primary/30'
                  }`}
                  style={{ animationDelay: `${index * 0.15}s` }}
                >
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className={`w-12 h-12 rounded-lg flex items-center justify-center transition-colors duration-300 ${
                        achievement.highlight 
                          ? 'bg-primary/20 text-primary' 
                          : 'bg-secondary/50 text-primary group-hover:bg-primary/10'
                      }`}>
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="text-xs font-mono text-muted-foreground bg-secondary/30 px-2 py-1 rounded">
                        {achievement.date}
                      </span>
                    </div>
                    
                    <h3 className="text-lg font-semibold text-foreground mb-2">
                      {achievement.title}
                    </h3>
                    
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {achievement.description}
                    </p>

                    {achievement.highlight && (
                      <div className="mt-4 pt-4 border-t border-primary/20">
                        <div className="flex items-center text-primary text-xs font-mono">
                          <Star className="w-3 h-3 mr-1 fill-current" />
                          Highlighted Achievement
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Call to Action */}
          <div className="text-center mt-16">
            <div className="bg-gradient-dark p-8 rounded-2xl border border-primary/20">
              <h3 className="text-2xl font-bold text-foreground mb-4">
                Ready to Add More Milestones?
              </h3>
              <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                I'm always looking for new challenges and opportunities to grow. 
                Let's collaborate and create something amazing together.
              </p>
              <button
                onClick={() => {
                  const element = document.getElementById('contact');
                  if (element) element.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center px-6 py-3 bg-gradient-primary text-primary-foreground font-mono rounded-lg hover:scale-105 transition-all duration-300 glow-effect"
              >
                Get In Touch
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Achievements;