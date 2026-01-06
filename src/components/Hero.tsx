import { motion } from "framer-motion";
import { ArrowRight, ExternalLink, Download } from "lucide-react";
import { useState, useEffect } from "react";

const Hero = () => {
  const [displayedText, setDisplayedText] = useState("");
  const fullText = "Perú Potencia IA";
  
  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      if (index <= fullText.length) {
        setDisplayedText(fullText.slice(0, index));
        index++;
      } else {
        clearInterval(timer);
      }
    }, 100);
    
    return () => clearInterval(timer);
  }, []);

  const techStack = [
    { name: "n8n", icon: "⚡" },
    { name: "OpenAI", icon: "🤖" },
    { name: "Python", icon: "🐍" },
    { name: "Vapi", icon: "📞" },
    { name: "React", icon: "⚛️" },
  ];

  return (
    <section id="home" className="min-h-screen flex items-center justify-center px-6 py-32 relative overflow-hidden">
      {/* Background gradient orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/15 rounded-full blur-3xl animate-float" style={{ animationDelay: '1.5s' }} />
      
      {/* Grid pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:60px_60px]" />
      
      <div className="max-w-5xl mx-auto text-center relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-8"
        >
          {/* Badge */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 glass-card rounded-full mb-8"
          >
            <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
            <span className="text-sm text-muted-foreground">Disponible para proyectos</span>
          </motion.div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-foreground mb-4">
            Arquitecto de{" "}
            <span className="gradient-text">Automatización IA</span>
          </h1>
          
          <h2 className="text-xl md:text-2xl text-muted-foreground flex items-center justify-center gap-3 mb-6">
            Liderando la visión: 
            <span className="text-primary font-semibold min-w-[200px] text-left">
              {displayedText}
              <span className="animate-pulse">|</span>
            </span>
            <span className="text-2xl">🇵🇪</span>
          </h2>
        </motion.div>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-12 leading-relaxed"
        >
          Transformo operaciones manuales en ecosistemas digitales autónomos. 
          <span className="text-foreground font-medium"> Ingeniero Mecatrónico</span> & 
          <span className="text-primary font-semibold"> Especialista en n8n</span>.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-wrap gap-4 justify-center mb-16"
        >
          <a 
            href="#proyectos" 
            className="btn-primary text-primary-foreground flex items-center gap-2 group"
          >
            Ver Proyectos
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
          <a 
            href="https://www.linkedin.com/in/diegoluna17"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary text-foreground flex items-center gap-2 group"
          >
            Hablemos
            <ExternalLink className="w-4 h-4 group-hover:scale-110 transition-transform" />
          </a>
          <a 
            href="/CV_Diego.pdf"
            download
            className="btn-secondary text-foreground flex items-center gap-2 group"
          >
            Descargar CV
            <Download className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
          </a>
        </motion.div>

        {/* Tech Stack */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="flex flex-wrap justify-center gap-3"
        >
          <span className="text-sm text-muted-foreground mr-2 self-center">Stack Tecnológico:</span>
          {techStack.map((tech, index) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: 0.6 + index * 0.1 }}
              className="tech-icon"
              title={tech.name}
            >
              <span className="text-lg">{tech.icon}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
