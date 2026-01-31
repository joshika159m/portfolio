import "./Projects.css";

const projects = [
  {
    title: "PREPHIRE – Resume Review Platform",
    description:
      "Full-stack platform for secure resume upload, review, and management with role-based access",
    features: [
      "Built full-stack resume review system using React, Node.js, Express, MySQL, REST APIs.",
      "Implemented JWT authentication, role-based access control, secure password hashing, protected routes.",
      "Developed file upload and download with Multer, server storage, audit timestamps.",
      "Optimized admin workflows with server-side pagination, async email notifications, error handling.",
    ],
    tech: "React, Node.js, Express, MySQL, JWT",
    github: "https://github.com/joshika159m/prephire",
  },
  {
    title: "LivePulse – Real-Time Monitoring Dashboard",
    description:
      "Real-time dashboard for tracking device status and events using WebSockets",
    features: [
      "Built a real-time device dashboard with event-driven updates using React.",
      "Modeled device lifecycle states and derived alerts from explicit state transitions.",
      "Managed centralized state for devices, alerts, filters, and operator context.",
      "Integrated WebSocket updates for live UI changes without polling.",
    ],
    tech: "React, JavaScript, WebSockets, Tailwind CSS",
    github: "https://github.com/joshika159m/sensor-test-automation",
  },
  {
    title: "MediCore – Hospital Appointment System",
    description:
      "Java-based system for managing hospital appointments with clean OOP design.",
    features: [
      "Developed a Java-based appointment system using OOP principles.",
      "Implemented booking, canceling, and rescheduling logic with validation and exception handling.",
      "Used file-based persistence for saving and loading users and appointments.",
      "Structured project with layered packages (model, service, persistence) for maintainability.",
    ],
    tech: "Java, Core OOP, File I/O, Collections",
    github: "https://github.com/joshika159m/MediCore_Hospital_Management",
  },
];

function Projects() {
  return (
    <div className="projects-container">
      <h2 className="projects-title">Projects</h2>

      <div className="projects-grid">
        {projects.map((project) => (
          <div key={project.title} className="project-card">
            <h3>{project.title}</h3>

            <p className="desc">{project.description}</p>

            <h4>Key Features</h4>
            <ul>
              {project.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>

            <p className="tech">
              <b>Tech Stack:</b> {project.tech}
            </p>

            {/* GitHub Button */}
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="github-btn"
            >
              View on GitHub
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Projects;
