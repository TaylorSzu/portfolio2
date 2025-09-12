import { Coffee, Database, Code, Server, GitBranch, Layers } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const Skills = () => {
  const skillCategories = [
    {
      title: "Back-end",
      icon: Server,
      description: "Foco principal em desenvolvimento de APIs e sistemas server-side",
      skills: [
        { name: "Java", description: "Linguagem principal de estudos" },
        { name: "Node.js", description: "Desenvolvimento de APIs básicas" },
      ]
    },
    {
      title: "Front-end",
      icon: Code,
      description: "Conhecimentos básicos para desenvolvimento web",
      skills: [
        { name: "HTML5 & CSS3", description: "Semantic HTML, Flexbox, layouts responsivos" },
        { name: "JavaScript", description: "ES6+, DOM, conceitos básicos" },
        { name: "React", description: "Components, hooks básicos, JSX" },
        { name: "Tailwind CSS", description: "Utility-first, design responsivo" }
      ]
    },
    {
      title: "Ferramentas",
      icon: GitBranch,
      description: "Ferramentas de desenvolvimento e controle de versão",
      skills: [
        { name: "Git & GitHub", description: "Versionamento, branching, repositórios" },
        { name: "Maven", description: "Build automation, gerenciamento de dependências" },
        { name: "IDE/Editores", description: "IntelliJ IDEA, VS Code, configurações básicas" }
      ]
    },
    {
      title: "Em constante prendizado",
      icon: Database,
      description: "Tecnologias que estou me aprofundando atualmente",
      skills: [
        { name: "Spring Boot", description: "Framework para APIs REST em Java" },
        { name: "MySQL", description: "Banco de dados relacional, queries básicas" },
        { name: "Docker", description: "Containers e conceitos básicos" }
      ]
    }
  ];

  const certifications = [
    "Certificado SENAI"
  ];

  return (
    <section id="habilidades" className="py-20 bg-gradient-to-b from-secondary/20 to-background">
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Minhas <span className="bg-gradient-primary bg-clip-text text-transparent">Habilidades</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-primary mx-auto mb-6 rounded-full" />
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Tecnologias e ferramentas que domino para criar soluções back-end robustas e escaláveis
            </p>
          </div>

          {/* Skills Categories */}
          <div className="grid lg:grid-cols-2 gap-8 mb-16">
            {skillCategories.map((category, categoryIndex) => (
              <Card key={categoryIndex} className="bg-gradient-card border-border/50 shadow-card hover:shadow-elegant transition-all duration-300">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center">
                      <category.icon className="h-5 w-5 text-primary-foreground" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-foreground">{category.title}</h3>
                      <p className="text-sm text-muted-foreground">{category.description}</p>
                    </div>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skillIndex} className="space-y-2">
                      <h4 className="font-medium text-foreground">{skill.name}</h4>
                      <p className="text-sm text-muted-foreground">{skill.description}</p>
                    </div>
                  ))}
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Certifications & Learning */}
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="bg-gradient-card border-border/50 shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center">
                    <Coffee className="h-5 w-5 text-primary-foreground" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-foreground">Certificações</h3>
                    <p className="text-sm text-muted-foreground">Validando conhecimentos técnicos</p>
                  </div>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {certifications.map((cert, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-primary rounded-full" />
                      <span className="text-muted-foreground">{cert}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-card border-border/50 shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center">
                    <Layers className="h-5 w-5 text-primary-foreground" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-foreground">Em evolução</h3>
                    <p className="text-sm text-muted-foreground">Sempre evoluindo</p>
                  </div>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="outline" className="border-primary/30 text-primary">Spring Framework</Badge>
                  <Badge variant="outline" className="border-tech-purple/30 text-tech-purple">Microservices</Badge>
                  <Badge variant="outline" className="border-warning/30 text-warning">Angular</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;