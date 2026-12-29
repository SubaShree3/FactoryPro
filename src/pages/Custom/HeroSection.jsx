import "./HeroSection.css";
import logo from "../../assets/logo.png";
import phone from "../../assets/phone.png";
import BG from "../../assets/BG.jpg";

function HeroSection() {
  return (
    <section
      className="hero-section"
      style={{ backgroundImage: `url(${BG})` }}
    >
      <div className="hero-overlay"></div>

      <div className="hero-container">

        <header className="hero-navbar">
          <a href="/" className="hero-logo">
            <img src={logo} alt="FactoryPro" />
          </a>

          <nav className="hero-nav">
            <a href="/">Home</a>
            <a href="/about">About Us</a>
            <a href="/services">Services⌄</a>
            <a href="/blog">Blog</a>
            <a href="/projects">Projects</a>
            <a href="/pages">Page⌄</a>
            <a href="/contact">Contact Us</a>
          </nav>

          <a href="tel:+01123456789" className="hero-phone">
            <img src={phone} alt="" />
            +01 123456789
          </a>
        </header>

        <div className="hero-content">
          <h1>
            Custom Manufacturing <strong>Solution</strong>
          </h1>

          <div className="hero-breadcrumb">
            <a href="/">Home</a>
            <span>›</span>
            <a href="/services">Services</a>
            <span>›</span>
            <span>Custom Manufacturing Solution</span>
          </div>
        </div>

      </div>
    </section>
  );
}

export default HeroSection;
