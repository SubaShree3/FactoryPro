import "./Approach.css";
import BG from "../../assets/bg1.jpg";
import abt from "../../assets/abt.png";

function Approach() {
  return (
    <section
      className="approach"
      style={{ backgroundImage: `url(${BG})` }}
    >
      <div className="approach-overlay">
        <div className="approach-container">
          <div className="approach-left">
            <div className="approach-label">
              <img src={abt} alt="" />
              <span>OUR APPROACH</span>
            </div>

            <h2>
              Empowering sustainable
              <br />
              <strong>growth in industry</strong>
            </h2>
          </div>

          <p className="approach-description">
            We provide a wide range of services tailored to meet the unique
            needs of modern industries. From precision manufacturing and
            advanced automation to custom product design and efficient
            logistics.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Approach;
