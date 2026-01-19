import "./Projects.css";
import project1 from "../assets/project1.png";
import project2 from "../assets/project2.png";
import project3 from "../assets/project3.png";
import project4 from "../assets/project4.png";
import project5 from "../assets/project5.png";
import project6 from "../assets/project6.png";


const projects = [
  {
    title: "French Bakery Daily Sales Analysis",
    description: "...",
    tags: ["Python", "Pandas", "Matplotlib"],
    github: "https://github.com/gireeshtripuraneni/French-Bakery-Daily-Sales-Analysis",
    image: project1,
  },
  {
    title: "Predictive Maintenance of Aircraft Engines",
    description: "...",
    tags: ["Python", "ML", "Time Series"],
    github: "https://github.com/gireeshtripuraneni/PredIctive-Maintenance-of-Aircraft-Engines",
    image: project2,
  },
  {
    title: "Student Mental Health Risk Prediction",
    description: "...",
    tags: ["Python", "ML", "Data Analysis"],
    github: "https://github.com/gireeshtripuraneni/Student-Mental-Health-Risk-Prediction",
    image: project3,
  },
  {
    title: "AI Job Agent",
    description: "...",
    tags: ["Python", "LLMs", "Automation"],
    github: "https://github.com/gireeshtripuraneni/AI-Job-Agent",
    image: project4,
  },
  {
    title: "Pedestrian Anomaly Detection",
    description: "...",
    tags: ["Deep Learning", "YOLOv5", "Computer Vision"],
    github: "https://github.com/gireeshtripuraneni/Pedestrian-Anomaly-Detection",
    image: project5,
  },
  {
    title: "Gireesh Photography Portfolio",
    description: "...",
    tags: ["Photography", "Creative"],
    github: "https://github.com/gireeshtripuraneni/Gireesh-Photography",
    image: project6,
  },
];

const Projects = () => {
  return (
    <section id="projects" className="projects-section">
      <h2 className="projects-title">Projects</h2>

      <p className="projects-subtitle">
        A curated selection of my work across AI/ML, data science, automation,
        and creative projects.
      </p>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <div className="project-card" key={index}>
            <img
              src={project.image}
              alt={project.title}
              className="project-image"
            />

            <div className="project-content">
              <h3>{project.title}</h3>
              <p>{project.description}</p>

              <div className="project-tags">
                {project.tags.map((tag, i) => (
                  <span key={i}>{tag}</span>
                ))}
              </div>

              {/* ✅ PER-PROJECT LINK (CORRECT) */}
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="project-link"
              >
                View on GitHub →
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* ✅ SINGLE FOOTER LINK */}
      <div className="projects-footer">
        <a
          href="https://github.com/gireeshtripuraneni?tab=repositories"
          target="_blank"
          rel="noopener noreferrer"
          className="projects-view-all"
        >
          View all →
        </a>
      </div>
    </section>
  );
};

export default Projects;
