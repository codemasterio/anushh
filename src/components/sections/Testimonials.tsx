import { Quote, Star, Linkedin } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Product Manager',
      company: 'TechCorp Solutions',
      avatar: '/api/placeholder/80/80',
      rating: 5,
      text: 'Working with this developer was an absolute pleasure. The attention to detail and technical expertise exceeded our expectations. The project was delivered on time and the code quality was exceptional.',
      linkedin: 'https://linkedin.com'
    },
    {
      name: 'Michael Chen',
      role: 'CTO',
      company: 'StartupXYZ',
      avatar: '/api/placeholder/80/80',
      rating: 5,
      text: 'Fantastic developer with deep understanding of modern web technologies. The solution provided was scalable, efficient, and perfectly aligned with our business needs. Highly recommended!',
      linkedin: 'https://linkedin.com'
    },
    {
      name: 'Emily Rodriguez',
      role: 'UI/UX Designer',
      company: 'Creative Agency',
      avatar: '/api/placeholder/80/80',
      rating: 5,
      text: 'The collaboration was seamless from design to implementation. Every pixel-perfect detail was translated beautifully into code, and the performance optimizations were impressive.',
      linkedin: 'https://linkedin.com'
    },
    {
      name: 'David Wilson',
      role: 'Lead Developer',
      company: 'Enterprise Inc',
      avatar: '/api/placeholder/80/80',
      rating: 5,
      text: 'Outstanding problem-solving skills and clean coding practices. The developer brought innovative solutions to complex challenges and maintained excellent communication throughout the project.',
      linkedin: 'https://linkedin.com'
    },
    {
      name: 'Lisa Parker',
      role: 'Founder',
      company: 'Digital Innovations',
      avatar: '/api/placeholder/80/80',
      rating: 5,
      text: 'Professional, reliable, and technically brilliant. The MVP was delivered ahead of schedule with features we didn\'t even know we needed. This partnership was instrumental to our success.',
      linkedin: 'https://linkedin.com'
    },
    {
      name: 'James Thompson',
      role: 'Senior Developer',
      company: 'Global Tech',
      avatar: '/api/placeholder/80/80',
      rating: 5,
      text: 'Excellent mentor and collaborator. The code reviews were insightful, and the knowledge sharing helped our entire team level up. A true asset to any development project.',
      linkedin: 'https://linkedin.com'
    }
  ];

  return (
    <section id="testimonials" className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <p className="text-primary font-mono text-sm tracking-wider uppercase mb-4">
              /05 — Testimonials
            </p>
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">
              What <span className="gradient-text">Clients</span> Say
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Don't just take my word for it. Here's what colleagues, clients, and 
              collaborators have to say about working with me.
            </p>
          </div>

          {/* Testimonials Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <Card 
                key={testimonial.name}
                className="bg-card/50 border-border hover:border-primary/50 transition-all duration-500 card-hover animate-fade-in group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-6">
                  {/* Quote Icon */}
                  <div className="mb-4">
                    <Quote className="w-8 h-8 text-primary/30 transform rotate-180" />
                  </div>

                  {/* Rating */}
                  <div className="flex items-center mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star 
                        key={i} 
                        className="w-4 h-4 text-primary fill-current" 
                      />
                    ))}
                  </div>

                  {/* Testimonial Text */}
                  <p className="text-muted-foreground leading-relaxed mb-6 text-sm">
                    "{testimonial.text}"
                  </p>

                  {/* Author Info */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-primary rounded-full flex items-center justify-center text-primary-foreground font-mono font-bold text-sm">
                        {testimonial.name.charAt(0)}
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground text-sm">
                          {testimonial.name}
                        </h4>
                        <p className="text-xs text-muted-foreground">
                          {testimonial.role}
                        </p>
                        <p className="text-xs text-primary font-mono">
                          {testimonial.company}
                        </p>
                      </div>
                    </div>
                    
                    <a
                      href={testimonial.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-primary transition-colors duration-300 opacity-0 group-hover:opacity-100"
                    >
                      <Linkedin className="w-4 h-4" />
                    </a>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Stats */}
          <div className="mt-16 bg-gradient-dark p-8 rounded-2xl border border-primary/20">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div>
                <div className="text-3xl lg:text-4xl font-bold gradient-text mb-2">
                  25+
                </div>
                <div className="text-muted-foreground font-mono text-sm tracking-wider uppercase">
                  Happy Clients
                </div>
              </div>
              <div>
                <div className="text-3xl lg:text-4xl font-bold gradient-text mb-2">
                  98%
                </div>
                <div className="text-muted-foreground font-mono text-sm tracking-wider uppercase">
                  Project Success Rate
                </div>
              </div>
              <div>
                <div className="text-3xl lg:text-4xl font-bold gradient-text mb-2">
                  5.0★
                </div>
                <div className="text-muted-foreground font-mono text-sm tracking-wider uppercase">
                  Average Rating
                </div>
              </div>
            </div>
          </div>

          {/* Call to Action */}
          <div className="text-center mt-12">
            <h3 className="text-2xl font-bold text-foreground mb-4">
              Ready to Start Your Project?
            </h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Join the growing list of satisfied clients who have transformed 
              their ideas into successful digital solutions.
            </p>
            <button
              onClick={() => {
                const element = document.getElementById('contact');
                if (element) element.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-flex items-center px-6 py-3 bg-gradient-primary text-primary-foreground font-mono rounded-lg hover:scale-105 transition-all duration-300 glow-effect"
            >
              Let's Work Together
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;