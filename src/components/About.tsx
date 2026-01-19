import "./About.css";
import aboutImg from "../assets/about.png";

const skills = [
  "React",
  "TypeScript",
  "Python",
  "TensorFlow",
  "YOLO",
  "IoT",
  "Blockchain",
];

const About = () => {
  return (
    <section id="about" className="about-section">
      <div className="about-container">
        {/* LEFT IMAGE */}
        <div className="about-image">
          <img src={aboutImg} alt="Gireesh profile" />
        </div>

        {/* RIGHT CONTENT */}
        <div className="about-content">
          <h2>About Me</h2>

          <p>
            I'm a passionate{" "}
            <span className="highlight">
              IoT & Embedded Systems Engineer
            </span>{" "}
            and <span className="highlight">AI/ML</span> Systems Engineer focused on
            building intelligent, real-world systems that combine hardware,
            software, and data.
          </p>

          <p>
            My work spans{" "}
            <span className="highlight">
              deep learning, computer vision, full-stack development
            </span>
            , and <span className="highlight">IoT-based architectures</span>. I
            care about clean design, scalable systems, and solving problems that
            actually matter.
          </p>

          {/* SKILLS (THIS WAS MISSING — NOW FIXED) */}
          <div className="about-skills">
            {skills.map((skill) => (
              <span key={skill} className="skill-pill">
                {skill}
              </span>
            ))}
          </div>

          {/* ACTION BUTTONS */}
          <div className="about-buttons">
            <a
              href="https://drive.google.com/file/d/17NcLTXIn5lzabj_A9jdtZ0H-lTh4SSyi/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="btn primary"
            >
              Download Resume
            </a>

            <a
              href="https://drive.google.com/file/d/1luLD5zFLCNidU8dD9uXcHf-9KbbOhHyv/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="btn outline"
            >
              Download CV
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
