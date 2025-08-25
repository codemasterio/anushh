import { Quote, Star, Linkedin } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Hackathon Judge',
      role: 'Technical Evaluator',
      company: 'HackToFuture 2024',
      avatar: '/api/placeholder/80/80',
      rating: 5,
      text: 'Anush demonstrated exceptional problem-solving skills during Hack2Hire. His Agri Product Transportation solution addressed real-world challenges with innovative technical implementation. His ability to work under pressure and deliver a functional prototype was impressive.',
      linkedin: '#'
    },
    {
      name: 'Mr.Teerthraj',
      role: 'Photographer',
      company: 'Teerthraj Photography',
      avatar: '/api/placeholder/80/80',
      rating: 5,
      text: '.Anush is a talented Designer and Developer, He really made my website look Wowww and literally boosted my website traffic.',
      linkedin: '#'
    },
    {
      name: 'Dr. surendra',
      role: 'Senior Developer',
      company: 'HackAzure',
      avatar: '/api/placeholder/80/80',
      rating: 5,
      text: 'Anush was a standout participant in our hackathon. His Lost and Found Website solution combined technical excellence with practical utility. His understanding of full-stack development and ability to quickly learn and implement new technologies was remarkable.',
      linkedin: '#'
    },
    {
      name: 'Abul khasim',
      role: 'Fellow Student',
      company: 'GMIT',
      avatar: '/api/placeholder/80/80',
      rating: 5,
      text: 'Working with Anush on the Blood Web Audit Tool System was a great experience. His technical skills were instrumental in delivering a robust solution. He consistently went above and beyond to ensure the project\'s success.',
      linkedin: '#'
    },
    {
      name: 'Ramya',
      role: 'Event Coordinator',
      company: 'Utkarsha',
      avatar: '/api/placeholder/80/80',
      rating: 5,
      text: 'Anush\'s performance in our hackathon was outstanding. His ability to develop a Human Disease Prediction model in just 2 hours demonstrated not only his technical skills but also his ability to work efficiently under tight deadlines.',
      linkedin: '#'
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
                  5+
                </div>
                <div className="text-muted-foreground font-mono text-sm tracking-wider uppercase">
                  Hackathons Won
                </div>
              </div>
              <div>
                <div className="text-3xl lg:text-4xl font-bold gradient-text mb-2">
                  10+
                </div>
                <div className="text-muted-foreground font-mono text-sm tracking-wider uppercase">
                  Projects Built
                </div>
              </div>
              <div>
                <div className="text-3xl lg:text-4xl font-bold gradient-text mb-2">
                  15+
                </div>
                <div className="text-muted-foreground font-mono text-sm tracking-wider uppercase">
                  Technologies Used
                </div>
              </div>
            </div>
          </div>

          {/* Call to Action */}
          <div className="text-center mt-12">
            <h3 className="text-2xl font-bold text-foreground mb-4">
              Let's Build Something Amazing Together
            </h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Whether it's a full-stack application, AI/ML solution, or a hackathon project,
              I'm excited to collaborate and bring innovative ideas to life.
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
    </section>
  );
};

export default Testimonials;