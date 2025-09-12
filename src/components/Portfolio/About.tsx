import { GraduationCap, Heart, Target, Users } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'

const About = () => {
  const highlights = [
    {
      icon: GraduationCap,
      title: 'Formação em Desenvolvimento',
      description:
        'Formado em desenvolvimento de sistemas, com foco em tecnologias back-end modernas e boas práticas de programação.',
    },
    {
      icon: Heart,
      title: 'Paixão por Resolver Problemas',
      description:
        'Transformo desafios complexos em soluções elegantes, eficientes e escaláveis.',
    },
    {
      icon: Target,
      title: 'Expertise em Back-end',
      description:
        'Focado em Java, Spring Boot e desenvolvimento de APIs RESTful de alta performance.',
    },
    {
      icon: Users,
      title: 'Projetos Reais',
      description:
        'Desenvolvo projetos práticos aplicando metodologias ágeis e integrando tecnologias modernas para criar soluções completas.',
    },
  ] 

  return (
    <section
      id='sobre'
      className='py-20 bg-gradient-to-b from-background to-secondary/20'
    >
      <div className='container mx-auto px-4'>
        <div className='max-w-6xl mx-auto'>
          {/* Section Header */}
          <div className='text-center mb-16'>
            <h2 className='text-4xl md:text-5xl font-bold mb-6'>
              Sobre{' '}
              <span className='bg-gradient-primary bg-clip-text text-transparent'>
                Mim
              </span>
            </h2>
            <div className='w-24 h-1 bg-gradient-primary mx-auto mb-6 rounded-full' />
            <p className='text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed'>
              Sou desenvolvedor backend especializado em Java com foco no
              ecossistema Spring Boot. Tenho experiência na construção de
              aplicações escaláveis, seguras e performáticas, utilizando boas
              práticas de desenvolvimento e arquitetura limpa
            </p>
          </div>

          <div className='grid lg:grid-cols-2 gap-12 items-center'>
            {/* Main Content */}
            <div className='space-y-6'>
              <h3 className='text-2xl font-semibold text-foreground mb-4'>
                Minha Jornada na Programação
              </h3>
              <p className='text-muted-foreground leading-relaxed'>
                Olá! Sou{' '}
                <strong className='text-foreground'>Taylor Souza</strong>,
                desenvolvedor com foco em{' '}
                <strong className='text-primary'>Java</strong> e{' '}
                <strong className='text-tech-purple'>Spring Boot</strong>,
                apaixonado por desenvolvimento back-end e construção de{' '}
                <strong className='text-primary'>APIs RESTful</strong>.
              </p>
              <p className='text-muted-foreground leading-relaxed'>
                Tenho experiência prática com{' '}
                <strong className='text-primary'>MySQL</strong>, integração de
                sistemas e desenvolvimento de soluções escaláveis, sempre
                buscando boas práticas e performance.
              </p>
              <p className='text-muted-foreground leading-relaxed'>
                Acredito que o{' '}
                <strong className='text-foreground'>
                  aprendizado contínuo
                </strong>{' '}
                é essencial. Estou constantemente explorando novas tecnologias,
                aplicando conhecimentos em{' '}
                <strong className='text-primary'>projetos pessoais</strong> e
                contribuindo para desafios reais do mercado.
              </p>
              <p className='text-muted-foreground leading-relaxed'>
                Busco oportunidades para aplicar meus conhecimentos, colaborar
                com equipes qualificadas e contribuir com projetos que gerem
                impacto enquanto continuo evoluindo como profissional.
              </p>
            </div>

            {/* Highlights Grid */}
            <div className='grid sm:grid-cols-2 gap-6'>
              {highlights.map((item, index) => (
                <Card
                  key={index}
                  className='bg-gradient-card border-border/50 shadow-card hover:shadow-elegant transition-all duration-300 group'
                >
                  <CardContent className='p-6'>
                    <div className='flex flex-col items-center text-center space-y-4'>
                      <div className='w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300'>
                        <item.icon className='h-6 w-6 text-primary-foreground' />
                      </div>
                      <h4 className='font-semibold text-foreground'>
                        {item.title}
                      </h4>
                      <p className='text-sm text-muted-foreground leading-relaxed'>
                        {item.description}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
