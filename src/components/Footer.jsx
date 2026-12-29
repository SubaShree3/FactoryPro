
import "./Footer.css";
import { Link } from "react-router-dom";

import P4 from "../assets/P4.png";
import P5 from "../assets/P5.png";
import P6 from "../assets/P6.png";
import P7 from "../assets/P7.png";
import logo from "../assets/logo.png";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">

        {/* TOP SECTION */}
        <div className="footer-top">
          <div>
            <h2>Ready to work with us?</h2>
            <p>
              Join us to experience cutting-edge industrial solutions
              that drive innovation, lasting success.
            </p>
          </div>

          <Link
            to="/contact"
            className="footer-round-button"
            aria-label="Contact us"
          >
            <img src={P4} alt="" />
          </Link>
        </div>

        <div className="footer-divider"></div>

        {/* FOOTER CONTENT */}
        <div className="footer-content">

          {/* ABOUT */}
          <div className="footer-about">
            <img
              src={logo}
              alt="FactoryPro"
              className="footer-logo"
            />

            <p>
              We are committed to providing
              <br />
              personalized industrial solutions.
            </p>

            <div className="footer-socials">
              <a href="#contact" aria-label="Social media 2">
                <img src={P5} alt="" />
              </a>

              <a href="#contact" aria-label="Social media 3">
                <img src={P6} alt="" />
              </a>

              <a href="#contact" aria-label="Social media 4">
                <img src={P7} alt="" />
              </a>
            </div>
          </div>

          {/* QUICK LINKS */}
          <div className="footer-column">
            <h3>Quick Links</h3>

            <Link to="/">Home</Link>
            <Link to="/about">About Us</Link>
            <Link to="/blog">Blog</Link>
            <Link to="/custom">Services</Link>
          </div>

          {/* SECURITY */}
          <div className="footer-column">
            <h3>Security</h3>

            <Link to="/terms">Term &amp; Condition</Link>
            <Link to="/privacy">Privacy Policy</Link>
            <Link to="/help">Help</Link>
            <Link to="/contact">Contact Us</Link>
          </div>

          {/* CONTACT */}
          <div className="footer-column footer-contact">
            <h3>Contact</h3>

            <a href="tel:+91123456789">
              +91 123456789
            </a>

            <a href="mailto:info@domainname.com">
              info@domainname.com
            </a>

            <p>520, West Valley, Amin and minim</p>
          </div>

        </div>

        <div className="footer-divider footer-bottom-divider"></div>

        {/* COPYRIGHT */}
        <p className="footer-copyright">
          Copyright © 2024 All Rights Reserved.
        </p>

      </div>
    </footer>
  );
}

export default Footer;
