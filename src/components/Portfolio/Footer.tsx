import { Heart, Code, Coffee } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-secondary to-secondary/50 border-t border-border/50">
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            {/* Brand */}
            <div className="space-y-4">
              <h3 className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">
                Taylor Souza
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Desenvolvedor Back-end especializado em Java e Spring Boot. 
                Criando soluções escaláveis e eficientes.
              </p>
            </div>

            {/* Quick Links */}
            <div className="space-y-4">
              <h4 className="text-lg font-semibold text-foreground">Links Rápidos</h4>
              <div className="space-y-2">
                <a 
                  href="#sobre" 
                  className="block text-muted-foreground hover:text-primary transition-colors"
                >
                  Sobre Mim
                </a>
                <a 
                  href="#habilidades" 
                  className="block text-muted-foreground hover:text-primary transition-colors"
                >
                  Habilidades
                </a>
                <a 
                  href="#projetos" 
                  className="block text-muted-foreground hover:text-primary transition-colors"
                >
                  Projetos
                </a>
                <a 
                  href="#contato" 
                  className="block text-muted-foreground hover:text-primary transition-colors"
                >
                  Contato
                </a>
              </div>
            </div>

            {/* Technologies */}
            <div className="space-y-4">
              <h4 className="text-lg font-semibold text-foreground">Tecnologias Favoritas</h4>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-java-orange/20 text-java-orange rounded-full text-sm border border-java-orange/30">
                  Java
                </span>
                <span className="px-3 py-1 bg-primary/20 text-primary rounded-full text-sm border border-primary/30">
                  Spring Boot
                </span>
                <span className="px-3 py-1 bg-tech-purple/20 text-tech-purple rounded-full text-sm border border-tech-purple/30">
                  MySQL
                </span>
                <span className="px-3 py-1 bg-success/20 text-success rounded-full text-sm border border-success/30">
                  Docker
                </span>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-border/50 pt-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <p className="text-muted-foreground text-sm flex items-center gap-2">
                Feito com <Heart className="h-4 w-4 text-destructive" /> e muito <Coffee className="h-4 w-4 text-java-orange" /> 
                usando <Code className="h-4 w-4 text-primary" /> React + TypeScript
              </p>
              <p className="text-muted-foreground text-sm">
                © 2024 Taylor Souza. Todos os direitos reservados.
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;