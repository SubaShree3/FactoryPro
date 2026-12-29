
import "./Strength.css";
import abt from "../../assets/abt.png";
import A1 from "../../assets/A1.png";
import A2 from "../../assets/A2.png";
import A3 from "../../assets/A3.png";
import B7 from "../../assets/B7.jpg";

function Strength() {
  return (
    <section className="strength-section">
      <div className="strength-heading">
        <div className="strength-title">

          <div className="strength-label">
            <img src={abt} alt="" />
            <span>OUR KEY FEATURE</span>
          </div>

          <h2>
            Core strengths in
            <br />
            <strong>industrial innovation</strong>
          </h2>
        </div>

        <p className="strength-description">
          Our expertise in industrial innovation combines advanced
          technology, sustainable practices, and a skilled workforce
          to deliver efficient, future-ready solutions that drive
          industry progress.
        </p>
      </div>

      <div className="strength-grid">
        <div className="strength-card">
          <img src={A1} alt="Advanced technology" />
          <h3>Advanced Technology Integration</h3>
          <p>
            We integrate cutting-edge technologies into every aspect
            of our operations, enhancing efficiency, precision, and
            innovation to deliver superior industrial solutions.
          </p>
        </div>

        <div className="strength-card">
          <img src={A3} alt="Quality standards" />
          <h3>Uncompromising Quality Standards</h3>
          <p>
            We uphold the highest quality standards across all
            processes, ensuring consistency, reliability, and
            excellence in every product and service we deliver.
          </p>
        </div>

        <div className="strength-card">
          <img src={A2} alt="Industrial research" />
          <h3>Continuous Innovation and R&amp;D</h3>
          <p>
            We prioritize ongoing research and development to drive
            continuous innovation, stay ahead of industry trends,
            and create advanced solutions that meet evolving
            market demands.
          </p>
        </div>

        <div className="strength-photo">
          <img src={B7} alt="Industrial manufacturing" />
        </div>
      </div>
    </section>
  );
}

export default Strength;
