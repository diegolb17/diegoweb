import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import LanguagesSection from "@/components/LanguagesSection";
import WriterSection from "@/components/WriterSection";
import VenturesSection from "@/components/VenturesSection";
import FeaturedProjects from "@/components/FeaturedProjects";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <Hero />
      <LanguagesSection />
      <WriterSection />
      <VenturesSection />
      <FeaturedProjects />
      <Footer />
    </div>
  );
};

export default Index;
