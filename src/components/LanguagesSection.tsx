import { motion } from "framer-motion";
import { Languages, Globe, GraduationCap, Video, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import podcastImage from "@/assets/podcast-polyglot.jpg";

const LanguagesSection = () => {
  const languages = [
    "Español", "Inglés", "Chino", "Portugués", 
    "Italiano", "Francés", "Catalán", "Alemán"
  ];

  return (
    <section id="idiomas" className="py-24 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/20 to-background" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 text-accent mb-6">
            <Languages className="w-4 h-4" />
            <span className="text-sm font-medium">Poliglota & Mentor</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            ¿Cómo hablo <span className="gradient-text">8 idiomas</span>?
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Video / Image Section */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="relative group"
          >
            <a 
              href="https://youtu.be/iabjA8Pnktg" 
              target="_blank" 
              rel="noopener noreferrer"
              className="block relative overflow-hidden rounded-2xl"
            >
              <div className="relative aspect-video overflow-hidden rounded-2xl border border-border/50 glass-card">
                <img 
                  src={podcastImage} 
                  alt="Podcast de Diego Luna en 8 idiomas con otra políglota en Brasil"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {/* Play button overlay */}
                <div className="absolute inset-0 flex items-center justify-center bg-background/30 group-hover:bg-background/10 transition-all duration-300">
                  <div className="w-20 h-20 rounded-full bg-primary/90 flex items-center justify-center shadow-lg shadow-primary/50 group-hover:scale-110 transition-transform duration-300">
                    <svg className="w-8 h-8 text-primary-foreground ml-1" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>
              </div>
            </a>
            <p className="text-center text-sm text-muted-foreground mt-4 italic">
              Podcast de Diego Luna en 8 idiomas con otra políglota en Brasil
            </p>
          </motion.div>

          {/* Content Section */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            {/* Languages Grid */}
            <div className="flex flex-wrap gap-2 mb-6">
              {languages.map((lang, index) => (
                <motion.span
                  key={lang}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  viewport={{ once: true }}
                  className="px-3 py-1.5 rounded-full bg-accent/10 border border-accent/30 text-accent text-sm font-medium"
                >
                  {lang}
                </motion.span>
              ))}
            </div>

            <div className="space-y-4 text-foreground/80 leading-relaxed">
              <div className="flex items-start gap-3">
                <Globe className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                <p>
                  Fundador de la <span className="text-foreground font-semibold">Metodología Luna</span>, un sistema único para aprender idiomas. 
                  Comencé a los 15 años con el portugués y desde entonces no he parado.
                </p>
              </div>
              
              <div className="flex items-start gap-3">
                <GraduationCap className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                <p>
                  Brindo <span className="text-foreground font-semibold">masterclass 1:1</span> personalizadas vía Zoom/Meet. 
                  No busco enriquecerme con esta metodología única — si quisiera, sacaría cursos y comenzaría a vender humo.
                </p>
              </div>

              <div className="flex items-start gap-3">
                <Video className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                <p>
                  Mi objetivo es dar la <span className="text-foreground font-semibold">mejor experiencia 1:1</span> a cada una de las 
                  cientos de personas que ya han pasado por mi masterclass de cómo <span className="italic">APRENDER a APRENDER</span> un idioma.
                </p>
              </div>
            </div>

            {/* CTA */}
            <div className="pt-4">
              <a 
                href="https://youtu.be/iabjA8Pnktg" 
                target="_blank" 
                rel="noopener noreferrer"
              >
                <Button className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-6 py-3 font-medium group">
                  <span>Ver Video Completo</span>
                  <ExternalLink className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default LanguagesSection;
