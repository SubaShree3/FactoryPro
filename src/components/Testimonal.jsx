import "./Testimonal.css";
import G1 from "../assets/G1.png";
import G2 from "../assets/G2.jpg";
import G3 from "../assets/G3.png";
import G4 from "../assets/G4.png";
import G5 from "../assets/G5.png";
import G6 from "../assets/G6.png";
import G7 from "../assets/G7.png";
import G8 from "../assets/G8.png";
import G9 from "../assets/G9.png";
import Abt from "../assets/abt.png";

function Testimonal() {
  return (
    <section className="testimonial">

      <div className="testimonial-pattern">
        <img src={Abt} alt="" />
      </div>

      <div className="testimonial-content">
        <div className="testimonial-image">
          <img src={G1} alt="Industrial manufacturing" />
        </div>

        <div className="testimonial-text">

          <div className="testimonial-label">
            <span className="orange-dot"></span>
            OUR CLIENT SAY
          </div>

          <h2>
            What our satisfied clients
            <br />
            <strong>are saying</strong>
          </h2>

          <p className="testimonial-description">
            "The team's attention to detail and commitment to quality
            exceeded our expectations. They delivered on time, and their
            innovative solutions improved our production efficiency by 30%.
            Highly recommended!"
          </p>

          <div className="testimonial-bottom">

            <div className="client-info">
              <img
                className="client-photo"
                src={G2}
                alt="Brooklyn Simmons"
              />

              <div className="client-details">
                <h4>Brooklyn Simmons</h4>
                <span>Homeowner</span>
              </div>
            </div>

            <div className="testimonial-arrows">
              <button type="button" aria-label="Previous testimonial">
                <img src={G3} alt="" />
              </button>

              <button type="button" aria-label="Next testimonial">
                <img src={G4} alt="" />
              </button>
            </div>

          </div>
        </div>
      </div>

      <div className="company-logos">
        <img src={G5} alt="Company logo 1" />
        <img src={G6} alt="Company logo 2" />
        <img src={G7} alt="Company logo 3" />
        <img src={G8} alt="Company logo 4" />
        <img src={G9} alt="Company logo 5" />
      </div>

    </section>
  );
}

export default Testimonal;