import { ExternalLink, Github, Zap, Smartphone, Globe, Database, Camera } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const Projects = () => {
  const projects = [
    {
      title: 'Blood Bank Management System',
      description: 'A comprehensive blood bank management system that connects donors with recipients, tracks blood inventory, and manages donor records.',
      technologies: ['ReactJS', 'NodeJS', 'MongoDB', 'ExpressJS', 'JWT Authentication'],
      category: 'Web Application',
      icon: Globe,
      featured: true,
      image: '/images/projects/BloodBank.png',
      github: 'https://github.com/codemasterio',
      live: 'https://astonishing-dragon-85d6b7.netlify.app/'
    },
    {
      title: 'Oral Cancer Detection Model',
      description: 'AI/ML model developed in collaboration with Subbaiah Medical College for early detection of oral cancer using medical imaging.',
      technologies: ['TensorFlow', 'OpenCV', 'Python', 'Deep Learning', 'Computer Vision'],
      category: 'AI/ML',
      icon: Zap,
      featured: true,
      image: '/images/projects/OralcancerPrediction.png',
      github: 'https://github.com/codemasterio',
      live: 'https://oralcancerpredfin.onrender.com/'
    },
    {
      title: 'Web Audit Tool',
      description: 'Comprehensive web application security and performance auditing tool with detailed reports and recommendations.',
      technologies: ['ReactJS', 'NodeJS', 'ExpressJS', 'Shadcn', 'OWASP', 'Lighthouse'],
      category: 'Web Development',
      icon: Database,
      featured: true,
      image: '/images/projects/Webaudit tool.png',
      github: 'https://github.com/codemasteriol',
      live: '#'
    },
    {
      title: 'Stock Prediction Website',
      description: 'Platform for stock market analysis and prediction using machine learning algorithms and data visualization.',
      technologies: ['Python', 'Flask', 'ReactJS', 'Matplotlib', 'Plotly', 'Machine Learning'],
      category: 'Data Science',
      icon: Zap,
      featured: true,
      image: '/images/projects/Stockmarket.png',
      github: 'https://github.com/codemasterio',
      live: 'https://scintillating-khapse-f612dd.netlify.app/'
    },
    {
      title: 'Teertha Photography',
      description: 'A professional photography portfolio website showcasing stunning visual content with a clean, responsive design.',
      technologies: ['ReactJS', 'Tailwind CSS', 'Framer Motion', 'Responsive Design'],
      category: 'Web Development',
      icon: Camera,
      featured: true,
      image: '/images/projects/Teerthaphotography.png',
      github: 'https://github.com/codemasterio',
      live: 'https://teerthapphotography.netlify.app/'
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
                        <div className="aspect-video bg-gradient-dark overflow-hidden">
                          <img 
                            src={project.image} 
                            alt={project.title}
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              // Fallback to icon if image fails to load
                              const target = e.target as HTMLImageElement;
                              target.style.display = 'none';
                              const icon = document.createElement('div');
                              icon.className = 'w-full h-full flex items-center justify-center';
                              const iconElement = document.createElement('div');
                              iconElement.className = 'w-16 h-16 text-primary/50';
                              iconElement.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-image"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg>`;
                              icon.appendChild(iconElement);
                              target.parentNode?.insertBefore(icon, target.nextSibling);
                            }}
                          />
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
                <a href="https://github.com/yourusername" target="_blank" rel="noopener noreferrer">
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