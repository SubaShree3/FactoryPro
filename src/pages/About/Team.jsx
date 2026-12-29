import "./Team.css";
import B8 from "../../assets/B8.jpg";
import B9 from "../../assets/B9.jpg";
import B10 from "../../assets/B10.jpg";
import B11 from "../../assets/B11.jpg";
import abt from "../../assets/abt.png";
import p3 from "../../assets/p3.png";

function Team() {
  const members = [
    {
      image: B8,
      name: "Ronald Richards",
      role: "Manufacturing Executive",
    },
    {
      image: B9,
      name: "Brooklyn Simmons",
      role: "Industrial Engineer",
    },
    {
      image: B10,
      name: "Cameron Williamson",
      role: "Production Supervisor",
    },
    {
      image: B11,
      name: "Team Member",
      role: "Industrial Specialist",
    },
  ];

  return (
    <section className="team-section">
      <div className="team-container">
        <div className="team-heading">
          <div className="team-title">
            <span className="team-label">
              <img src={abt} alt="" />
              OUR TEAM
            </span>

            <h2>
              Core strengths in
              <br />
              <strong>industrial innovation</strong>
            </h2>
          </div>

          <button
            className="team-button"
            onClick={() => {
              document
                .getElementById("team-members")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            All Member
            <span className="team-button-icon">
              <img src={p3} alt="" />
            </span>
          </button>
        </div>

        <div className="team-grid" id="team-members">
          {members.map((member) => (
            <article className="team-card" key={member.name}>
              <div className="team-image">
                <img src={member.image} alt={member.name} />
              </div>

              <h3>{member.name}</h3>
              <p>{member.role}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Team;