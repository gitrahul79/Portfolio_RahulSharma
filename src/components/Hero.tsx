import { Button } from "@/components/ui/button";
import { ArrowRight, Github, Linkedin, Mail } from "lucide-react";

const Hero = () => {
  // Smooth scroll to the Projects section
  const handleViewWork = () => {
    const section = document.getElementById("projects");
    section?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="min-h-screen flex items-center justify-center px-4 py-24 md:py-20 bg-gradient-to-b from-background to-secondary/30">
      <div className="max-w-4xl mx-auto text-center animate-fade-in">
        <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold mb-4 md:mb-6 text-foreground leading-tight">
          Rahul Sharma
        </h1>

        <p className="text-lg sm:text-xl md:text-2xl text-muted-foreground mb-3 md:mb-4">
          Full Stack Developer
        </p>

        <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto mb-6 md:mb-8 px-2">
          Crafting beautiful, functional web experiences with modern technologies.
          Passionate about clean code and elegant design solutions.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center mb-6 md:mb-8 px-4">
          {/* Smooth scroll to projects */}
          <Button onClick={handleViewWork} className="group w-full sm:w-auto">
            View My Work
            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Button>

          {/* Download CV */}
          <a href="/rahul-sharma-cv.pdf" download>
            <Button variant="outline" className="w-full sm:w-auto">
              Download CV
            </Button>
          </a>
        </div>

        {/* Social links */}
        <div className="flex gap-3 md:gap-4 justify-center">
          <a
            href="https://github.com/gitrahul79"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 md:p-3 rounded-full bg-card hover:bg-primary hover:text-primary-foreground transition-all shadow-smooth-sm hover:shadow-smooth-md"
          >
            <Github className="h-5 w-5" />
          </a>

          <a
            href="https://www.linkedin.com/in/rahul-sharma-46b1352ab"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 md:p-3 rounded-full bg-card hover:bg-primary hover:text-primary-foreground transition-all shadow-smooth-sm hover:shadow-smooth-md"
          >
            <Linkedin className="h-5 w-5" />
          </a>

          {/* Fixed mailto link */}
          <a
            href="mailto:rahullsharma.online@gmail.com"
            className="p-2.5 md:p-3 rounded-full bg-card hover:bg-primary hover:text-primary-foreground transition-all shadow-smooth-sm hover:shadow-smooth-md"
          >
            <Mail className="h-5 w-5" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
