import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github } from "lucide-react";

const projects = [
  {
    title: "E-Commerce Clothing Store",
    description:
      "Discover the latest trends and timeless styles at Urbanstreet. From chic everyday wear to statement pieces, we bring you quality fashion that fits your lifestyle. Dress confidently, shop effortlessly.",
    tags: ["React", "JavaScript", "HTML", "CSS", "React-hooks"],
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=2940",
    liveLink: "https://nimble-brioche-432d3f.netlify.app/", // Replace with your live URL if available
    codeLink: "https://github.com/gitrahul79/MyStore",
  },
  {
    title: "ATS Resume scorer",
    description:
      "A full-stack web app that helps job seekers analyze resumes against job descriptions using ATS-style scoring. Provides a match score, keyword insights, strengths, and weaknesses to improve job application success.",
    tags: ["React.js", "JavaScript", "Node.js"],
    image: "https://media.istockphoto.com/id/827312542/photo/business-background.jpg?s=1024x1024&w=is&k=20&c=oAcxl0rIhkAh-FpfNTY-aTXLUKNVFbJcYbfM_TE5FsA=",
    liveLink: "https://at-sscorer-git-main-gitrahul79s-projects.vercel.app/",
    codeLink: "https://github.com/gitrahul79/ATSscorer",
  },
  {
    title: "Tour & Travel website",
    description:
      "A visually captivating travel website built with HTML, CSS, and JavaScript. Designed as an open-source project, it offers a clean, user-friendly interface and serves as a valuable learning tool for developers.",
    tags: ["JavsScript", "HTML", "CSS"],
    image: "https://images.unsplash.com/photo-1499631625988-ccd9f8ca1094?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1740",
    liveLink: "https://pack-your.netlify.app/",
    codeLink: "https://github.com/gitrahul79/Pack-Your-Bag",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="py-12 md:py-20 px-4 bg-card">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-8 md:mb-12 text-center text-foreground">
          Featured Projects
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {projects.map((project, index) => (
            <Card
              key={index}
              className="overflow-hidden hover:shadow-smooth-lg transition-all duration-300 border-border group"
            >
              <div className="relative overflow-hidden h-40 sm:h-48">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div className="p-4 md:p-6">
                <h3 className="text-lg md:text-xl font-semibold mb-2 text-foreground">
                  {project.title}
                </h3>
                <p className="text-muted-foreground mb-4 text-sm">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="px-2.5 md:px-3 py-1 text-xs rounded-full bg-secondary text-secondary-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex gap-2">
                  {project.liveLink && (
                    <a
                      href={project.liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 sm:flex-none"
                    >
                      <Button size="sm" variant="outline" className="group/btn w-full">
                        <ExternalLink className="h-4 w-4 mr-1 group-hover/btn:scale-110 transition-transform" />
                        Live
                      </Button>
                    </a>
                  )}
                  {project.codeLink && (
                    <a
                      href={project.codeLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 sm:flex-none"
                    >
                      <Button size="sm" variant="outline" className="group/btn w-full">
                        <Github className="h-4 w-4 mr-1 group-hover/btn:scale-110 transition-transform" />
                        Code
                      </Button>
                    </a>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
