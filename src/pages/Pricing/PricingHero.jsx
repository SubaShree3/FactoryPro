import { Link } from "react-router-dom";
import "./PricingHero.css";
import logo from "../../assets/logo.png";
import phone from "../../assets/phone.png";
import BG from "../../assets/BG.jpg";

function PricingHero() {
  return (
    <section
      className="pricing-hero"
      style={{ backgroundImage: `url(${BG})` }}
    >
      <div className="pricing-hero-overlay"></div>

      <div className="pricing-hero-container">

        <header className="pricing-navbar">
          <Link to="/" className="pricing-logo">
            <img src={logo} alt="FactoryPro" />
          </Link>

          <nav className="pricing-nav">
            <Link to="/">Home</Link>
            <Link to="/about">About Us</Link>
            <Link to="/custom">Services⌄</Link>
            <Link to="/blog">Blog</Link>
            <Link to="/project">Projects</Link>

            <Link to="/pricing" className="pricing-active">
              Page⌄
            </Link>

            <Link to="/contact">Contact Us</Link>
          </nav>

          <a href="tel:+01123456789" className="pricing-phone">
            <img src={phone} alt="Phone" />
            <span>+01 123456789</span>
          </a>
        </header>

        <div className="pricing-hero-content">
          <h1>
            Pricing <strong>plan</strong>
          </h1>

          <div className="pricing-breadcrumb">
            <Link to="/">Home</Link>
            <span>›</span>
            <span>Pricing</span>
          </div>
        </div>

      </div>
    </section>
  );
}

export default PricingHero;
