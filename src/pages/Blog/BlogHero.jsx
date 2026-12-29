
import { Link } from "react-router-dom";
import "./BlogHero.css";

import logo from "../../assets/logo.png";
import phone from "../../assets/phone.png";
import BG from "../../assets/BG.jpg";

function BlogHero() {
  return (
    <section
      className="blog-hero"
      style={{ backgroundImage: `url(${BG})` }}
    >
      <div className="blog-hero-overlay"></div>

      <div className="blog-hero-container">

        {/* NAVBAR */}
        <header className="blog-navbar">

          <Link to="/" className="blog-logo">
            <img src={logo} alt="FactoryPro" />
          </Link>

          <nav className="blog-nav">

            <Link to="/">Home</Link>

            <Link to="/about">About Us</Link>

            {/* SERVICES DROPDOWN */}
            <div className="blog-dropdown">

              <button type="button" className="blog-dropdown-btn">
                Services
                <span>⌄</span>
              </button>

              <div className="blog-dropdown-menu">
                <Link to="/custom">
                  Custom Manufacturing Solution
                </Link>
              </div>

            </div>

            <Link to="/blog" className="blog-active">
              Blog
            </Link>

            <Link to="/project">Projects</Link>

            {/* PAGE DROPDOWN */}
            <div className="blog-dropdown">

              <button type="button" className="blog-dropdown-btn">
                Page
                <span>⌄</span>
              </button>

              <div className="blog-dropdown-menu">
                <Link to="/pricing">
                  Pricing Plan
                </Link>
              </div>

            </div>

            <Link to="/contact">Contact Us</Link>

          </nav>

          {/* PHONE */}
          <a href="tel:+01123456789" className="blog-phone">
            <img src={phone} alt="Phone" />
            <span>+01 123456789</span>
          </a>

        </header>

        {/* HERO CONTENT */}
        <div className="blog-hero-content">

          <h1>Latest Post</h1>

          <div className="blog-breadcrumb">
            <Link to="/">Home</Link>
            <span>›</span>
            <span>Blog</span>
          </div>

        </div>

      </div>
    </section>
  );
}

export default BlogHero;
