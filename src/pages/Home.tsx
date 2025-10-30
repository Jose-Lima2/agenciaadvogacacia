import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Shield, Users, TrendingUp, Scale, Briefcase, Building } from "lucide-react";

const Home = () => {
  const features = [
    {
      icon: Shield,
      title: "Experiência Comprovada",
      description: "Décadas de atuação com excelência em defesa dos interesses de nossos clientes.",
    },
    {
      icon: Users,
      title: "Atendimento Personalizado",
      description: "Cada caso é único. Oferecemos soluções jurídicas sob medida para suas necessidades.",
    },
    {
      icon: TrendingUp,
      title: "Resultados Consistentes",
      description: "Histórico de sucesso em casos complexos e compromisso com a melhor solução.",
    },
  ];

  const practiceAreas = [
    {
      icon: Scale,
      title: "Direito Civil",
      description: "Contratos, responsabilidade civil e questões patrimoniais.",
    },
    {
      icon: Briefcase,
      title: "Direito Empresarial",
      description: "Consultoria jurídica para empresas e gestão de riscos corporativos.",
    },
    {
      icon: Building,
      title: "Direito Imobiliário",
      description: "Transações imobiliárias, contratos e regularização de propriedades.",
    },
  ];

  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 },
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-background via-background to-secondary">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center space-y-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              <h1 className="font-serif text-5xl md:text-7xl font-bold leading-tight">
                Excelência em
                <span className="text-gold block mt-2">Advocacia</span>
              </h1>
            </motion.div>
            
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto"
            >
              Soluções jurídicas estratégicas para proteger seus direitos e alcançar seus objetivos com segurança e eficiência.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Button variant="hero" size="lg" asChild>
                <Link to="/contato">Agendar Consulta</Link>
              </Button>
              <Button variant="outline-gold" size="lg" asChild>
                <Link to="/sobre">Conheça o Escritório</Link>
              </Button>
            </motion.div>
          </motion.div>
        </div>

        {/* Decorative elements */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-gold/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-gold/5 rounded-full blur-3xl"></div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <motion.div
            {...fadeInUp}
            className="text-center mb-16"
          >
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4">
              Por Que Escolher <span className="text-gold">Nosso Escritório</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Compromisso, ética e resultados que fazem a diferença na vida de nossos clientes.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
              >
                <Card className="h-full border-border hover:border-gold transition-all duration-300 group">
                  <CardContent className="p-8 space-y-4">
                    <div className="h-16 w-16 rounded-full bg-gold/10 flex items-center justify-center group-hover:bg-gold transition-colors duration-300">
                      <feature.icon className="h-8 w-8 text-gold group-hover:text-gold-foreground transition-colors duration-300" />
                    </div>
                    <h3 className="font-serif text-2xl font-bold">{feature.title}</h3>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Practice Areas Preview */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            {...fadeInUp}
            className="text-center mb-16"
          >
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4">
              Áreas de <span className="text-gold">Atuação</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Expertise jurídica abrangente para atender todas as suas necessidades legais.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {practiceAreas.map((area, index) => (
              <motion.div
                key={area.title}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15, duration: 0.5 }}
              >
                <Card className="h-full border-border hover:border-gold transition-all duration-300 hover:shadow-lg hover:shadow-gold/10">
                  <CardContent className="p-8 space-y-4">
                    <area.icon className="h-12 w-12 text-gold" />
                    <h3 className="font-serif text-xl font-bold">{area.title}</h3>
                    <p className="text-muted-foreground">{area.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <Button variant="outline-gold" size="lg" asChild>
              <Link to="/areas">Ver Todas as Áreas</Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-secondary via-background to-secondary">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center space-y-8"
          >
            <h2 className="font-serif text-4xl md:text-5xl font-bold">
              Precisa de <span className="text-gold">Assessoria Jurídica?</span>
            </h2>
            <p className="text-lg text-muted-foreground">
              Entre em contato conosco e agende uma consulta. Nossa equipe está pronta para ajudá-lo a encontrar a melhor solução jurídica.
            </p>
            <Button variant="hero" size="lg" asChild>
              <Link to="/contato">Fale Conosco</Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
