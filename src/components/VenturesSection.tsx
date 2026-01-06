import { motion } from "framer-motion";
import { ExternalLink, Zap, Package, Youtube, Music, Mic } from "lucide-react";
import logoAutomatas from "@/assets/logo_automatas.jpeg";
import logoLamparas from "@/assets/logo_lamparas.jpg";
import youtubeProfile from "@/assets/youtube-profile.jpg";

const VenturesSection = () => {
  return (
    <section id="negocios" className="py-24 px-6 relative">
      {/* Background accent */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-primary/10 rounded-full blur-3xl -translate-y-1/2" />
      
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
            Emprendimiento
          </span>
          <h2 className="section-title text-foreground">
            Ecosistema de <span className="gradient-text">Negocios</span>
          </h2>
          <p className="section-subtitle mx-auto">
            Construyendo empresas que escalan con tecnología e innovación.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {/* Featured Card - Los Autómatas */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="md:col-span-2 bento-card group relative overflow-hidden"
          >
            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            <div className="relative z-10">
              <div className="flex items-start justify-between mb-6">
                <div className="w-20 h-20 rounded-2xl overflow-hidden bg-secondary flex items-center justify-center">
                  <img 
                    src={logoAutomatas} 
                    alt="Los Autómatas" 
                    className="w-full h-full object-contain"
                  />
                </div>
                <a 
                  href="https://www.automatasperu.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  <ExternalLink className="w-5 h-5" />
                </a>
              </div>

              <h3 className="text-3xl font-bold text-foreground mb-3">
                Los Autómatas
              </h3>
              
              <p className="text-lg text-muted-foreground mb-6 max-w-lg">
                Agencia de Hiper-automatización & Agentes de IA. Ayudamos a empresas a escalar 
                sus operaciones con flujos inteligentes y asistentes virtuales 24/7.
              </p>

              <div className="flex flex-wrap gap-3 mb-8">
                <span className="px-4 py-2 rounded-full text-sm font-medium bg-primary/10 text-primary border border-primary/20">
                  B2B
                </span>
                <span className="px-4 py-2 rounded-full text-sm font-medium bg-accent/10 text-accent border border-accent/20">
                  n8n Certified
                </span>
                <span className="px-4 py-2 rounded-full text-sm font-medium bg-secondary text-foreground border border-border">
                  Voice AI
                </span>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="text-center p-4 rounded-xl bg-secondary/50">
                  <div className="text-2xl font-bold text-primary">500+</div>
                  <div className="text-xs text-muted-foreground">Flujos Creados</div>
                </div>
                <div className="text-center p-4 rounded-xl bg-secondary/50">
                  <div className="text-2xl font-bold text-primary">150+</div>
                  <div className="text-xs text-muted-foreground">Bots Activos</div>
                </div>
                <div className="text-center p-4 rounded-xl bg-secondary/50">
                  <div className="text-2xl font-bold text-primary">24/7</div>
                  <div className="text-xs text-muted-foreground">Operación</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* @lamparas4d.pe Card - Now larger */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="md:row-span-2 bento-card group relative overflow-hidden"
          >
            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-accent/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            <div className="relative z-10 h-full flex flex-col">
              <div className="flex items-start justify-between mb-6">
                <div className="w-20 h-20 rounded-2xl overflow-hidden bg-secondary flex items-center justify-center">
                  <img 
                    src={logoLamparas} 
                    alt="Lamparas 4D" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <a 
                  href="https://www.instagram.com/lamparas4d.pe" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-accent transition-colors"
                >
                  <ExternalLink className="w-5 h-5" />
                </a>
              </div>

              <h3 className="text-2xl font-bold text-foreground mb-3">
                @lamparas4d.pe
              </h3>
              
              <p className="text-muted-foreground mb-4 flex-grow text-sm leading-relaxed">
                Transformamos tus recuerdos más especiales en lámparas personalizadas. Mezclamos software 
                y hardware para crear un producto único que conecta emociones con tecnología.
              </p>
              
              <p className="text-muted-foreground mb-4 text-sm leading-relaxed">
                📊 En nuestro primer año alcanzamos más de 15 millones de interacciones en redes sociales, 
                y miles de peruanos ya han iluminado sus memorias con nuestras lámparas.
              </p>
              
              <p className="text-muted-foreground mb-4 text-sm leading-relaxed">
                🎥 Fuimos tendencia en Hablando Huevadas, consolidándonos como la marca #1 en lámparas 
                personalizadas en el Perú, hasta el día de hoy.
              </p>
              
              <p className="text-muted-foreground mb-6 text-sm leading-relaxed">
                💡 Seguimos innovando: versiones premium con chips NFC inteligentes, regalos que no solo 
                iluminan, sino también reproducen la canción que marca tu historia.
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                <span className="px-3 py-1.5 rounded-full text-sm bg-accent/10 text-accent border border-accent/20">
                  +10K Seguidores
                </span>
                <span className="px-3 py-1.5 rounded-full text-sm bg-secondary text-foreground border border-border">
                  +5K Lámparas Enviadas
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="text-center p-3 rounded-xl bg-secondary/50">
                  <div className="text-xl font-bold text-accent">15M+</div>
                  <div className="text-xs text-muted-foreground">Interacciones</div>
                </div>
                <div className="text-center p-3 rounded-xl bg-secondary/50">
                  <div className="text-xl font-bold text-accent">#1</div>
                  <div className="text-xs text-muted-foreground">en Perú</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* YouTube Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            id="youtube"
            className="md:col-span-2 bento-card group"
          >
            <div className="flex items-start gap-4 mb-4">
              <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0">
                <img 
                  src={youtubeProfile} 
                  alt="Diego Luna YouTube" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-grow">
                <h3 className="text-xl font-bold text-foreground mb-1">
                  Canal de YouTube Personal
                </h3>
                <a 
                  href="https://www.youtube.com/@diegoluna17/videos" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-red-500 transition-colors text-sm flex items-center gap-1"
                >
                  @diegoluna17 <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
            
            <p className="text-muted-foreground text-sm mb-6">
              Contenido diverso: covers de guitarra, podcasts en múltiples idiomas y entrevistas 
              sobre tecnología, emprendimiento y desarrollo personal.
            </p>

            <div className="flex flex-wrap gap-3">
              <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-secondary/50">
                <Music className="w-4 h-4 text-primary" />
                <span className="text-sm text-foreground">Guitarra</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-secondary/50">
                <Mic className="w-4 h-4 text-accent" />
                <span className="text-sm text-foreground">Podcasts</span>
              </div>
              <a 
                href="https://www.youtube.com/@diegoluna17/videos" 
                target="_blank" 
                rel="noopener noreferrer"
                className="btn-primary text-primary-foreground text-sm py-2 ml-auto"
              >
                Ver Canal
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default VenturesSection;
