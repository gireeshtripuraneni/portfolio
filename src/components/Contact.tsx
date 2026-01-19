import "./Contact.css";

const Contact = () => {
  return (
    <section id="contact" className="contact-section">
      <div className="contact-container">
        <h2>Get In Touch</h2>

        <p className="contact-text">
          Interested in collaborating, hiring, or just having a technical
          discussion? Feel free to reach out, I’m always open to meaningful
          conversations.
        </p>

        <div className="contact-links">
          <a
            href="mailto:gireeshtripuraneni@gmail.com"
            className="contact-card"
          >
            <span className="contact-label">Email</span>
            <span className="contact-value">
              gireeshtripuraneni@gmail.com
            </span>
          </a>

          <a
            href="https://www.linkedin.com/in/gireesh-chowdary-t-54184b21b/"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-card"
          >
            <span className="contact-label">LinkedIn</span>
            <span className="contact-value">linkedin.com/in/gireesh</span>
          </a>

          <a
            href="https://github.com/gireeshtripuraneni"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-card"
          >
            <span className="contact-label">GitHub</span>
            <span className="contact-value">github.com/gireeshtripuraneni</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
