import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />
      <footer className="py-6 md:py-8 text-center text-muted-foreground bg-card border-t border-border">
        <p className="text-sm md:text-base px-4">Made with ❤️ & Lots 0f Coffee © 2025 Rahul Sharma. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Index;
