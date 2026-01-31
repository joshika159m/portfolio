import "./About.css";

function About() {
  return (
    <div className="about-container">
      <h2 className="about-title">About Me</h2>

      {/* INTRO CARD */}
      <div className="about-card">
        <p>
          👋 Hi, I’m <span>Joshika</span>, a passionate{" "}
          <b>MERN Stack Developer</b> who enjoys building full-stack web
          applications with clean UI and strong backend logic.
        </p>

        <p>
          💻 I work mainly with{" "}
          <b>React.js, Node.js, Express.js, and MongoDB</b>, focusing on
          creating scalable, responsive, and maintainable applications.
        </p>

        <p>
          🧠 I believe in learning by building real projects and continuously
          improving my skills through hands-on practice.
        </p>
      </div>

      {/* EDUCATION */}
      <div className="about-card">
        <h3>🎓 Education & Learning</h3>
        <p>
          I am currently pursuing my studies while actively learning full-stack
          web development. I focus on strengthening my fundamentals in
          JavaScript, backend APIs, and database design through real-world
          projects.
        </p>
      </div>

      {/* STRENGTHS */}
      <div className="about-card">
        <h3>💡 What I’m Good At</h3>
        <ul>
          <li>Building complete MERN applications from scratch</li>
          <li>Creating responsive and user-friendly UIs</li>
          <li>Designing REST APIs and handling backend logic</li>
          <li>Writing clean, readable, and maintainable code</li>
        </ul>
      </div>

      {/* MINDSET */}
      <div className="about-card">
        <h3>🧩 My Developer Mindset</h3>
        <p>
          I approach problems logically, break them into smaller parts, and aim
          to write code that is easy to understand and scale. I value
          consistency, debugging skills, and continuous learning.
        </p>
      </div>

      {/* GOAL */}
      <div className="about-card">
        <h3>🚀 Career Objective</h3>
        <p>
          I am looking for opportunities where I can contribute as a full-stack
          developer, learn from experienced teams, and work on impactful
          real-world products.
        </p>
      </div>

      <div className="resume-buttons">
        <a href="/joshika-resume.pdf" target="_blank" rel="noopener noreferrer">
          <button className="resume-btn view">View Resume</button>
        </a>

        {/* Download Resume */}
        <a href="/joshika-resume.pdf" download="Joe_Resume.pdf">
          <button className="resume-btn download">Download Resume</button>
        </a>
      </div>
    </div>
  );
}

export default About;
