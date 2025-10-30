import { Link } from "react-router-dom";
import { Scale, Mail, Phone, MapPin, Linkedin, Instagram, Facebook } from "lucide-react";

const Footer = () => {
  const navigation = {
    main: [
      { name: "Início", path: "/" },
      { name: "Sobre", path: "/sobre" },
      { name: "Time", path: "/time" },
      { name: "Áreas de Atuação", path: "/areas" },
      { name: "Contato", path: "/contato" },
    ],
    legal: [
      { name: "Política de Privacidade", path: "#" },
      { name: "Termos de Uso", path: "#" },
    ],
  };

  const socialLinks = [
    { icon: Linkedin, href: "#", label: "LinkedIn" },
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Facebook, href: "#", label: "Facebook" },
  ];

  return (
    <footer className="bg-secondary border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Scale className="h-8 w-8 text-gold" />
              <span className="font-serif text-lg font-bold text-foreground">
                Advocacia & <span className="text-gold">Associados</span>
              </span>
            </div>
            <p className="text-sm text-muted-foreground">
              Excelência jurídica com compromisso, ética e resultados que transformam vidas e negócios.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-gold mb-4">Navegação</h3>
            <ul className="space-y-2">
              {navigation.main.map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.path}
                    className="text-sm text-muted-foreground hover:text-gold transition-colors"
                  >
                    {item.name}
                  </Link>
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
                <span>Rua da Justiça, 123<br />Centro, São Paulo - SP</span>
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
              © {new Date().getFullYear()} Advocacia & Associados. Todos os direitos reservados.
            </p>
            <div className="flex gap-4">
              {navigation.legal.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  className="text-sm text-muted-foreground hover:text-gold transition-colors"
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
