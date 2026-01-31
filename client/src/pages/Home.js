import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  return (
    <div className="home-container">
      {/* HERO SECTION */}
      <section className="hero">
        <h1>
          Hi, I’m <span>Joshika </span> 👋
        </h1>

        <h2>MERN Stack Developer</h2>

        <p>
          I build scalable, responsive, and user-friendly web applications using
          React, Node.js, Express, and MongoDB.
        </p>

        <div className="hero-buttons">
          <Link to="/projects" className="btn primary">
            View Projects
          </Link>
          <Link to="/contact" className="btn secondary">
            Contact Me
          </Link>
        </div>
      </section>

      {/* QUICK SKILLS */}
      <section className="skills-preview">
        <div>React</div>
        <div>Node</div>
        <div>Express</div>
        <div>MongoDB</div>
        <div>Java</div>
        <div>Python</div>
      </section>

      {/* VALUE SECTION */}
      <section className="value">
        <h3>What I Bring</h3>
        <p>
          I focus on clean code, real-world problem solving, and building
          complete full-stack solutions — from UI to database.
        </p>
      </section>
    </div>
  );
}

export default Home;
