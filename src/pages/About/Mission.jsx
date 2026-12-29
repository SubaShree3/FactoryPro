import "./Mission.css";
import abt from "../../assets/abt.png";
import B2 from "../../assets/B2.png";
import B3 from "../../assets/B3.png";
import B4 from "../../assets/B4.png";
import B5 from "../../assets/B5.png";

function Mission() {
  return (
    <section className="mission-section">
      <div className="mission-card">
        <div className="mission-tabs">
          <div className="mission-tab active">
            <img src={B2} alt="" />
            <span>Our Mission</span>
          </div>

          <div className="mission-tab">
            <img src={B3} alt="" />
            <span>Our Vision</span>
          </div>

          <div className="mission-tab">
            <img src={B4} alt="" />
            <span>Our Value</span>
          </div>
        </div>

        <div className="mission-content">
          <div className="mission-text">
            <p>
              Our mission is to transform the factory and industry sectors
              through sustainable practices, innovation, and advanced
              technology, fostering growth that benefits both business and
              the environment.
            </p>

            <ul>
              <li>
                <img src={abt} alt="" />
                <span>Sustainable Manufacturing Practices</span>
              </li>
              <li>
                <img src={abt} alt="" />
                <span>Advanced Technology Integration</span>
              </li>
              <li>
                <img src={abt} alt="" />
                <span>Community and Environmental Responsibility</span>
              </li>
              <li>
                <img src={abt} alt="" />
                <span>Innovation-Driven Growth</span>
              </li>
            </ul>
          </div>

          <div className="mission-image">
            <img src={B5} alt="Industrial manufacturing" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Mission;
