import {
  ExternalLink,
  Github,
  Coffee,
  Database,
  Server,
  Users,
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

const Projects = () => {
  const projects = [
    {
      title: 'SGVE - Sistema de Gerenciamento de Vendas em Equipe',
      description:
        'Executavel feito em Java Swing para gerenciar vendas, pedidos e usuários..',
      image: '🏢',
      technologies: ['Java', 'Java Swing', 'MySQL', 'JDBC'],
      features: [
        'Gerenciamento completo de vendas',
        'Executavel desktop',
        'Integração com banco de dados',
      ],
      github: 'https://github.com/TaylorSzu/SGVE',
      demo: '#',
      status: 'Concluído',
    },
    {
      title: 'CashFlow - Controle Financeiro',
      description:
        'Sistema simples de controle de finanças pessoais feito em Java com Firebase. Permite lançamentos de entrada e saída.',
      image: '💰',
      technologies: ['Java', 'Spring Boot', 'Firebase'],
      features: [
        'Controle de receitas e despesas',
        'Relatórios financeiros simples',
        'Categorização de gastos',
        'Interface para gestão financeira',
      ],
      github: 'https://github.com/TaylorSzu/CashFlow',
      demo: '#',
      status: 'Concluído',
    },
    {
      title: 'Gerenciador de Tarefas',
      description:
        'Projeto de backend para gerenciamento de tarefas com Spring Boot, com rotas de criação, listagem e edição.',
      image: '📋',
      technologies: ['Java', 'Spring Boot', 'MySQL', 'JPA'],
      features: [
        'CRUD completo de tarefas',
        'Sistema de prioridades',
        'Controle de status',
        'API REST para frontend',
      ],
      github: 'https://github.com/TaylorSzu/Gerenciador-de-Tarefas',
      demo: '#',
      status: 'Concluído',
    },
    {
      title: 'Zelo - Plataforma para Cuidadores de Idosos',
      description:
        'Aplicação React e Node.js para conectar famílias com cuidadores profissionais de idosos. Dividida em frontend e backend conectados via API.',
      image: '👴',
      technologies: ['React', 'Node.js', 'JavaScript', 'API REST'],
      features: [
        'Frontend moderno em React',
        'Backend robusto em Node.js',
        'Conexão entre famílias e cuidadores',
        'Sistema de contratação de serviços',
      ],
      github: 'https://github.com/TaylorSzu/zelo-front-web',
      demo: '#',
      status: 'Concluído',
    },
    {
      title: 'Shortener_URL - Encurtador de URLs',
      description:
        'Aplicação web para encurtamento de URLs, feita com Java 24, Spring Boot, Angular e PostgreSQL, hospedada no Render.',
      image: '🔗',
      technologies: ['Java', 'Spring Boot', 'Angular', 'PostgreSQL'],
      features: [
        'Criação de URLs curtas personalizadas',
        'Redirecionamento rápido e seguro',
        'Dashboard de gerenciamento de links',
        'Hospedado no Render',
      ],
      github: 'https://github.com/TaylorSzu/Shortener_URL',
      demo: 'https://shortener-url-iu04.onrender.com',
      status: 'Concluído',
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Concluído':
        return 'bg-success/20 text-success border-success/30'
      case 'Em desenvolvimento':
        return 'bg-warning/20 text-warning border-warning/30'
      case 'Projeto de Estudo':
        return 'bg-tech-purple/20 text-tech-purple border-tech-purple/30'
      default:
        return 'bg-muted/20 text-muted-foreground border-muted/30'
    }
  }

  const getTechColor = (tech: string) => {
    switch (tech) {
      case 'Java':
        return 'bg-java-orange/20 text-java-orange border-java-orange/30'
      case 'Spring Boot':
      case 'Spring Cloud':
      case 'Java Swing':
      case 'Spring Data JPA':
      case 'Spring Security':
      case 'Spring WebSocket':
        return 'bg-primary/20 text-primary border-primary/30'
      case 'MySQL':
      case 'PostgreSQL':
      case 'MongoDB':
      case 'Firebase':
      case 'H2':
      case 'Redis':
        return 'bg-tech-purple/20 text-tech-purple border-tech-purple/30'
      default:
        return 'bg-muted/20 text-muted-foreground border-muted/30'
    }
  }

  return (
    <section
      id='projetos'
      className='py-20 bg-gradient-to-b from-background to-secondary/20'
    >
      <div className='container mx-auto px-4'>
        <div className='max-w-7xl mx-auto'>
          {/* Section Header */}
          <div className='text-center mb-16'>
            <h2 className='text-4xl md:text-5xl font-bold mb-6'>
              Meus{' '}
              <span className='bg-gradient-primary bg-clip-text text-transparent'>
                Projetos
              </span>
            </h2>
            <div className='w-24 h-1 bg-gradient-primary mx-auto mb-6 rounded-full' />
            <p className='text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed'>
              Projetos de estudo e práticas desenvolvidos durante meu
              aprendizado no curso do SENAI
            </p>
          </div>

          {/* Projects Grid */}
          <div className='grid lg:grid-cols-2 xl:grid-cols-3 gap-8'>
            {projects.map((project, index) => (
              <Card
                key={index}
                className='bg-gradient-card border-border/50 shadow-card hover:shadow-elegant transition-all duration-300 group'
              >
                <CardHeader>
                  <div className='flex items-start justify-between'>
                    <div className='flex items-center gap-3'>
                      <div className='text-4xl'>{project.image}</div>
                      <div>
                        <CardTitle className='text-lg text-foreground group-hover:text-primary transition-colors'>
                          {project.title}
                        </CardTitle>
                        <Badge
                          className={`mt-1 ${getStatusColor(project.status)}`}
                        >
                          {project.status}
                        </Badge>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className='space-y-4'>
                  <p className='text-muted-foreground text-sm leading-relaxed'>
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div className='flex flex-wrap gap-2'>
                    {project.technologies.map((tech, techIndex) => (
                      <Badge
                        key={techIndex}
                        variant='outline'
                        className={getTechColor(tech)}
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>

                  {/* Features */}
                  <div className='space-y-2'>
                    <h4 className='text-sm font-medium text-foreground'>
                      Principais funcionalidades:
                    </h4>
                    <ul className='space-y-1'>
                      {project.features.map((feature, featureIndex) => (
                        <li
                          key={featureIndex}
                          className='text-xs text-muted-foreground flex items-center gap-2'
                        >
                          <div className='w-1 h-1 bg-primary rounded-full' />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Action Buttons */}
                  <div className='flex gap-2 pt-4'>
                    <Button
                      variant='outline'
                      size='sm'
                      asChild
                      className='w-full'
                    >
                      <a
                        href={project.github}
                        target='_blank'
                        rel='noopener noreferrer'
                      >
                        <Github className='h-4 w-4 mr-2' />
                        Ver Código
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Additional Info */}
          <div className='mt-16 text-center'>
            <Card className='bg-gradient-card border-border/50 shadow-card max-w-3xl mx-auto'>
              <CardContent className='p-8'>
                <div className='flex items-center justify-center gap-4 mb-4'>
                  <Server className='h-8 w-8 text-primary' />
                  <h3 className='text-2xl font-semibold text-foreground'>
                    Mais Projetos no GitHub
                  </h3>
                </div>
                <p className='text-muted-foreground mb-6 leading-relaxed'>
                  Confira meu GitHub para acompanhar meu progresso de
                  aprendizado, projetos de estudo e exercícios.
                </p>
                <Button asChild className='bg-primary hover:bg-primary/90'>
                  <a
                    href='https://github.com/TaylorSzu/TaylorSzu'
                    target='_blank'
                    rel='noopener noreferrer'
                  >
                    <Github className='h-5 w-5 mr-2' />
                    Ver Todos os Projetos
                  </a>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Projects
