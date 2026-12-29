import "./Industry.css";
import A1 from "../assets/A1.png";
import A2 from "../assets/A2.png";
import A3 from "../assets/A3.png";
import A4 from "../assets/A4.png";
import B1 from "../assets/B1.jpg";
import Abt from "../assets/abt.png";
import P4 from "../assets/P4.png";

function Industry() {
  const services = [
    {
      icon: A1,
      title: "Automation Solutions",
      description:
        "Streamlining processes through cutting-edge technology.",
    },
    {
      icon: A2,
      title: "Quality Control",
      description:
        "Ensuring product excellence through rigorous testing.",
    },
    {
      icon: A3,
      title: "Process Engineering",
      description:
        "Ensuring product excellence through rigorous testing.",
    },
    {
      icon: A4,
      title: "Product Development",
      description:
        "Streamlining processes through cutting-edge technology.",
    },
  ];

  return (
    <section className="industry">
      <div className="industry-content">
        <div className="industry-heading">
          <div className="industry-label">
            <img src={Abt} alt="" />
            <span>WHAT WE DO</span>
          </div>

          <h2>
            Innovative factory and industry
            <br />
            <strong>solutions today</strong>
          </h2>
        </div>

        <div className="industry-grid">
          {services.map((service, index) => (
            <div className="industry-card" key={index}>
              <img
                className="industry-card-icon"
                src={service.icon}
                alt=""
              />

              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          ))}
        </div>

        <p className="industry-footer">
          Let's make something great work together.{" "}
          <span>Get Free Quote</span>
        </p>
      </div>

      <div className="industry-image">
        <img
          className="industry-main-image"
          src={B1}
          alt="Worker using industrial grinding equipment"
        />

        <div className="industry-round-icon">
          <img src={P4} alt="" />
        </div>
      </div>
    </section>
  );
}

export default Industry;
