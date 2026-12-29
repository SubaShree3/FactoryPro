import "./Home.css";
import { Link } from "react-router-dom";
import logo from "../assets/logo.png";
import phone from "../assets/phone.png";
import background from "../assets/background.jpg";
import arrow from "../assets/arrow.png";
import verified from "../assets/verified.png";

function Home() {
  return (
    <section
      className="home"
      id="home"
      style={{ backgroundImage: `url(${background})` }}
    >
      <div className="home-overlay">
        <nav className="navbar">
          
          <div className="navbar-logo">
            <img
              src={logo}
              alt="FactoryPro Logo"
              style={{
                display: "block",
                background: "transparent",
              }}
            />
          </div>

          {/* Navigation Links */}
          <div className="navbar-links">
            <a href="#home" className="active">
              Home
            </a>

            <Link to="/about">About Us</Link>

            {/* Services Dropdown */}
            <div className="nav-dropdown">
              <button type="button" className="nav-service">
                Services
                <span className="nav-chevron">⌄</span>
              </button>

              <div className="dropdown-menu">
                <Link to="/custom">
                  Custom Manufacturing Solution
                </Link>
              </div>
            </div>

            <Link to="/blog">Blog</Link>

            <Link to="/project">Projects</Link>

            {/* Page Dropdown */}
            <div className="nav-dropdown">
              <button type="button" className="nav-service">
                Page
                <span className="nav-chevron">⌄</span>
              </button>

              <div className="dropdown-menu">
                <Link to="/pricing">Pricing Plan</Link>
              </div>
            </div>

            <Link to="/contact">Contact Us</Link>
          </div>

          {/* Phone */}
          <div className="navbar-phone">
            <img src={phone} alt="Phone" />
            <span>+01 123456789</span>
          </div>
        </nav>

        {/* Hero Content */}
        <div className="home-content">
          <h1>
            Excellence innovating
            <br />
            <strong>industry for today</strong>
          </h1>

          <p>
            At the heart of our operations is a commitment to delivering
            superior products through cutting-edge technology and innovative
            processes.
          </p>

          <Link to="/about" className="home-button">
            <span>Explore More</span>

            <span className="button-arrow">
              <img src={arrow} alt="" />
            </span>
          </Link>
        </div>

        {/* Features */}
        <div className="home-features">
          <div className="feature-item">
            <img src={verified} alt="" />
            <span>Advanced Manufacturing Solutions</span>
          </div>

          <div className="feature-item">
            <img src={verified} alt="" />
            <span>Quality Assurance Systems</span>
          </div>

          <div className="feature-item">
            <img src={verified} alt="" />
            <span>State-of-the-Art Technology</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Home;
