function Projects() {
    const projects = [
      {
        title: "Full-Stack Women's Soccer Comparison App",
        description:
          "Designed a full-stack app that allows users to compare international women’s soccer players using data visualization and a Flask API.",
        link: "https://hersportscomp.up.railway.app/",
      },
      {
        title: "PID Control System for Competitive Robotics",
        description:
          "Developed and tuned a PID control algorithm in C++ to improve motor response, motion accuracy, and robot stability.",
        link: "#",
      },
      {
        title: "Banking System",
        description:
          "Built a modular object-oriented banking system in Java supporting multiple users, transaction types, stacks, and queues.",
        link: "#",
      },
    ];
  
    return (
      <section>
        <h1>Projects</h1>
  
        <p className="section-intro">
          Here are a few projects that show my experience with software
          development, robotics, and problem solving.
        </p>
  
        <div className="project-grid">
          {projects.map((project, index) => (
            <div className="card" key={index}>
              <h2>{project.title}</h2>
              <p>{project.description}</p>
  
              <a className="small-button" href={project.link}>
                View More
              </a>
            </div>
          ))}
        </div>
      </section>
    );
  }
  
  export default Projects;