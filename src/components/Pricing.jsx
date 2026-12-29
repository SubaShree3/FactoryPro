import "./Pricing.css";
import E1 from "../assets/E1.png";
import E2 from "../assets/E2.png";
import E3 from "../assets/E3.png";
import E4 from "../assets/E4.png";
import E5 from "../assets/E5.png";
import E6 from "../assets/E6.png";
import Abt from "../assets/abt.png";

function Pricing() {
  return (
    <section className="pricing" id="pricing">
      <div className="pricing-heading">
        <div className="pricing-title">
          <div className="pricing-label">
            <img src={Abt} alt="" />
            <span>PRICING PLAN</span>
          </div>

          <h2>
            Transparent pricing for
            <br />
            <strong>every solution</strong>
          </h2>
        </div>

        <p>
          We believe in providing clear and upfront pricing to ensure that you
          understand the value of our services.
        </p>
      </div>

      <div className="pricing-cards">
        <img src={E1} alt="Pricing plan" />
        <img src={E2} alt="Pricing plan" />
        <img src={E3} alt="Pricing plan" />
      </div>

      <div className="pricing-benefits">
        <div className="pricing-benefit">
          <img src={E4} alt="" />
          <span>Get 30 day free trial</span>
        </div>

        <div className="pricing-benefit">
          <img src={E5} alt="" />
          <span>No any hidden fees pay</span>
        </div>

        <div className="pricing-benefit">
          <img src={E6} alt="" />
          <span>You can cancel anytime</span>
        </div>
      </div>
    </section>
  );
}

export default Pricing;