import "./About.css";

import M1 from "../assets/M1.jpg";
import M2 from "../assets/M2.jpg";
import M3 from "../assets/M3.png";
import abt from "../assets/abt.png";
import verified from "../assets/verified.png";

function About() {
  return (
    <section className="about" id="about">
      <img
        src={M3}
        alt=""
        className="about-decoration"
        aria-hidden="true"
      />

      <div className="about-container">
        <div className="about-images">
          <img
            src={M1}
            alt="Industrial machinery"
            className="about-image-one"
          />

          <div className="experience">
            <h2>25+</h2>
            <p>
              Year Of
              <br />
              Experience
            </p>
          </div>

          <div className="about-image-two">
            <img src={M2} alt="Factory engineer" />
          </div>
        </div>

        <div className="about-content">
          <div className="about-label">
            <img src={abt} alt="" />
            <span>ABOUT US</span>
          </div>

          <h2 className="about-heading">
            Building quality through
            <br />
            <strong>industrial innovation</strong>
          </h2>

          <p className="about-description">
            At the heart of our operations is a commitment to
            delivering superior products through cutting-edge
            technology and innovative processes.
          </p>

          <div className="about-details">
            <div className="about-feature">
              <img src={verified} alt="" className="verified-icon" />
              <span>Sustainable Manufacturing</span>
            </div>

            <div className="about-feature">
              <img src={verified} alt="" className="verified-icon" />
              <span>Advanced Automation</span>
            </div>

            <div className="about-feature">
              <img src={verified} alt="" className="verified-icon" />
              <span>Efficient Production Processes</span>
            </div>

            <div className="about-feature">
              <img src={verified} alt="" className="verified-icon" />
              <span>Reliable Delivery Services</span>
            </div>
          </div>

          <div className="about-bottom">
            <a href="#services" className="about-button">
              <span>Learn More</span>
              <span className="about-arrow">↗</span>
            </a>

            <div className="rating-card">
              <div className="rating-stars">★★★★★</div>
              <p>15.5K Genuine Rating</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
