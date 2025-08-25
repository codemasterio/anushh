import { Code2, Zap, Heart, Target } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import ScrollReveal from '@/components/ui/ScrollReveal';
import AnimatedText from '@/components/ui/AnimatedText';

const About = () => {
  const values = [
    {
      icon: Code2,
      title: 'Full Stack Development',
      description: 'Expertise in building end-to-end web applications using modern technologies.'
    },
    {
      icon: Zap,
      title: 'AI/ML Solutions',
      description: 'Passionate about developing intelligent systems and machine learning models.'
    },
    {
      icon: Heart,
      title: 'Problem Solving',
      description: 'Strong analytical skills with a track record of winning multiple hackathons.'
    },
    {
      icon: Target,
      title: 'Clean Code',
      description: 'Writing maintainable, scalable, and efficient code that stands the test of time.'
    }
  ];

  const skills = [
    'React.js', 'Node.js', 'Express.js', 'MongoDB', 'Python', 'Java',
    'JavaScript', 'TypeScript', 'TensorFlow', 'OpenCV', 'NLP', 'AI/ML',
    'Tailwind CSS', 'Shadcn', 'N8N', 'LLMs', 'Prompt Engineering', 'Data Science'
  ];

  return (
    <section id="about" className="py-20 bg-card/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <ScrollReveal direction="up" delay={100}>
            <div className="text-center mb-16">
              <AnimatedText delay={200} className="text-primary font-mono text-sm tracking-wider uppercase mb-4">
                /02 — About Me
              </AnimatedText>
              <AnimatedText delay={400}>
                <h2 className="text-4xl lg:text-5xl font-bold mb-6">
                  Full-Stack Developer & <span className="gradient-text hover:scale-105 transition-transform duration-300 cursor-default">AI/ML</span> Enthusiast
                </h2>
              </AnimatedText>
              <AnimatedText delay={600}>
                <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                  Full-stack developer with strong proficiency in React.js, Node.js, and Express.js, building efficient and scalable web applications. Experienced in both front-end and back-end development with additional expertise in Python, Java, JavaScript, and MongoDB. Proven track record of delivering scalable applications, building AI/ML solutions, and winning 5+ hackathons. Strong problem-solving, teamwork, and adaptability with a passion for modern technologies like LLMs and AI Agents.
                </p>
              </AnimatedText>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            {/* Story */}
            <ScrollReveal direction="left" delay={200}>
              <div className="space-y-6">
                <h3 className="text-2xl font-bold text-foreground">My Journey</h3>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p className="hover:text-foreground transition-colors duration-300">
                    Currently pursuing my B.E in Computer Science at G M Institute of Technology, I've developed a strong foundation in both theoretical concepts and practical applications of computer science. My journey in technology has been marked by a deep curiosity and passion for problem-solving.
                  </p>
                  <p className="hover:text-foreground transition-colors duration-300">
                    My professional journey includes impactful roles at Vidal Health as a Junior Web Developer and at SPARK as an AI/ML Developer, where I developed an Oral Cancer Detection model in collaboration with Subbaiah Medical College. These experiences have honed my skills in both web development and AI/ML.
                  </p>
                  <p className="hover:text-foreground transition-colors duration-300">
                    Beyond academics and work, I'm an active participant in hackathons, <span className="text-green-500 font-medium">Winner of 5+ national-level hackathons</span>, with hands-on experience in teamwork, innovation, and problem-solving under pressure. These experiences have not only sharpened my technical skills but also taught me the value of teamwork, innovation, and thinking outside the box.
                  </p>
                </div>
              </div>
            </ScrollReveal>

            {/* Skills */}
            <ScrollReveal direction="right" delay={400}>
              <div className="space-y-6">
                <h3 className="text-2xl font-bold text-foreground">Technical Skills</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {skills.map((skill, index) => (
                    <div
                      key={skill}
                      className="bg-secondary/50 rounded-lg px-3 py-2 text-center text-sm font-mono border border-border hover:border-primary/50 transition-all duration-300 hover:bg-primary/10 magnetic-hover stagger-item"
                      style={{ animationDelay: `${index * 0.1}s` }}
                    >
                      {skill}
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Values */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <ScrollReveal key={value.title} direction="up" delay={index * 150}>
                  <Card className="bg-card/50 border-border hover:border-primary/50 transition-all duration-500 card-hover group">
                    <CardContent className="p-6 text-center">
                      <div className="mb-4 flex justify-center">
                        <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary/20 transition-all duration-300 magnetic-hover">
                          <Icon className="w-6 h-6 text-primary group-hover:animate-bounce" />
                        </div>
                      </div>
                      <h4 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors duration-300">{value.title}</h4>
                      <p className="text-sm text-muted-foreground leading-relaxed group-hover:text-foreground transition-colors duration-300">{value.description}</p>
                    </CardContent>
                  </Card>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;