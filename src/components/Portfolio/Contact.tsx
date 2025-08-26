import { useState } from 'react';
import { Mail, Phone, MapPin, Send, Github, Linkedin } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import emailjs from '@emailjs/browser';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    emailjs.send(
      "service_4omptan",       // <-- SUBSTITUA PELO SEU SERVICE ID
      "template_noe4w9a",     // <-- SEU TEMPLATE ID
      {
        from_name: formData.name,
        from_email: formData.email,
        subject: formData.subject,
        message: formData.message,
      },
      "EgCFXyWB9BRjxJrLu"        // <-- SEU PUBLIC KEY (API KEY)
    ).then(() => {
      toast({
        title: "Mensagem enviada!",
        description: "Obrigado pelo contato. Retornarei em breve!",
      });
      setFormData({ name: '', email: '', subject: '', message: '' });
    }).catch((error) => {
      toast({
        title: "Erro ao enviar",
        description: "Ocorreu um problema, tente novamente.",
      });
      console.error(error);
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const contactInfo = [
    {
      icon: Mail,
      title: "Email",
      value: "taylorsouza2006@gmail.com",
      link: "mailto:taylorsouza2006@gmail.com"
    },
    {
      icon: Phone,
      title: "Telefone",
      value: "71 997047379",
      link: "tel:+5571997047379"
    },
    {
      icon: MapPin,
      title: "Localização",
      value: "Bahia, Camaçari - Brasil",
      link: null
    }
  ];

  const socialLinks = [
    {
      icon: Github,
      title: "GitHub",
      description: "Veja meus projetos e contribuições",
      link: "https://github.com/TaylorSzu/TaylorSzu",
      color: "hover:text-foreground"
    },
    {
      icon: Linkedin,
      title: "LinkedIn",
      description: "Conecte-se comigo profissionalmente",
      link: "https://www.linkedin.com/in/taylor-souza-8a4353251/",
      color: "hover:text-primary"
    }
  ];

  return (
    <section id="contato" className="py-20 bg-gradient-to-b from-secondary/20 to-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Entre em <span className="bg-gradient-primary bg-clip-text text-transparent">Contato</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-primary mx-auto mb-6 rounded-full" />
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Estou sempre aberto a discutir oportunidades, projetos interessantes ou apenas trocar ideias sobre tecnologia
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-semibold text-foreground mb-6">
                  Vamos Trabalhar Juntos!
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  Estou em busca de oportunidades como desenvolvedor back-end Java, estágios ou projetos freelance. 
                  Se você tem uma ideia interessante ou quer discutir uma oportunidade, adoraria conversar!
                </p>
              </div>

              {/* Contact Details */}
              <div className="space-y-4">
                {contactInfo.map((info, index) => (
                  <div key={index} className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center">
                      <info.icon className="h-6 w-6 text-primary-foreground" />
                    </div>
                    <div>
                      <h4 className="font-medium text-foreground">{info.title}</h4>
                      {info.link ? (
                        <a 
                          href={info.link}
                          className="text-muted-foreground hover:text-primary transition-colors"
                        >
                          {info.value}
                        </a>
                      ) : (
                        <span className="text-muted-foreground">{info.value}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Social Links */}
              <div className="space-y-4">
                <h4 className="text-lg font-semibold text-foreground">Redes Sociais</h4>
                <div className="space-y-4">
                  {socialLinks.map((social, index) => (
                    <Card key={index} className="bg-gradient-card border-border/50 hover:shadow-card transition-all duration-300 group">
                      <CardContent className="p-4">
                        <a 
                          href={social.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-4"
                        >
                          <div className="w-10 h-10 bg-secondary rounded-lg flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                            <social.icon className={`h-5 w-5 text-muted-foreground transition-colors ${social.color}`} />
                          </div>
                          <div>
                            <h5 className="font-medium text-foreground group-hover:text-primary transition-colors">
                              {social.title}
                            </h5>
                            <p className="text-sm text-muted-foreground">{social.description}</p>
                          </div>
                        </a>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <Card className="bg-gradient-card border-border/50 shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center">
                    <Send className="h-5 w-5 text-primary-foreground" />
                  </div>
                  <span className="text-foreground">Envie uma Mensagem</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-foreground mb-2 block">
                        Nome
                      </label>
                      <Input
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Seu nome"
                        required
                        className="bg-secondary/50 border-border/50"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-foreground mb-2 block">
                        Email
                      </label>
                      <Input
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="seu.email@exemplo.com"
                        required
                        className="bg-secondary/50 border-border/50"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="text-sm font-medium text-foreground mb-2 block">
                      Assunto
                    </label>
                    <Input
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="Assunto da mensagem"
                      required
                      className="bg-secondary/50 border-border/50"
                    />
                  </div>
                  
                  <div>
                    <label className="text-sm font-medium text-foreground mb-2 block">
                      Mensagem
                    </label>
                    <Textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Sua mensagem..."
                      rows={5}
                      required
                      className="bg-secondary/50 border-border/50 resize-none"
                    />
                  </div>
                  
                  <Button 
                    type="submit" 
                    className="w-full bg-primary hover:bg-primary/90 text-primary-foreground shadow-glow"
                  >
                    <Send className="h-5 w-5 mr-2" />
                    Enviar Mensagem
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
