import { ExternalLink, Github, Zap, Smartphone, Globe, Database } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const Projects = () => {
  const projects = [
    {
      title: 'E-Commerce Platform',
      description: 'Full-stack e-commerce solution with modern payment integration, inventory management, and admin dashboard.',
      technologies: ['React', 'Node.js', 'PostgreSQL', 'Stripe', 'AWS'],
      category: 'Web Application',
      icon: Globe,
      featured: true,
      image: '/api/placeholder/600/400',
      github: 'https://github.com',
      live: 'https://demo.example.com'
    },
    {
      title: 'Task Management App',
      description: 'Collaborative project management tool with real-time updates, team collaboration, and advanced analytics.',
      technologies: ['React Native', 'Firebase', 'TypeScript', 'Redux'],
      category: 'Mobile App',
      icon: Smartphone,
      featured: false,
      image: '/api/placeholder/600/400',
      github: 'https://github.com',
      live: 'https://app.example.com'
    },
    {
      title: 'Analytics Dashboard',
      description: 'Real-time data visualization dashboard with custom charts, filters, and export functionality.',
      technologies: ['Vue.js', 'D3.js', 'Python', 'FastAPI', 'MongoDB'],
      category: 'Data Visualization',
      icon: Database,
      featured: true,
      image: '/api/placeholder/600/400',
      github: 'https://github.com',
      live: 'https://analytics.example.com'
    },
    {
      title: 'AI Chat Assistant',
      description: 'Intelligent chatbot with natural language processing, context awareness, and multi-language support.',
      technologies: ['Python', 'TensorFlow', 'FastAPI', 'React', 'OpenAI'],
      category: 'AI/ML',
      icon: Zap,
      featured: false,
      image: '/api/placeholder/600/400',
      github: 'https://github.com',
      live: 'https://chat.example.com'
    }
  ];

  return (
    <section id="projects" className="py-20 bg-card/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <p className="text-primary font-mono text-sm tracking-wider uppercase mb-4">
              /04 — Portfolio
            </p>
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">
              Featured <span className="gradient-text">Projects</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              A showcase of my latest work, featuring innovative solutions and cutting-edge 
              technologies that demonstrate my skills and passion for development.
            </p>
          </div>

          {/* Projects Grid */}
          <div className="space-y-12">
            {projects.map((project, index) => {
              const Icon = project.icon;
              const isEven = index % 2 === 0;
              
              return (
                <div 
                  key={project.title}
                  className={`grid grid-cols-1 lg:grid-cols-2 gap-8 items-center animate-fade-in ${
                    !isEven ? 'lg:grid-flow-col-dense' : ''
                  }`}
                  style={{ animationDelay: `${index * 0.2}s` }}
                >
                  {/* Project Image */}
                  <div className={`${!isEven ? 'lg:col-start-2' : ''}`}>
                    <Card className="bg-card/50 border-border hover:border-primary/50 transition-all duration-500 card-hover overflow-hidden">
                      <div className="relative group">
                        <div className="aspect-video bg-gradient-dark flex items-center justify-center">
                          <Icon className="w-16 h-16 text-primary/50" />
                        </div>
                        <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <div className="flex gap-2">
                            <Button size="sm" variant="secondary" asChild>
                              <a href={project.github} target="_blank" rel="noopener noreferrer">
                                <Github className="w-4 h-4 mr-2" />
                                Code
                              </a>
                            </Button>
                            <Button size="sm" className="bg-gradient-primary" asChild>
                              <a href={project.live} target="_blank" rel="noopener noreferrer">
                                <ExternalLink className="w-4 h-4 mr-2" />
                                Live Demo
                              </a>
                            </Button>
                          </div>
                        </div>
                        {project.featured && (
                          <div className="absolute top-4 right-4">
                            <span className="bg-primary/20 text-primary text-xs font-mono px-2 py-1 rounded border border-primary/30">
                              Featured
                            </span>
                          </div>
                        )}
                      </div>
                    </Card>
                  </div>

                  {/* Project Details */}
                  <div className={`space-y-6 ${!isEven ? 'lg:col-start-1 lg:row-start-1' : ''}`}>
                    <div className="space-y-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                          <Icon className="w-4 h-4 text-primary" />
                        </div>
                        <span className="text-sm font-mono text-muted-foreground tracking-wider uppercase">
                          {project.category}
                        </span>
                      </div>
                      
                      <h3 className="text-2xl lg:text-3xl font-bold text-foreground">
                        {project.title}
                      </h3>
                      
                      <p className="text-muted-foreground leading-relaxed">
                        {project.description}
                      </p>
                    </div>

                    {/* Technologies */}
                    <div className="space-y-3">
                      <h4 className="text-sm font-mono text-primary tracking-wider uppercase">
                        Technologies Used
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="bg-secondary/50 text-foreground text-sm font-mono px-3 py-1 rounded-full border border-border hover:border-primary/50 transition-colors duration-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Project Links */}
                    <div className="flex gap-4 pt-4">
                      <Button variant="outline" size="sm" asChild>
                        <a href={project.github} target="_blank" rel="noopener noreferrer">
                          <Github className="w-4 h-4 mr-2" />
                          View Code
                        </a>
                      </Button>
                      <Button size="sm" className="bg-gradient-primary" asChild>
                        <a href={project.live} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="w-4 h-4 mr-2" />
                          Live Demo
                        </a>
                      </Button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* More Projects CTA */}
          <div className="text-center mt-16">
            <div className="bg-gradient-dark p-8 rounded-2xl border border-primary/20">
              <h3 className="text-2xl font-bold text-foreground mb-4">
                Want to See More?
              </h3>
              <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                These are just a few highlights from my portfolio. I have many more 
                projects showcasing different technologies and problem-solving approaches.
              </p>
              <Button 
                variant="outline" 
                className="border-primary text-primary hover:bg-primary hover:text-primary-foreground font-mono"
                asChild
              >
                <a href="https://github.com" target="_blank" rel="noopener noreferrer">
                  <Github className="w-4 h-4 mr-2" />
                  View All Projects on GitHub
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;