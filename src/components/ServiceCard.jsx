import "./ServiceCard.css";
import c1 from "../assets/c1.png";
import c2 from "../assets/c2.png";
import c3 from "../assets/c3.png";
import c4 from "../assets/c4.png";
import arrow from "../assets/arrow.png";

function ServiceCard() {
  return (
    <section className="service-card-section">
      <div className="service-card-container">

        <div className="service-card">
          <img src={c1} alt="" className="service-card-icon" />

          <h3>
            Custom Manufacturing
            <br />
            Solution
          </h3>

          <button className="service-card-arrow" aria-label="View custom manufacturing">
            <img src={arrow} alt="" />
          </button>
        </div>

        <div className="service-card">
          <img src={c2} alt="" className="service-card-icon" />

          <h3>
            Industrial Automation
            <br />
            And Robotics
          </h3>

          <button className="service-card-arrow" aria-label="View industrial automation">
            <img src={arrow} alt="" />
          </button>
        </div>

        <div className="service-card">
          <img src={c3} alt="" className="service-card-icon" />

          <h3>
            Product Design And
            <br />
            Prototyping
          </h3>

          <button className="service-card-arrow" aria-label="View product design">
            <img src={arrow} alt="" />
          </button>
        </div>

        <div className="service-card">
          <img src={c4} alt="" className="service-card-icon" />

          <h3>
            Equipment Maintenance
            <br />
            Support
          </h3>

          <button className="service-card-arrow" aria-label="View equipment maintenance">
            <img src={arrow} alt="" />
          </button>
        </div>

      </div>
    </section>
  );
}

export default ServiceCard;
