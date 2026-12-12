
import {
  FiMapPin,
  FiMail,
  FiBriefcase,
  FiCode,
  FiPenTool,
  FiBookOpen
} from "react-icons/fi";

function About() {
  return (
    <section className="about section" id="about">

      <div className="about-content">
        <div className="section-heading">
          <span>GET TO KNOW ME</span>
          <h2>About Me</h2>
          <div className="heading-line"></div>
        </div>

        <p className="about-description">
          I'm a creative and dedicated web developer with
          a passion for building clean, functional, and
          visually appealing websites. I enjoy learning
          new technologies, solving problems, and turning
          ideas into reality.
        </p>

        <div className="about-highlights">
          <div>
            <FiCode />
            <span>Clean Code</span>
          </div>

          <div>
            <FiPenTool />
            <span>Creative Design</span>
          </div>

          <div>
            <FiBookOpen />
            <span>Always Learning</span>
          </div>
        </div>
      </div>

      <div className="about-card">
        <div className="info-item">
          <FiMapPin />
          <div>
            <h4>Location</h4>
            <p>United States</p>
          </div>
        </div>

        <div className="info-item">
          <FiMail />
          <div>
            <h4>Email</h4>
            <p>alphonsusok2@gmail.com</p>
          </div>
        </div>

        <div className="info-item">
          <FiBriefcase />
          <div>
            <h4>Freelance</h4>
            <p>Available + Remote</p>
          </div>
        </div>
      </div>

    </section>
  );
}

export default About;
