import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Linkedin, Mail } from "lucide-react";

const Time = () => {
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
              Nosso <span className="text-gold">Time</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Profissionais experientes, comprometidos com a excelência e dedicados ao sucesso de
              nossos clientes.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Team Members */}
      <section className="py-20">
        <div className="container mx-auto px-4">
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
                    {/* Photo Placeholder */}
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

                    {/* Info */}
                    <div className="p-6 space-y-4">
                      <div>
                        <h3 className="font-serif text-2xl font-bold">{member.name}</h3>
                        <p className="text-gold font-medium">{member.role}</p>
                      </div>
                      <p className="text-muted-foreground text-sm leading-relaxed">{member.bio}</p>

                      {/* Social Links */}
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
        </div>
      </section>

      {/* Team Philosophy */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <motion.div {...fadeInUp} className="max-w-4xl mx-auto text-center space-y-6">
            <h2 className="font-serif text-4xl md:text-5xl font-bold">
              Trabalho em <span className="text-gold">Equipe</span>
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Nossa força está na colaboração. Combinamos a experiência individual de cada sócio
              com o trabalho em equipe integrado, garantindo análises completas e estratégias
              jurídicas robustas para cada cliente.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Acreditamos que a diversidade de perspectivas e especializações enriquece nosso
              trabalho e nos permite oferecer soluções jurídicas mais eficientes e inovadoras.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Time;
