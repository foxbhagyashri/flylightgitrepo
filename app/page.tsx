import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ServicesSection from "@/components/ServicesSection";
import ChooseAndCounterSection from "@/components/ChooseAndCounterSection";
import ProjectsAndRequestSection from "@/components/ProjectsAndRequestSection";
import TeamAndTestimonialsSection from "@/components/TeamAndTestimonialsSection";
import BlogAndCallbackSection from "@/components/BlogAndCallbackSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <ChooseAndCounterSection />
        <ProjectsAndRequestSection />
        <TeamAndTestimonialsSection />
        <BlogAndCallbackSection />
      </main>
      <Footer />
    </div>
  );
}
