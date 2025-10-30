import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { toast } from "sonner";
import { Shield, Users, TrendingUp, Scale, Briefcase, Building, Target, Heart, Award, Linkedin, Mail, MapPin, Phone, Clock, FileText, Globe, Home as HomeIcon } from "lucide-react";

const Home = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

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

  const team = [
    {
      name: "Dr. Carlos Eduardo Silva",
      role: "Sócio Fundador",
      bio: "Especialista em Direito Civil e Empresarial com mais de 25 anos de experiência. Reconhecido por sua atuação estratégica em casos complexos.",
      email: "carlos@advocacia.com.br",
      linkedin: "#",
    },
    {
      name: "Dra. Ana Paula Mendes",
      role: "Sócia",
      bio: "Mestre em Direito Processual, com vasta experiência em litígios civis e arbitragem. Dedicada à busca de soluções eficientes e criativas.",
      email: "ana@advocacia.com.br",
      linkedin: "#",
    },
    {
      name: "Dr. Roberto Almeida",
      role: "Sócio",
      bio: "Especialista em Direito Empresarial e Societário, com foco em fusões, aquisições e governança corporativa. Conselheiro de empresas.",
      email: "roberto@advocacia.com.br",
      linkedin: "#",
    },
  ];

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
      icon: HomeIcon,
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

  const contactInfo = [
    {
      icon: MapPin,
      title: "Endereço",
      content: "Rua da Justiça, 123 - Centro\nSão Paulo - SP, 01000-000",
    },
    {
      icon: Phone,
      title: "Telefone",
      content: "(11) 99999-9999",
      link: "tel:+5511999999999",
    },
    {
      icon: Mail,
      title: "Email",
      content: "contato@advocacia.com.br",
      link: "mailto:contato@advocacia.com.br",
    },
    {
      icon: Clock,
      title: "Horário",
      content: "Seg - Sex: 9h às 18h\nSáb: 9h às 13h",
    },
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.id]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.message) {
      toast.error("Por favor, preencha todos os campos obrigatórios.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      toast.error("Por favor, insira um email válido.");
      return;
    }

    toast.success("Mensagem enviada com sucesso! Entraremos em contato em breve.");
    
    setFormData({
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    });
  };

  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 },
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section id="inicio" className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-background via-background to-secondary">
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
                <a href="#contato">Agendar Consulta</a>
              </Button>
              <Button variant="outline-gold" size="lg" asChild>
                <a href="#sobre">Conheça o Escritório</a>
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

      {/* Sobre Nós */}
      <section id="sobre" className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto space-y-8">
            <motion.div {...fadeInUp}>
              <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6 text-center">
                Sobre <span className="text-gold">Nós</span>
              </h2>
              <p className="text-xl text-muted-foreground text-center leading-relaxed mb-12">
                Tradição, experiência e compromisso com a excelência jurídica há mais de duas décadas.
              </p>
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

      {/* Time */}
      <section id="time" className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            {...fadeInUp}
            className="text-center mb-16"
          >
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4">
              Nosso <span className="text-gold">Time</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Profissionais experientes, comprometidos com a excelência e dedicados ao sucesso de
              nossos clientes.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
              >
                <Card className="h-full border-border hover:border-gold transition-all duration-300 group overflow-hidden">
                  <CardContent className="p-0">
                    <div className="aspect-square bg-gradient-to-br from-secondary to-muted relative overflow-hidden">
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-32 h-32 rounded-full bg-gold/20 flex items-center justify-center">
                          <span className="text-6xl font-serif font-bold text-gold">
                            {member.name.charAt(0)}
                          </span>
                        </div>
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>

                    <div className="p-6 space-y-4">
                      <div>
                        <h3 className="font-serif text-2xl font-bold">{member.name}</h3>
                        <p className="text-gold font-medium">{member.role}</p>
                      </div>
                      <p className="text-muted-foreground text-sm leading-relaxed">{member.bio}</p>

                      <div className="flex gap-3 pt-4 border-t border-border">
                        <a
                          href={member.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="h-10 w-10 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:bg-gold hover:text-gold-foreground transition-all duration-300"
                          aria-label="LinkedIn"
                        >
                          <Linkedin className="h-5 w-5" />
                        </a>
                        <a
                          href={`mailto:${member.email}`}
                          className="h-10 w-10 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:bg-gold hover:text-gold-foreground transition-all duration-300"
                          aria-label="Email"
                        >
                          <Mail className="h-5 w-5" />
                        </a>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <motion.div {...fadeInUp} className="max-w-4xl mx-auto text-center space-y-6 mt-20">
            <h3 className="font-serif text-3xl md:text-4xl font-bold">
              Trabalho em <span className="text-gold">Equipe</span>
            </h3>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Nossa força está na colaboração. Combinamos a experiência individual de cada sócio
              com o trabalho em equipe integrado, garantindo análises completas e estratégias
              jurídicas robustas para cada cliente.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Áreas de Atuação */}
      <section id="areas" className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4">
              Áreas de <span className="text-gold">Atuação</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Expertise jurídica completa para atender todas as suas necessidades com excelência e
              compromisso.
            </p>
          </motion.div>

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

      {/* Contato */}
      <section id="contato" className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            {...fadeInUp}
            className="text-center mb-16"
          >
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4">
              Entre em <span className="text-gold">Contato</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Estamos prontos para ouvir você e oferecer a melhor solução jurídica para suas
              necessidades.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto mb-16">
            {contactInfo.map((info, index) => (
              <motion.div
                key={info.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
              >
                <Card className="h-full border-border hover:border-gold transition-all duration-300">
                  <CardContent className="p-6 text-center space-y-3">
                    <div className="h-12 w-12 rounded-full bg-gold/10 flex items-center justify-center mx-auto">
                      <info.icon className="h-6 w-6 text-gold" />
                    </div>
                    <h3 className="font-serif text-lg font-bold">{info.title}</h3>
                    {info.link ? (
                      <a
                        href={info.link}
                        className="text-sm text-muted-foreground hover:text-gold transition-colors block whitespace-pre-line"
                      >
                        {info.content}
                      </a>
                    ) : (
                      <p className="text-sm text-muted-foreground whitespace-pre-line">
                        {info.content}
                      </p>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <motion.div {...fadeInUp} className="max-w-3xl mx-auto">
            <Card className="border-border">
              <CardContent className="p-8 md:p-12">
                <h3 className="font-serif text-3xl font-bold mb-6 text-center">
                  Envie sua <span className="text-gold">Mensagem</span>
                </h3>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="name">Nome Completo *</Label>
                      <Input
                        id="name"
                        placeholder="Seu nome"
                        value={formData.name}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email *</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="seu@email.com"
                        value={formData.email}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="phone">Telefone</Label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="(11) 99999-9999"
                        value={formData.phone}
                        onChange={handleChange}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="subject">Assunto</Label>
                      <Input
                        id="subject"
                        placeholder="Assunto da mensagem"
                        value={formData.subject}
                        onChange={handleChange}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Mensagem *</Label>
                    <Textarea
                      id="message"
                      placeholder="Descreva sua necessidade jurídica..."
                      className="min-h-[150px]"
                      value={formData.message}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <Button type="submit" variant="hero" size="lg" className="w-full">
                    Enviar Mensagem
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Map */}
      <section className="py-0">
        <div className="h-96 bg-muted relative overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-secondary/50 to-background/50 backdrop-blur-sm">
            <div className="text-center space-y-2">
              <MapPin className="h-16 w-16 text-gold mx-auto mb-4" />
              <p className="text-lg font-semibold">Localização do Escritório</p>
              <p className="text-sm text-muted-foreground">
                Rua da Justiça, 123 - Centro, São Paulo - SP
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
