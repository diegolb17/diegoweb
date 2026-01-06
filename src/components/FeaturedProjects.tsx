import { motion } from "framer-motion";
import { Phone, RefreshCw, FileSearch, ArrowRight } from "lucide-react";

const FeaturedProjects = () => {
  const projects = [
    {
      title: "Agente de Voz Inmobiliario",
      description: "Gestión de leads 24/7 con Vapi + OpenAI. Atención automatizada que califica, agenda y da seguimiento a prospectos sin intervención humana.",
      icon: Phone,
      tags: ["Vapi", "OpenAI", "n8n"],
      gradient: "from-primary/20 to-primary/5",
    },
    {
      title: "Orquestación CRM Corporativa",
      description: "Sincronización bidireccional Salesforce ↔ WhatsApp. Automatización completa del pipeline de ventas con notificaciones inteligentes.",
      icon: RefreshCw,
      tags: ["Salesforce", "WhatsApp API", "n8n"],
      gradient: "from-accent/20 to-accent/5",
    },
    {
      title: "Sistema de Licitaciones",
      description: "Automatización de búsqueda y filtrado de oportunidades del estado. Alertas personalizadas y análisis de requisitos con IA.",
      icon: FileSearch,
      tags: ["Web Scraping", "OpenAI", "Automation"],
      gradient: "from-primary/20 to-accent/5",
    },
  ];

  return (
    <section id="proyectos" className="py-24 px-6 relative">
      {/* Background accent */}
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-medium tracking-wider uppercase mb-4 block">
            Portfolio
          </span>
          <h2 className="section-title text-foreground">
            Casos de Éxito: <span className="gradient-text">Automatización</span>
          </h2>
          <p className="section-subtitle mx-auto">
            Proyectos reales que transformaron operaciones empresariales.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bento-card group relative overflow-hidden"
            >
              {/* Gradient background on hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
              
              <div className="relative z-10">
                {/* Icon */}
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                  <project.icon className="w-7 h-7 text-primary" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                
                <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag) => (
                    <span 
                      key={tag}
                      className="px-3 py-1 rounded-full text-xs bg-secondary text-muted-foreground border border-border"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* CTA */}
                <a 
                  href="https://www.instagram.com/automatas.pe/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center text-primary text-sm font-medium group-hover:gap-2 transition-all cursor-pointer"
                >
                  Ver detalles
                  <ArrowRight className="w-4 h-4 ml-1 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProjects;
