
import { Link } from "react-router-dom";
import "./ProjectHero.css";
import logo from "../../assets/logo.png";
import phone from "../../assets/phone.png";
import BG from "../../assets/BG.jpg";

function ProjectHero() {
  return (
    <section
      className="project-hero"
      style={{ backgroundImage: `url(${BG})` }}
    >
      <div className="project-hero-overlay"></div>

      <div className="project-hero-container">
        <header className="project-navbar">
          <Link to="/" className="project-logo">
            <img src={logo} alt="FactoryPro" />
          </Link>

          <nav className="project-nav">
            <Link to="/">Home</Link>
            <Link to="/about">About Us</Link>
            <Link to="/custom">Services⌄</Link>
            <Link to="/blog">Blog</Link>
            <Link to="/project" className="project-active">
              Projects
            </Link>
            <Link to="/pages">Page⌄</Link>
            <Link to="/contact">Contact Us</Link>
          </nav>

          <a href="tel:+01123456789" className="project-phone">
            <img src={phone} alt="" />
            <span>+01 123456789</span>
          </a>
        </header>

        <div className="project-hero-content">
          <h1>Our Project</h1>

          <div className="project-breadcrumb">
            <Link to="/">Home</Link>
            <span>›</span>
            <span>Projects</span>
          </div>
        </div>

      </div>
    </section>
  );
}

export default ProjectHero;
