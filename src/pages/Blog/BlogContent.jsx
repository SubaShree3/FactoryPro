import { Link } from "react-router-dom";
import "./BlogContent.css";
import P1 from "../../assets/P1.jpg";
import P2 from "../../assets/P2.png";
import s1 from "../../assets/s1.png";
import s2 from "../../assets/s2.png";
import s3 from "../../assets/s3.png";
import M2 from "../../assets/M2.jpg";
import P8 from "../../assets/P8.png";

function BlogContent() {
  const posts = [
    {
      image: P1,
      title: "Sustainable Practices Reducing Waste in Industrial Production",
    },
    {
      image: P2,
      title: "Advanced Robotics Revolutionizing Industrial Workflows",
    },
    {
      image: s1,
      title: "Top Benefits of the Robotics in Manufacturing",
    },
    {
      image: s2,
      title: "Leveraging Data Analytics for Smarter Production",
    },
    {
      image: s3,
      title: "Reducing Operational Costs Through Automation",
    },
    {
      image: M2,
      title: "The Advantages of Customized Manufacturing Solutions",
    },
  ];

  return (
    <section className="blog-content">
      <div className="blog-grid">
        {posts.map((post, index) => (
          <article className="blog-card" key={index}>
            <img
              src={post.image}
              alt={post.title}
              className="blog-card-image"
            />

            <h3>{post.title}</h3>

            <Link to="/blog" className="blog-read-more">
              Read More
              <img src={P8} alt="" />
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}

export default BlogContent;
