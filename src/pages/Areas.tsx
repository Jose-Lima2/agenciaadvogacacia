import { motion } from "framer-motion";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Scale, Briefcase, Building, Users, FileText, Globe, Home, Heart } from "lucide-react";

const Areas = () => {
  const practiceAreas = [
    {
      id: "civil",
      icon: Scale,
      title: "Direito Civil",
      description:
        "Atuação abrangente em questões cíveis, incluindo contratos, responsabilidade civil, direitos reais, obrigações e danos morais e materiais. Oferecemos assessoria completa para pessoas físicas e jurídicas.",
      topics: [
        "Contratos civis e comerciais",
        "Responsabilidade civil",
        "Direitos reais e posse",
        "Indenizações por danos morais e materiais",
        "Questões condominiais",
      ],
    },
    {
      id: "empresarial",
      icon: Briefcase,
      title: "Direito Empresarial",
      description:
        "Consultoria jurídica estratégica para empresas de todos os portes. Atuamos desde a constituição até a gestão de riscos corporativos, fusões, aquisições e governança.",
      topics: [
        "Constituição de empresas",
        "Contratos empresariais",
        "Fusões e aquisições (M&A)",
        "Compliance e governança corporativa",
        "Recuperação judicial e falências",
      ],
    },
    {
      id: "imobiliario",
      icon: Building,
      title: "Direito Imobiliário",
      description:
        "Especialização em transações imobiliárias, regularização de propriedades, incorporações, locações e questões relacionadas a imóveis urbanos e rurais.",
      topics: [
        "Compra e venda de imóveis",
        "Contratos de locação",
        "Incorporações imobiliárias",
        "Regularização de propriedades",
        "Usucapião",
      ],
    },
    {
      id: "familia",
      icon: Heart,
      title: "Direito de Família",
      description:
        "Atendimento sensível e humanizado em questões familiares, com foco na proteção dos direitos e na busca de soluções equilibradas para todos os envolvidos.",
      topics: [
        "Divórcio e separação",
        "Guarda e visitação de filhos",
        "Pensão alimentícia",
        "Partilha de bens",
        "União estável",
      ],
    },
    {
      id: "trabalhista",
      icon: Users,
      title: "Direito do Trabalho",
      description:
        "Defesa de direitos trabalhistas tanto para empregados quanto empregadores, com atuação em processos judiciais e consultoria preventiva.",
      topics: [
        "Ações trabalhistas",
        "Rescisões contratuais",
        "Consultoria preventiva para empresas",
        "Acordos trabalhistas",
        "Terceirização e compliance trabalhista",
      ],
    },
    {
      id: "contratual",
      icon: FileText,
      title: "Direito Contratual",
      description:
        "Elaboração, revisão e negociação de contratos de todos os tipos, com foco na segurança jurídica e na proteção dos interesses de nossos clientes.",
      topics: [
        "Elaboração e revisão de contratos",
        "Negociação contratual",
        "Interpretação de cláusulas",
        "Rescisão e renegociação",
        "Contratos internacionais",
      ],
    },
    {
      id: "tributario",
      icon: Globe,
      title: "Direito Tributário",
      description:
        "Planejamento tributário estratégico, defesa em processos fiscais e recuperação de créditos tributários para empresas e pessoas físicas.",
      topics: [
        "Planejamento tributário",
        "Defesa em autuações fiscais",
        "Recuperação de tributos",
        "Compensação e restituição",
        "Consultoria fiscal preventiva",
      ],
    },
    {
      id: "consumidor",
      icon: Home,
      title: "Direito do Consumidor",
      description:
        "Proteção dos direitos do consumidor em relações de consumo, defesa contra práticas abusivas e busca de indenizações por danos.",
      topics: [
        "Defesa em ações de consumo",
        "Práticas abusivas",
        "Vícios e defeitos de produtos",
        "Contratos de consumo",
        "Indenizações e reparações",
      ],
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
              Áreas de <span className="text-gold">Atuação</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Expertise jurídica completa para atender todas as suas necessidades com excelência e
              compromisso.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Practice Areas */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div {...fadeInUp} className="max-w-4xl mx-auto">
            <Accordion type="single" collapsible className="space-y-4">
              {practiceAreas.map((area, index) => (
                <motion.div
                  key={area.id}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                >
                  <AccordionItem
                    value={area.id}
                    className="border border-border rounded-lg px-6 hover:border-gold transition-colors duration-300 bg-card"
                  >
                    <AccordionTrigger className="hover:no-underline py-6">
                      <div className="flex items-center gap-4 text-left">
                        <div className="h-12 w-12 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0">
                          <area.icon className="h-6 w-6 text-gold" />
                        </div>
                        <span className="font-serif text-2xl font-bold text-foreground">
                          {area.title}
                        </span>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="pt-4 pb-6">
                      <div className="space-y-6 pl-16">
                        <p className="text-muted-foreground leading-relaxed">{area.description}</p>
                        <div>
                          <h4 className="font-semibold text-gold mb-3">Principais serviços:</h4>
                          <ul className="space-y-2">
                            {area.topics.map((topic, topicIndex) => (
                              <li
                                key={topicIndex}
                                className="flex items-start gap-2 text-muted-foreground"
                              >
                                <span className="text-gold mt-1">•</span>
                                <span>{topic}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                </motion.div>
              ))}
            </Accordion>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <motion.div {...fadeInUp} className="max-w-3xl mx-auto text-center space-y-6">
            <h2 className="font-serif text-4xl md:text-5xl font-bold">
              Precisa de <span className="text-gold">Consultoria Jurídica?</span>
            </h2>
            <p className="text-lg text-muted-foreground">
              Entre em contato conosco para agendar uma consulta e descobrir como podemos ajudá-lo
              com suas questões jurídicas.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Areas;
