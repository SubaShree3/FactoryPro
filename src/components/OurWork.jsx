import "./OurWork.css";
import D1 from "../assets/D1.png";
import D2 from "../assets/D2.png";
import D3 from "../assets/D3.png";
import D4 from "../assets/D4.png";
import Abt from "../assets/abt.png";

function Projects() {
  const projects = [
    {
      image: D1,
      category: "Development",
      title: "Total Quality Management Implementation",
    },
    {
      image: D2,
      category: "Automation",
      title: "Advanced Research In Material Science",
    },
    {
      image: D3,
      category: "Infrastructure",
      title: "Workplace Safety Enhancement Initiative",
    },
    {
      image: D4,
      category: "Infrastructure",
      title: "Robotic Process Automation Deployment",
    },
  ];

  const categories = [
    "All",
    "Automation",
    "Development",
    "Infrastructure",
    "Manufacturing",
    "Sustainability",
  ];

  return (
    <section className="projects" id="projects">
      <div className="projects-heading">
        <div className="projects-title">
          <div className="projects-label">
            <img src={Abt} alt="" />
            <span>OUR WORK</span>
          </div>

          <h2>
            Our successful project
            <br />
            <strong>initiatives</strong>
          </h2>
        </div>

        <p>
          Our successful project initiatives showcase our commitment to
          excellence and innovation across various industries.
        </p>
      </div>

      <div className="projects-categories">
        {categories.map((category, index) => (
          <span
            className={index === 0 ? "project-category active" : "project-category"}
            key={category}
          >
            {category}
          </span>
        ))}
      </div>

      <div className="projects-grid">
        {projects.map((project) => (
          <div className="project-item" key={project.title}>
            <div className="project-image">
              <img src={project.image} alt={project.title} />
              <span>{project.category}</span>
            </div>

            <h3>{project.title}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;