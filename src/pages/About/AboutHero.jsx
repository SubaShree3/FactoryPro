import "./AboutHero.css";
import { Link } from "react-router-dom";

import BG from "../../assets/BG.jpg";
import logo from "../../assets/logo.png";
import phone from "../../assets/phone.png";

function AboutHero() {
  return (
    <section
      className="about-page"
      style={{ backgroundImage: `url(${BG})` }}
    >
      <div className="about-overlay">
        <nav className="about-navbar">
          <Link to="/" className="about-logo">
            <img src={logo} alt="Company logo" />
          </Link>

          <div className="about-nav-links">
            <Link to="/">Home</Link>
            <Link to="/about" className="active">
              About Us
            </Link>

            <div className="about-nav-dropdown">
              <button type="button">
                Services <span className="about-chevron">⌄</span>
              </button>
              <div className="about-dropdown-menu">
                <Link to="/custom">Custom Manufacturing</Link>
              </div>
            </div>

            <Link to="/blog">Blog</Link>
            <Link to="/project">Projects</Link>

            <div className="about-page-dropdown">
              <button type="button">
                Pages <span className="about-page-arrow">⌄</span>
              </button>
              <div className="about-page-menu">
                <Link to="/pricing">Pricing</Link>
                <Link to="/contact">Contact</Link>
              </div>
            </div>

            <Link to="/contact">Contact</Link>
          </div>

          <div className="about-phone">
            <img src={phone} alt="" />
            <span>+01 123456789</span>
          </div>
        </nav>

        <div className="about-banner-content">
          <h1>
            About <strong>Us</strong>
          </h1>

          <div className="about-breadcrumb">
            <Link to="/">Home</Link>
            <span className="breadcrumb-dot">•</span>
            <span>About Us</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutHero;
