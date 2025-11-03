import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Menu, X, Scale } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("inicio");

  const navigation = [
    { name: "Início", path: "#inicio" },
    { name: "Sobre", path: "#sobre" },
    { name: "Time", path: "#time" },
    { name: "Áreas de Atuação", path: "#areas" },
    { name: "Contato", path: "#contato" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["inicio", "sobre", "time", "areas", "contato"];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    const wasMenuOpen = isMenuOpen;
    setIsMenuOpen(false);
    const targetId = path.substring(1);
    const element = document.getElementById(targetId);
    const scrollToTarget = () => {
      if (!element) return;
      const headerOffset = window.innerWidth < 768 ? 88 : 96;
      const y = element.getBoundingClientRect().top + window.scrollY - headerOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    };
    const delay = wasMenuOpen ? 250 : 0; // aguarda animação fechar no mobile
    window.setTimeout(scrollToTarget, delay);
  };

  const isActive = (path: string) => `#${activeSection}` === path;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8 py-5">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <Scale className="h-8 w-8 md:h-9 md:w-9 text-gold transition-transform duration-300 group-hover:scale-110" />
            <span className="font-serif text-lg md:text-xl font-bold text-foreground tracking-tight">
              Advocacia & <span className="text-gold">Associados</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navigation.map((item) => (
              <a
                key={item.name}
                href={item.path}
                onClick={(e) => handleClick(e, item.path)}
                className={`text-sm font-medium transition-colors relative group ${
                  isActive(item.path) ? "text-gold" : "text-foreground hover:text-gold"
                }`}
              >
                {item.name}
                <span
                  className={`absolute -bottom-1 left-0 h-0.5 bg-gold transition-all duration-300 ${
                    isActive(item.path) ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </a>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden md:block">
            <Button variant="hero" size="default" asChild>
              <a href="#contato" onClick={(e) => handleClick(e, "#contato")}>Agendar Consulta</a>
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden text-foreground hover:text-gold transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="md:hidden overflow-hidden"
            >
              <div className="pt-4 pb-2 space-y-2">
                {navigation.map((item) => (
                  <a
                    key={item.name}
                    href={item.path}
                    onClick={(e) => handleClick(e, item.path)}
                    className={`block py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                      isActive(item.path)
                        ? "bg-gold/10 text-gold"
                        : "text-foreground hover:bg-muted hover:text-gold"
                    }`}
                  >
                    {item.name}
                  </a>
                ))}
                <Button variant="hero" size="default" className="w-full mt-2" asChild>
                  <a href="#contato" onClick={(e) => handleClick(e, "#contato")}>
                    Agendar Consulta
                  </a>
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
};

export default Header;
