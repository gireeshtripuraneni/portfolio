import { motion } from "framer-motion";
import profile from "../assets/pp.jpeg";
import "./Hero.css";

const Hero = () => {
  return (
    <section id="hero" className="hero-section">
      <div className="hero-container">
        {/* LEFT CONTENT */}
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1>
            Hi, I’m <span>Gireesh Chowdary</span> 
          </h1>

          <p className="hero-role">
            IoT & Embedded Systems Engineer · AI/ML Enthusiast · Full-Stack Developer
          </p>

          <p className="hero-accent">
            Building intelligent systems where <span>hardware</span> meets{" "}
            <span>AI</span>.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="btn hero-btn-primary">
              View My Work
            </a>
            <a href="#contact" className="btn hero-btn-secondary">
              Contact Me
            </a>
          </div>
        </motion.div>

        {/* RIGHT IMAGE */}
        <motion.div
          className="hero-image"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
        >
          <img src={profile} alt="Gireesh" />
        </motion.div>
      </div>

      {/* SCROLL CUE */}
      <motion.div
        className="scroll-cue"
        initial={{ opacity: 0, y: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
      >
        Scroll to explore ↓
      </motion.div>

    </section>
  );
};

export default Hero;
