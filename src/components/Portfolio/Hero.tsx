import { ArrowDown, Code, Coffee } from 'lucide-react';
import { Button } from '@/components/ui/button';
import heroBackground from '@/assets/hero-background.jpg';

const Hero = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBackground})` }}
      />
      <div className="absolute inset-0 bg-gradient-hero/90" />
      
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-2 h-2 bg-primary rounded-full animate-pulse" />
        <div className="absolute top-40 right-20 w-1 h-1 bg-tech-purple rounded-full animate-pulse delay-1000" />
        <div className="absolute bottom-40 left-20 w-1.5 h-1.5 bg-java-orange rounded-full animate-pulse delay-500" />
        <div className="absolute bottom-20 right-10 w-2 h-2 bg-primary rounded-full animate-pulse delay-2000" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <div className="max-w-4xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-black/30 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20 mb-6">
            <Coffee className="h-4 w-4 text-java-orange" />
            <span className="text-sm text-white/80">Desenvolvedor Back-end</span>
          </div>

          {/* Main heading */}
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="block text-white drop-shadow-lg">Taylor Souza</span>
            <span className="block text-white drop-shadow-lg">
              Java Developer
            </span>
          </h1>

          {/* Description */}
          <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto leading-relaxed drop-shadow-md">
            Iniciante na área de desenvolvimento back-end com Java, em busca da primeira oportunidade para aplicar conhecimentos em Spring Boot e criação de APIs.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button 
              size="lg" 
              className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-glow"
              onClick={() => scrollToSection('projetos')}
            >
              <Code className="mr-2 h-5 w-5" />
              Ver Projetos
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              onClick={() => scrollToSection('contato')}
              className="border-primary/30 hover:bg-primary/10"
            >
              Fale Comigo
            </Button>
          </div>

          {/* Scroll indicator */}
          <div className="flex flex-col items-center animate-bounce">
            <span className="text-sm text-white/70 mb-2">Explore mais</span>
            <ArrowDown className="h-5 w-5 text-danger" />
          </div>
        </div>
      </div>

      {/* Floating code elements */}
      <div className="absolute top-1/4 left-8 text-xs text-muted-foreground/30 font-mono hidden lg:block">
        <div className="animate-pulse">
          {`public class Main {`}<br/>
          {`  public static void`}<br/>
          {`  main(String[] args) {`}<br/>
          {`    // Code here`}<br/>
          {`  }`}<br/>
          {`}`}
        </div>
      </div>
      
      <div className="absolute bottom-1/4 right-8 text-xs text-muted-foreground/30 font-mono hidden lg:block">
        <div className="animate-pulse delay-1000">
          {`@RestController`}<br/>
          {`@RequestMapping("/api")`}<br/>
          {`public class ApiController {`}<br/>
          {`  @GetMapping("/data")`}<br/>
          {`  public ResponseEntity<>`}<br/>
          {`}`}
        </div>
      </div>
    </section>
  );
};

export default Hero;