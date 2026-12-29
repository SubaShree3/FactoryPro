import "./Service.css";
import bg1 from "../assets/bg1.jpg";
import abt from "../assets/abt.png";

function Service() {
  return (
    <section
      className="service"
      style={{ backgroundImage: `url(${bg1})` }}
    >
      <div className="service-overlay"></div>

      <div className="service-content">
        <div className="service-heading">
          <div className="service-label">
            <img src={abt} alt="" />
            <span>SERVICES</span>
          </div>

          <h1>
            Comprehensive solutions
            <br />
            <strong>for industrial excellence</strong>
          </h1>
        </div>

        <p className="service-description">
          We provide a wide range of services tailored to meet the
          unique needs of modern industries. From precision
          manufacturing and advanced automation to custom product design and efficient logistics.
        </p>
      </div>
    </section>
  );
}

export default Service;
