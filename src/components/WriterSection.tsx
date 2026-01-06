import { motion } from "framer-motion";
import { ExternalLink, BookOpen, TrendingUp, Lightbulb } from "lucide-react";

const WriterSection = () => {
  const articles = [
    {
      title: "TOP 5 libros del año de Diego en el 2025",
      description: "Leí 27 libros este último año. Aquí mi selección de los mejores.",
      icon: BookOpen,
      tag: "Libros",
      link: "https://www.linkedin.com/posts/diegoluna17_como-cada-a%C3%B1o-ac%C3%A1-va-mi-top-5-libros-del-activity-7413251551219109888-CMWl?utm_source=social_share_send&utm_medium=member_desktop_web&rcm=ACoAAELcEnkBd73ODL69Op32qz0q08iccRxz52g",
    },
    {
      title: "El futuro de los Agentes de Voz",
      description: "Vapi, OpenAI y la revolución de la atención al cliente 24/7.",
      icon: Lightbulb,
      tag: "Tendencias",
      link: "https://www.linkedin.com/posts/diegoluna17_hemos-creado-una-barbaridad-convertiremos-activity-7405274760529743872-UaqL?utm_source=social_share_send&utm_medium=member_desktop_web&rcm=ACoAAELcEnkBd73ODL69Op32qz0q08iccRxz52g",
    },
    {
      title: "Perú: El próximo Hub de IA",
      description: "Por qué Latinoamérica está lista para liderar la automatización.",
      icon: TrendingUp,
      tag: "Visión",
      link: "https://www.linkedin.com/posts/diegoluna17_s%C3%AD-a-los-18-yo-ya-facturaba-miles-de-soles-activity-7392278212745269248-dG63?utm_source=social_share_send&utm_medium=member_desktop_web&rcm=ACoAAELcEnkBd73ODL69Op32qz0q08iccRxz52g",
    },
  ];

  return (
    <section id="escritor" className="py-24 px-6 relative">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-medium tracking-wider uppercase mb-4 block">
            LinkedIn Creator
          </span>
          <h2 className="section-title text-foreground">
            Ingeniería & <span className="gradient-text">Pensamiento</span>
          </h2>
          <p className="section-subtitle mx-auto">
            Comparto insights sobre automatización, IA y el futuro del trabajo en Latinoamérica.
          </p>
        </motion.div>

        {/* Articles Grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {articles.map((article, index) => (
            <motion.a
              key={article.title}
              href={article.link}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bento-card group cursor-pointer block"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <article.icon className="w-6 h-6 text-primary" />
                </div>
                <span className="text-xs text-muted-foreground bg-secondary px-3 py-1 rounded-full">
                  {article.tag}
                </span>
              </div>
              
              <h3 className="text-xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
                {article.title}
              </h3>
              
              <p className="text-muted-foreground text-sm leading-relaxed">
                {article.description}
              </p>
              
              <div className="mt-6 flex items-center text-primary text-sm font-medium group-hover:gap-2 transition-all">
                Leer más
                <ExternalLink className="w-4 h-4 ml-1 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </motion.a>
          ))}
        </div>

        {/* CTA */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center"
        >
          <a
            href="https://www.linkedin.com/in/diegoluna17"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary text-foreground inline-flex items-center gap-2 group"
          >
            Leer más en LinkedIn
            <ExternalLink className="w-4 h-4 group-hover:scale-110 transition-transform" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default WriterSection;
