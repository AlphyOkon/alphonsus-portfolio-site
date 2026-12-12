
import "./Contact.css";

function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="contact-main">
        <div className="contact-content">
          <div className="contact-label">
            <span>06</span>
            <span>// CONTACT</span>
            <span className="label-line"></span>
          </div>

          <span className="contact-terminal">
            <span className="terminal-dot"></span>
            AVAILABLE FOR OPPORTUNITIES
          </span>

          <h2>
            Let's build something
            <br />
            <span>interesting.</span>
          </h2>

          <p>
            I'm interested in opportunities involving frontend
            development, full-stack development, creative
            technology, and ambitious software projects.
          </p>
        </div>

        <div className="contact-links">
          <a
            href="https://github.com/AlphyOkon"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-link primary-link"
          >
            <span>Find me on GitHub</span>
            <span className="link-arrow">↗</span>
          </a>

          <a
            href="mailto:alphonsusokon@gmail.com"
            className="contact-link"
          >
            <span>Let's Chat!</span>
            <span className="link-arrow">↗</span>
          </a>

          <span className="contact-small-text">
            <span>01</span> LET'S CONNECT AND CREATE
          </span>
        </div>
      </div>

      <footer className="contact-footer">
        <div className="footer-brand">
          <div className="footer-logo">AO<span>.</span></div>
          <p>Software Developer · Creative Technologist</p>
        </div>

        <div className="footer-links">
          <a
            href="https://github.com/AlphyOkon"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub ↗
          </a>

          <a href="#projects">Portfolio ↗</a>
        </div>

        <span className="copyright">
          © {new Date().getFullYear()} ALPHONSUS OKON
        </span>

        <div className="accent-indicator">
          <span></span>
          SYSTEM ONLINE
        </div>
      </footer>
    </section>
  );
}

export default Contact;


