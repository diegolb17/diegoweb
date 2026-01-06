import { motion } from "framer-motion";
import { Mail, Linkedin, ArrowRight, MapPin, Download } from "lucide-react";
import diegoPhoto from "@/assets/diego-photo.png";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contacto" className="py-24 px-6 relative">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-primary/5 to-transparent" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Big CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          {/* Profile Photo */}
          <div className="w-32 h-32 mx-auto mb-8 rounded-full overflow-hidden ring-4 ring-primary/30 shadow-2xl">
            <img 
              src={diegoPhoto} 
              alt="Diego Luna" 
              className="w-full h-full object-cover"
            />
          </div>
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
            ¿Listo para <span className="gradient-text">automatizar</span> tu empresa?
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
            Transformemos tus operaciones manuales en ecosistemas digitales autónomos.
          </p>
          
          {/* Contact Buttons */}
          <div className="flex flex-wrap gap-4 justify-center">
            <a
              href="mailto:d.luna@pucp.edu.pe"
              className="btn-primary text-primary-foreground flex items-center gap-2 group"
            >
              <Mail className="w-5 h-5" />
              d.luna@pucp.edu.pe
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="https://www.linkedin.com/in/diegoluna17"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary text-foreground flex items-center gap-2 group"
            >
              <Linkedin className="w-5 h-5" />
              LinkedIn
            </a>
            <a
              href="/CV_Diego.pdf"
              download
              className="btn-secondary text-foreground flex items-center gap-2 group"
            >
              <Download className="w-5 h-5" />
              Descargar CV
            </a>
          </div>
        </motion.div>

        {/* Divider */}
        <div className="border-t border-border/50 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Logo & Copyright */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full overflow-hidden ring-2 ring-primary/30">
                <img 
                  src={diegoPhoto} 
                  alt="Diego Luna" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <span className="font-bold text-foreground">
                  Diego<span className="text-primary">Luna</span> Baldwin
                </span>
                <p className="text-xs text-muted-foreground">
                  © {currentYear} Todos los derechos reservados.
                </p>
              </div>
            </div>

            {/* Location */}
            <div className="flex items-center gap-2 text-muted-foreground text-sm">
              <MapPin className="w-4 h-4" />
              <span>Construyendo el futuro desde Lima, Perú 🇵🇪</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
