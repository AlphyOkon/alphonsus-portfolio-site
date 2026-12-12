
const skills = [
  {
    name: "HTML5",
    image: "/images/skills/HTML5.png",
    className: "html"
  },
  {
    name: "CSS3",
    image: "/images/skills/CSS3.png",
    className: "css"
  },
  {
    name: "JavaScript",
    image: "/images/skills/JavaScript.png",
    className: "javascript"
  },
  {
    name: "React",
    image: "/images/skills/React.png",
    className: "react"
  },
  {
    name: "Node.js",
    image: "/images/skills/Node.js.png",
    className: "node"
  },
  {
    name: "Next.js",
    image: "/images/skills/Next.js.png",
    className: "next"
  },
  {
    name: "TypeScript",
    image: "/images/skills/TypeScript.png",
    className: "typescript"
  },
  {
    name: "Redux",
    image: "/images/skills/Redux.png",
    className: "redux"
  }
];

function Skills() {
  return (
    <section className="skills section" id="skills">

      <div className="section-heading">
        <span>MY EXPERTISE</span>
        <h2>My Skills</h2>
        <div className="heading-line"></div>
      </div>

      <p className="skills-description">
        Technologies and tools I use to bring digital
        ideas to life.
      </p>

      <div className="skills-marquee">
        <div className="skills-track">
          {[...skills, ...skills].map((skill, index) => (
            <div
              className="skill-slide"
              key={`${skill.name}-${index}`}
              aria-hidden={index >= skills.length}
            >
              <div className={`skill-icon ${skill.className}`}>
                <img src={skill.image} alt={skill.name} />
              </div>

              <h3>{skill.name}</h3>
            </div>
          ))}
        </div>
      </div>

    </section>
  );
}

export default Skills;

