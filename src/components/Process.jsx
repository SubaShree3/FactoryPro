import "./Process.css";
import F1 from "../assets/F1.png";
import Abt from "../assets/abt.png";

function Process() {
  return (
    <section className="process" id="process">
      <div className="process-heading">
        <div className="process-title">
          <div className="process-label">
            <img src={Abt} alt="" />
            <span>OUR PROCESS</span>
          </div>

          <h2>
            Streamlined processes <strong>for</strong>
            <br />
            <strong>optimal efficiency</strong>
          </h2>
        </div>

        <p>
          Our process is designed to maximize efficiency and quality at every stage of production. By integrating advanced technologies and best practices, we ensure seamless workflows.
        </p>
      </div>

      <div className="process-content">
        <div className="process-image">
          <img src={F1} alt="Industrial manufacturing process" />
        </div>

        <div className="process-steps">
          <div className="process-step">
            <span className="process-number">01</span>
            <div className="process-step-text">
              <h3>Understanding Your Needs</h3>
              <p>We begin by thoroughly assessing your requirements and <br></br>
                objectives to develop a tailored approach.</p>
            </div>
          </div>

          <div className="process-step process-step-active">
            <span className="process-number">02</span>
            <div className="process-step-text">
              <h3>Design and Planning</h3>
              <p>Our team collaborates to create detailed project plans, ensuring <br></br>all aspects of the process.</p>
            </div>
          </div>

          <div className="process-step">
            <span className="process-number">03</span>
            <div className="process-step-text">
              <h3>Implementation</h3>
              <p>Utilizing advanced technologies and skilled personnel, we <br></br> execute the project.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Process;