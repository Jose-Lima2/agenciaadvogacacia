import { Scale, Mail, Phone, MapPin, Linkedin, Instagram, Facebook } from "lucide-react";

const Footer = () => {
  const navigation = {
    main: [
      { name: "Início", path: "#inicio" },
      { name: "Sobre", path: "#sobre" },
      { name: "Time", path: "#time" },
      { name: "Áreas de Atuação", path: "#areas" },
      { name: "Contato", path: "#contato" },
    ],
    legal: [
      { name: "Política de Privacidade", path: "#" },
      { name: "Termos de Uso", path: "#" },
    ],
  };

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (path.startsWith("#")) {
      e.preventDefault();
      const targetId = path.substring(1);
      const element = document.getElementById(targetId);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  const socialLinks = [
    { icon: Linkedin, href: "#", label: "LinkedIn" },
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Facebook, href: "#", label: "Facebook" },
  ];

  return (
    <footer className="bg-secondary/50 backdrop-blur-sm border-t border-border/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Scale className="h-8 w-8 text-gold" />
              <span className="font-serif text-lg font-bold text-foreground">
                Andrade & <span className="text-gold">Alencar</span>
              </span>
            </div>
            <p className="text-sm text-muted-foreground">
              Excelência jurídica com compromisso, ética e resultados que transformam vidas e negócios.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-gold mb-4">Navegação</h3>
            <ul className="space-y-3">
              {navigation.main.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.path}
                    onClick={(e) => handleClick(e, item.path)}
                    className="text-sm text-muted-foreground hover:text-gold transition-colors inline-block"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-gold mb-4">Contato</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 text-gold mt-0.5 flex-shrink-0" />
                <span>R. Piauí, 490 - Sala 10<br />Centro, Imperatriz - MA</span>
              </li>
              <li className="flex items-center gap-2 text-sm text-muted-foreground">
                <Phone className="h-4 w-4 text-gold flex-shrink-0" />
                <a href="tel:+5511999999999" className="hover:text-gold transition-colors">
                  (11) 99999-9999
                </a>
              </li>
              <li className="flex items-center gap-2 text-sm text-muted-foreground">
                <Mail className="h-4 w-4 text-gold flex-shrink-0" />
                <a href="mailto:contato@advocacia.com.br" className="hover:text-gold transition-colors">
                  contato@advocacia.com.br
                </a>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-gold mb-4">Redes Sociais</h3>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="h-10 w-10 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:bg-gold hover:text-gold-foreground transition-all duration-300"
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground text-center md:text-left">
              © {new Date().getFullYear()} Andrade & Alencar Advogados. Todos os direitos reservados.
            </p>
            <div className="flex gap-4">
              {navigation.legal.map((item) => (
                <a
                  key={item.name}
                  href={item.path}
                  className="text-sm text-muted-foreground hover:text-gold transition-colors"
                >
                  {item.name}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
