import "./Blog.css";
import P1 from "../assets/P1.jpg";
import P2 from "../assets/P2.png";
import abt from "../assets/abt.png";

function Blog() {
  const blogs = [
    {
      image: P1,
      alt: "Industrial production",
      title: "Sustainable Practices Reducing Waste in Industrial Production",
    },
    {
      image: P2,
      alt: "Industrial robotics",
      title: "Advanced Robotics Revolutionizing Industrial Workflows",
    },
  ];

  return (
    <section className="blog">
      <div className="blog-heading">
        <div className="blog-title">
          <div className="blog-label">
            <img src={abt} alt="" />
            <span>LATEST BLOG</span>
          </div>

          <h2>
            Insights from our
            <br />
            <strong>latest blogs</strong>
          </h2>
        </div>

        <p>
          Stay updated with the latest trends, innovations, and expert
          insights in the manufacturing and industrial sectors.
        </p>
      </div>

      <div className="blog-list">
        {blogs.map((blog) => (
          <article className="blog-card" key={blog.title}>
            <img
              src={blog.image}
              alt={blog.alt}
              className="blog-image"
            />

            <div className="blog-info">
              <h3>{blog.title}</h3>
              <button type="button" aria-label={`Read ${blog.title}`}>
                ↗
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Blog;
