import { GraduationCap, Heart, Target, Users } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const About = () => {
  const highlights = [
    {
      icon: GraduationCap,
      title: "Formação em Desenvolvimento",
      description: "Estudando desenvolvimento de sistemas, com foco em tecnologias back-end modernas."
    },
    {
      icon: Heart,
      title: "Paixão por Resolver Problemas",
      description: "Transformo desafios complexos em soluções elegantes e eficientes."
    },
    {
      icon: Target,
      title: "Buscando Primeira Oportunidade",
      description: "Focado em Java, Spring Boot e desenvolvimento back-end, pronto para minha primeira experiência profissional."
    },
    {
      icon: Users,
      title: "Aprendendo em Projetos",
      description: "Desenvolvendo projetos práticos e estudando metodologias ágeis para me preparar para o mercado."
    }
  ];

  return (
    <section id="sobre" className="py-20 bg-gradient-to-b from-background to-secondary/20">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Sobre <span className="bg-gradient-primary bg-clip-text text-transparent">Mim</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-primary mx-auto mb-6 rounded-full" />
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Iniciante em desenvolvimento back-end com Java, buscando minha primeira oportunidade profissional.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Main Content */}
            <div className="space-y-6">
              <h3 className="text-2xl font-semibold text-foreground mb-4">
                Minha Jornada na Programação
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Olá! Sou <strong className="text-foreground">Taylor Souza</strong>, iniciante na área de programação e em busca da minha primeira oportunidade profissional como desenvolvedor.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Durante meus estudos, me apaixonei pelo desenvolvimento <strong className="text-java-orange">back-end</strong>, especialmente com <strong className="text-primary">Java</strong>. Estou aprendendo tecnologias como <strong className="text-tech-purple">Spring Boot</strong>, <strong className="text-primary">MySQL</strong> e desenvolvimento de <strong className="text-primary">APIs RESTful</strong>.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Acredito firmemente que o <strong className="text-foreground">aprendizado contínuo</strong> e a <strong className="text-primary">dedicação</strong> são fundamentais. Estou sempre estudando novas tecnologias, praticando através de projetos pessoais e me preparando para o mercado de trabalho.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Busco uma <strong className="text-primary">primeira oportunidade profissional</strong> onde possa aplicar meus conhecimentos, aprender com profissionais experientes e contribuir para projetos reais enquanto continuo crescendo na área.
              </p>
            </div>

            {/* Highlights Grid */}
            <div className="grid sm:grid-cols-2 gap-6">
              {highlights.map((item, index) => (
                <Card key={index} className="bg-gradient-card border-border/50 shadow-card hover:shadow-elegant transition-all duration-300 group">
                  <CardContent className="p-6">
                    <div className="flex flex-col items-center text-center space-y-4">
                      <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <item.icon className="h-6 w-6 text-primary-foreground" />
                      </div>
                      <h4 className="font-semibold text-foreground">{item.title}</h4>
                      <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
