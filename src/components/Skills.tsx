import { Card } from "@/components/ui/card";
import { Code2, Palette, Database, Zap } from "lucide-react";

const skills = [
  {
    icon: Code2,
    title: "Frontend Development",
    description: "React, JavaScript, Tailwind CSS, bootsrap",
  },
  {
    icon: Database,
    title: "Backend Development",
    description: "Java, JavaScript, Springboot, MySQL, MongoDB",
  },
 
  {
    icon: Zap,
    title: "Tools & Methods",
    description: "Git, Docker, Agile, CI/CD, Testing, State Mangement, vite, webel, Vs Code",
  },
];

const Skills = () => {
  return (
    <section id="skills" className="py-12 md:py-20 px-4 bg-gradient-to-b from-card to-secondary/30">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-8 md:mb-12 text-center text-foreground">
          Skills & Expertise
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          {skills.map((skill, index) => (
            <Card
              key={index}
              className="p-4 md:p-6 hover:shadow-smooth-lg transition-all duration-300 border-border bg-card group hover:scale-105"
            >
              <div className="flex items-start gap-3 md:gap-4">
                <div className="p-2 md:p-3 rounded-lg bg-primary/10 group-hover:bg-primary group-hover:text-primary-foreground transition-colors flex-shrink-0">
                  <skill.icon className="h-5 w-5 md:h-6 md:w-6 text-primary group-hover:text-primary-foreground" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-lg md:text-xl font-semibold mb-1 md:mb-2 text-foreground">
                    {skill.title}
                  </h3>
                  <p className="text-sm md:text-base text-muted-foreground">{skill.description}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
