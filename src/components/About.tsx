const About = () => {
  return (
    <section id="about" className="py-12 md:py-20 px-4 bg-card">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6 md:mb-8 text-foreground">
          About Me
        </h2>
        <div className="space-y-4 text-muted-foreground">
          <p className="text-base sm:text-lg leading-relaxed">
            I'm a passionate full stack developer with a keen eye for design and user experience.
            With several years of experience in web development, I specialize in building
            responsive, accessible, and performant web applications.
          </p>
          <p className="text-base sm:text-lg leading-relaxed">
            My approach combines technical expertise with creative problem-solving to deliver
            solutions that not only meet requirements but exceed expectations. I believe in
            writing clean, maintainable code and creating interfaces that users love.
          </p>
          <p className="text-base sm:text-lg leading-relaxed">
            When I'm not coding, you'll find me exploring new technologies, contributing to
            open-source projects, or sharing knowledge with the developer community.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
