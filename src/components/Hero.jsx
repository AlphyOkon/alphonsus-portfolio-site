
import { FiArrowUpRight, FiDownload } from "react-icons/fi";

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <p className="hero-label">
          <span className="status-dot"></span>
          AVAILABLE FOR OPPORTUNITIES
        </p>

        <h1>
          Hi, I'm <span>Alphonsus</span>
          <br />
          Web Developer
        </h1>

        <p className="hero-description">
          I create modern, responsive and visually engaging
          websites that combine creativity with technology.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="primary-btn">
            View My Work <FiArrowUpRight />
          </a>

          <a href="/resume.pdf" className="secondary-btn" download>
            Download CV <FiDownload />
          </a>
        </div>
      </div>

      <div className="hero-image">
        <div className="image-glow"></div>
        <img
          src="/images/profile.png"
          alt="Alphonsus"
        />
        <div className="image-caption">
          <span>01 / CREATIVE DEVELOPER</span>
        </div>
      </div>
    </section>
  );
}

export default Hero;
