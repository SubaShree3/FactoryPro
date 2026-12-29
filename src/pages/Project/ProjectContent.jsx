import React, { useState } from "react";
import "./ProjectContent.css";
import D1 from "../../assets/D1.png";
import D2 from "../../assets/D2.png";
import D3 from "../../assets/D3.png";
import D4 from "../../assets/D4.png";
import B1 from "../../assets/B1.jpg";
import B5 from "../../assets/B5.png";

function ProjectContent() {
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = [
    "All",
    "Automation",
    "Development",
    "Infrastructure",
    "Manufacturing",
    "Sustainability",
  ];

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
    {
      image: B1,
      category: "Development",
      title: "Innovative Manufacturing Solutions",
    },
    {
      image: B5,
      category: "Manufacturing",
      title: "Improving Industrial Production Efficiency",
    },
  ];

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter(
          (project) => project.category === activeCategory
        );

  return (
    <section className="project-content">
      <div className="project-content-container">

        {/* Category Filter */}
        <div className="project-filters">
          {categories.map((category, index) => (
            <React.Fragment key={category}>
              <button
                type="button"
                className={
                  activeCategory === category ? "selected" : ""
                }
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>

              {index !== categories.length - 1 && (
                <span className="filter-divider">/</span>
              )}
            </React.Fragment>
          ))}
        </div>

        <div className="project-cards">
          {filteredProjects.map((project, index) => (
            <div className="project-card" key={index}>
              <div className="project-image">
                <img src={project.image} alt={project.title} />
                <span className="project-category">
                  {project.category}
                </span>
              </div>

              <h3>{project.title}</h3>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default ProjectContent;
