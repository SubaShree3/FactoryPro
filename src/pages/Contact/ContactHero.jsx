
import React from "react";
import { Link } from "react-router-dom";
import "./ContactHero.css";

import logo from "../../assets/logo.png";
import phone from "../../assets/phone.png";
import BG from "../../assets/BG.jpg";

const ContactHero = () => {
  return (
    <section
      className="contact-hero"
      style={{ backgroundImage: `url(${BG})` }}
    >
      <div className="contact-hero-overlay"></div>

      <div className="contact-hero-container">

        {/* NAVBAR */}
        <header className="contact-navbar">

          <Link to="/" className="contact-logo">
            <img src={logo} alt="FactoryPro Logo" />
          </Link>

          <nav className="contact-nav">

            <Link to="/">Home</Link>

            <Link to="/about">About Us</Link>

            {/* SERVICES DROPDOWN */}
            <div className="contact-dropdown">

              <button type="button" className="contact-dropdown-btn">
                Services
                <span>⌄</span>
              </button>

              <div className="contact-dropdown-menu">
                <Link to="/custom">
                  Custom Manufacturing Solution
                </Link>
              </div>

            </div>

            <Link to="/blog">Blog</Link>

            <Link to="/project">Projects</Link>

            {/* PAGE DROPDOWN */}
            <div className="contact-dropdown">

              <button type="button" className="contact-dropdown-btn">
                Page
                <span>⌄</span>
              </button>

              <div className="contact-dropdown-menu">
                <Link to="/pricing">
                  Pricing Plan
                </Link>
              </div>

            </div>

            <Link to="/contact" className="contact-active">
              Contact Us
            </Link>

          </nav>

          {/* PHONE */}
          <a href="tel:+01123456789" className="contact-phone">
            <img src={phone} alt="Phone" />
            <span>+01 12345 6789</span>
          </a>

        </header>

        {/* HERO CONTENT */}
        <div className="contact-hero-content">

          <h1>
            Contact <strong>Us</strong>
          </h1>

          <div className="contact-breadcrumb">
            <Link to="/">Home</Link>
            <span>›</span>
            <span>Contact Us</span>
          </div>

        </div>

      </div>
    </section>
  );
};

export default ContactHero;
