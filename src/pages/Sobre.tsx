import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Target, Heart, Award } from "lucide-react";

const Sobre = () => {
  const values = [
    {
      icon: Target,
      title: "Missão",
      description:
        "Oferecer soluções jurídicas de excelência, com compromisso ético e resultados concretos que transformam a vida de nossos clientes.",
    },
    {
      icon: Heart,
      title: "Valores",
      description:
        "Ética, transparência, comprometimento e respeito são os pilares que guiam cada decisão e atuação em nosso escritório.",
    },
    {
      icon: Award,
      title: "Visão",
      description:
        "Ser referência em advocacia, reconhecidos pela excelência técnica, atendimento humanizado e compromisso com a justiça.",
    },
  ];

  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 },
  };

  return (
    <div className="min-h-screen pt-24">
      {/* Hero */}
      <section className="py-20 bg-gradient-to-br from-background via-background to-secondary">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center space-y-6"
          >
            <h1 className="font-serif text-5xl md:text-6xl font-bold">
              Sobre <span className="text-gold">Nós</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Tradição, experiência e compromisso com a excelência jurídica há mais de duas décadas.
            </p>
          </motion.div>
        </div>
      </section>

      {/* História */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto space-y-8">
            <motion.div {...fadeInUp}>
              <h2 className="font-serif text-4xl font-bold mb-6">
                Nossa <span className="text-gold">História</span>
              </h2>
              <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
                <p>
                  Fundado há mais de 20 anos, nosso escritório nasceu do compromisso de três sócios
                  visionários em oferecer assessoria jurídica de excelência, pautada pela ética,
                  transparência e resultados concretos.
                </p>
                <p>
                  Ao longo de nossa trajetória, construímos uma reputação sólida no mercado jurídico,
                  defendendo com dedicação os interesses de clientes em casos complexos e desafiadores.
                  Nossa atuação é marcada pela combinação entre experiência tradicional e inovação
                  estratégica.
                </p>
                <p>
                  Hoje, somos reconhecidos pela qualidade técnica, atendimento personalizado e
                  compromisso inabalável com a justiça. Cada caso é tratado com atenção única,
                  buscando sempre as melhores soluções jurídicas para nossos clientes.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Valores */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <motion.div
            {...fadeInUp}
            className="text-center mb-16"
          >
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4">
              Nossa <span className="text-gold">Filosofia</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Princípios que guiam nossa atuação e definem nossa identidade profissional.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
              >
                <Card className="h-full border-border hover:border-gold transition-all duration-300 group">
                  <CardContent className="p-8 space-y-4 text-center">
                    <div className="h-16 w-16 rounded-full bg-gold/10 flex items-center justify-center group-hover:bg-gold transition-colors duration-300 mx-auto">
                      <value.icon className="h-8 w-8 text-gold group-hover:text-gold-foreground transition-colors duration-300" />
                    </div>
                    <h3 className="font-serif text-2xl font-bold">{value.title}</h3>
                    <p className="text-muted-foreground">{value.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Compromisso */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            {...fadeInUp}
            className="max-w-4xl mx-auto"
          >
            <Card className="border-gold/30 bg-gradient-to-br from-card via-card to-secondary">
              <CardContent className="p-12 space-y-6">
                <h2 className="font-serif text-3xl md:text-4xl font-bold text-center">
                  Nosso <span className="text-gold">Compromisso</span>
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed text-center">
                  Estamos comprometidos em oferecer não apenas conhecimento técnico jurídico de
                  excelência, mas também um atendimento humano, ético e personalizado. Cada cliente
                  é único, e cada caso merece nossa total dedicação e estratégia sob medida.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed text-center">
                  Acreditamos que o sucesso do nosso cliente é também o nosso sucesso, e trabalhamos
                  incansavelmente para alcançar os melhores resultados em cada situação.
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Sobre;
