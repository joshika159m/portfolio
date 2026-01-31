import "./Skills.css";

const skills = [
  {
    name: "React.js",
    topics: ["Components", "Hooks", "State & Props", "React Router", "API Integration"],
  },
  {
    name: "Node.js",
    topics: ["Event Loop", "File System", "REST APIs", "Middleware"],
  },
  {
    name: "Express.js",
    topics: ["Routing", "Middleware", "JWT Auth", "Error Handling"],
  },
  {
    name: "MongoDB (Mongoose)",
    topics: ["Schemas", "Models", "CRUD", "Relations", "Aggregation"],
  },
  {
    name: "HTML",
    topics: ["Semantic Tags", "Forms", "Accessibility"],
  },
  {
    name: "CSS",
    topics: ["Flexbox", "Grid", "Animations", "Responsive Design"],
  },
  {
    name: "Bootstrap",
    topics: ["Grid System", "Components", "Utilities"],
  },
  {
    name: "Java",
    topics: ["OOP", "Collections", "Exception Handling"],
  },
  {
    name: "Python",
    topics: ["Basics", "Functions", "File Handling"],
  },
  {
    name: "C",
    topics: ["Pointers", "Structures", "Memory Management"],
  },
];

function Skills() {
  return (
    <div className="skills-container">
      <h2 className="skills-title">My Skills</h2>

      <div className="skills-grid">
        {skills.map((skill, index) => (
          <div
            key={skill.name}
            className="skill-card"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <h3>{skill.name}</h3>

            <ul className="topics">
              {skill.topics.map((topic) => (
                <li key={topic}>{topic}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Skills;
