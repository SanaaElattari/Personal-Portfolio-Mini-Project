import { Link } from "react-router-dom";

function Home() {
  return (
    <section className="hero">
      <div className="hero-text">
        <p className="tagline">Computer Science Student | Robotics | Software Development</p>

        <h1>Hi, I’m Sanaa Elattari</h1>

        <p>
          I am a Computer Science student at The George Washington University
          with experience in software development, robotics programming,
          engineering design, and technical leadership.
        </p>

        <div className="hero-buttons">
          <Link to="/projects" className="button">
            View Projects
          </Link>

          <Link to="/contact" className="button secondary">
            Contact Me
          </Link>
        </div>
      </div>

      <div className="avatar">
        <span>SE</span>
      </div>
    </section>
  );
}

export default Home;