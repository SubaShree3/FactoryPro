import "./Story.css";
import S1 from "../assets/s1.png";
import S2 from "../assets/s2.png";
import S3 from "../assets/s3.png";
import H1 from "../assets/h1.png";
import H2 from "../assets/h2.png";
import H3 from "../assets/h3.png";
import Abt from "../assets/abt.png";

function Story() {
  return (
    <section className="story" id="story">
      <div className="story-top">

        <div className="story-heading">
          <div className="story-label">
            <img src={Abt} alt="" />
            <span>OUR STORY</span>
          </div>

          <h2>
            <span>Transforming industries</span>
            <br />
            <strong>with innovative efficient</strong>
            <br />
            <strong>solutions</strong>
          </h2>
        </div>

        <div className="story-small-images">
          <img src={S1} alt="Industrial workers" />
          <img src={S2} alt="Factory production line" />
        </div>

      </div>

      <div className="story-bottom">

        <img
          className="story-main-image"
          src={S3}
          alt="Factory workers at work"
        />

        <div className="story-content">
          <p>
            We specialize in revolutionizing industries by delivering
            innovative, efficient solutions that enhance productivity
            and streamline processes. Through advanced technologies,
            precision engineering, and sustainable practices.
          </p>

          <div className="story-stats">
            <div>
              <h3>10k+</h3>
              <span>Completed Project</span>
            </div>

            <div>
              <h3>15+</h3>
              <span>Satisfied Customer</span>
            </div>

            <div>
              <h3>10k+</h3>
              <span>Year Of Mastery</span>
            </div>
          </div>

          <div className="story-video">
            <div className="story-avatars">
              <img src={H1} alt="Team member 1" />
              <img src={H2} alt="Team member 2" />
              <img src={H3} alt="Team member 3" />
            </div>

            <button
              className="story-play"
              type="button"
              aria-label="Watch introduction"
            >
              ▶
            </button>

            <span>WATCH INTRO</span>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Story;
