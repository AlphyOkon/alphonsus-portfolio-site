
import { Link } from "react-router-dom";

const projects = [
  {
    id: "project-one",
    title: "Weblyst Movies",
    category: "WEB DEVELOPMENT",
    description:
      "A movie discovery platform built with React, featuring movie search and dynamic movie information.",
    image: "/images/projects/weblyst-movies.png",
    imageAlt: "Weblyst Movies website preview",
    technologies: ["React", "Vite", "OMDb API"],
    liveUrl: "https://weblyst-movies-pxkenpmlu-alphonsus1.vercel.app/",
  },
  {
    id: "project-two",
    title: "Ultra Verse NFT World",
    category: "NFT DEVELOPMENT",
    description:
      "An NFT Marketplace Landing Page or NFT Marketplace UI Design.",
    image: "/images/projects/ultranftworld.png",
    imageAlt: "Ultra Verse NFT World preview",
    technologies: ["HTML", "CSS", "NFT Gallery/Grid"],
    liveUrl: "https://alphy-internship-pt3e7yu5u-alphonsus1.vercel.app/",
  },
  {
    id: "project-three",
    title: "Website Template",
    category: "FRONTEND DEVELOPMENT",
    description:
      "A clean and responsive website template designed for developers, freelancers, and creative professionals to showcase their work, skills, and services with confidence.",
    image: "/images/projects/websitetemplate.png",
    imageAlt: "Professional Portfolio website preview",
    technologies: ["HTML", "CSS", "JavaScript"],
    liveUrl: "https://webflow-template-site.vercel.app/",
  },
];

function Projects() {
  return (
    <section className="projects section" id="projects">
      <div className="section-heading">
        <span>MY RECENT WORK</span>
        <h2>My Projects</h2>
        <div className="heading-line"></div>
      </div>

      <p className="projects-description">
        Explore some of my recent work and creative projects.
      </p>

      <div className="projects-marquee">
        <div className="projects-track">
          {[0, 1].map((group) => (
            <div
              className="projects-group"
              key={group}
              aria-hidden={group === 1}
            >
              {projects.map((project, index) => {
                const cardContent = (
                  <>
                    <div className="project-preview">
                      <img
                        src={project.image}
                        alt={project.imageAlt}
                      />

                      <div className="preview-overlay">
                        <span>VIEW PROJECT ↗</span>
                      </div>

                      <span className="preview-number">
                        0{index + 1}
                      </span>
                    </div>

                    <div className="project-info">
                      <span className="project-category">
                        {project.category}
                      </span>

                      <h3>{project.title}</h3>

                      <p>{project.description}</p>

                      <div className="project-tech">
                        {project.technologies.map((tech) => (
                          <span key={tech}>{tech}</span>
                        ))}
                      </div>

                      <span className="project-link">
                        Explore Project ↗
                      </span>
                    </div>
                  </>
                );

                return project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    className="project-card"
                    key={project.id}
                    target="_blank"
                    rel="noopener noreferrer"
                    tabIndex={group === 1 ? -1 : undefined}
                  >
                    {cardContent}
                  </a>
                ) : (
                  <Link
                    to={`/projects/${project.id}`}
                    className="project-card"
                    key={project.id}
                    tabIndex={group === 1 ? -1 : undefined}
                  >
                    {cardContent}
                  </Link>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
