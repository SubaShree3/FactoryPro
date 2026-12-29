import "./History.css";
import abt from "../../assets/abt.png";
import B6 from "../../assets/B6.png";

function History() {
  return (
    <section className="history-section">
      <div className="history-heading">
        <div className="history-title">
          <div className="history-label">
            <img src={abt} alt="" />
            <span>OUR HISTORY</span>
          </div>

          <h2>
            Foundation of excellences
            <br />
            <strong>in industry</strong>
          </h2>
        </div>

        <p className="history-description">
          Built on a legacy of quality and innovation, we have established a
          strong foundation in the industrial sector, consistently delivering
          reliable solutions that drive progress and set industry standards.
        </p>
      </div>

      <div className="history-content">
        <div className="history-timeline">
          <div className="history-year active">
            In 1920 - Planning
          </div>

          <div className="history-year">
            In 1922 - Journey Started
          </div>

          <div className="history-year">
            In 1925 - Journey Progress
          </div>

          <div className="history-year">
            In 1930 - Global Research
          </div>

          <div className="history-year">
            In 1935 - New Milestones
          </div>
        </div>

        <div className="history-details">
          <h3>
            Company <strong>started</strong>
          </h3>

          <p>
            Welcome to Industry, a leading industry innovator with a rich
            history of excellence. With a passion for precision and a
            commitment to quality, we have been empowering industries and
            driving progress.
          </p>

          <ul>
            <li>
              <img src={abt} alt="" />
              <span>Quality Control System</span>
            </li>
            <li>
              <img src={abt} alt="" />
              <span>Advanced Manufacturing</span>
            </li>
          </ul>
        </div>

        <div className="history-image">
          <img src={B6} alt="Our industrial history" />
        </div>
      </div>
    </section>
  );
}

export default History;
