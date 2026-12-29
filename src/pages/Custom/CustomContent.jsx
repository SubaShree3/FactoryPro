import React, { useState } from "react";
import "./CustomContent.css";
import phone from "../../assets/phone.png";
import B13 from "../../assets/B13.png";
import C5 from "../../assets/C5.png";
import C6 from "../../assets/C6.jpg";
import C7 from "../../assets/C7.png";
import C8 from "../../assets/C8.png";
import verified from "../../assets/verified.png";
import A1 from "../../assets/A1.png";
import A2 from "../../assets/A2.png";
import A3 from "../../assets/A3.png";
import A4 from "../../assets/A4.png";

function CustomContent() {
  const [activeFAQ, setActiveFAQ] = useState(1);

  const services = [
    "Custom Manufacturing Solution",
    "Industrial Automation And Robotics",
    "Product Design And Prototyping",
    "Equipment Maintenance Support",
    "Research And Development",
  ];

  const features = [
    { image: A1, title: "Enhanced Efficiency" },
    { image: A2, title: "Enhanced Efficiency" },
    { image: A3, title: "Improved Productivity" },
    { image: A4, title: "Advanced Technology" },
  ];

  const strategies = [
    "Needs Assessment",
    "Timeline and Milestones",
    "Feasibility and ROI",
    "Technology Selection",
    "Process Optimization",
    "Scalability Planning",
  ];

  const faqs = [
    {
      question: "What industries do you serve?",
      answer:
        "We serve a wide range of industries with customized manufacturing and automation solutions.",
    },
    {
      question: "How do you ensure product quality?",
      answer:
        "We implement rigorous quality control measures at every stage of production, ensuring consistency and high standards.",
    },
    {
      question: "What sustainability practices do you follow?",
      answer:
        "We focus on reducing waste, improving resource efficiency, and following responsible manufacturing practices.",
    },
    {
      question: "Do you offer customized solutions?",
      answer:
        "Yes, our solutions are tailored to meet each client's specific requirements and business goals.",
    },
    {
      question: "How do you handle safety in the workplace?",
      answer:
        "We follow established safety procedures and provide regular training to maintain a safe working environment.",
    },
  ];

  return (
    <section className="custom-content">
      <div className="custom-layout">
        <aside className="custom-sidebar">

          <div className="services-box">
            <h3>Services Category</h3>

            {services.map((service) => (
              <a href="#" key={service}>
                <span>{service}</span>
                <span>↗</span>
              </a>
            ))}
          </div>

          <div
            className="help-box"
            style={{ backgroundImage: `url(${C6})` }}
          >
            <div className="help-overlay">
              <h3>
                Need <strong>help!</strong>
              </h3>

              <p>
                Got questions or need assistance with your industry needs?
              </p>

              <a href="tel:+1840841256" className="help-contact">
                <img src={phone} alt="Phone" />
                <span>+1 840 841 256</span>
              </a>

              <a href="mailto:info@domain.com" className="help-contact">
                <img src={B13} alt="Email" />
                <span>info@domain.com</span>
              </a>
            </div>
          </div>
        </aside>

        <div className="custom-main">

          <img
            src={C5}
            alt="Robotics manufacturing"
            className="custom-main-image"
          />

          <p>
            Our business coaching services are designed to help entrepreneurs
            and professionals unlock their full potential, overcome challenges,
            and achieve sustainable growth. We provide tailored strategies and
            expert insights to improve leadership skills, enhance team
            performance, and streamline business operations. Whether you’re
            launching a startup or scaling an established business, our coaching
            empowers you to make informed decisions, set clear goals, and drive
            meaningful results. With a focus on both personal development and
            business success, we guide you toward building a thriving,
            purpose-driven enterprise.
          </p>

          <p>
            Through expert guidance, we focus on refining your vision,
            enhancing operations, and unlocking new opportunities for growth.
            With a collaborative approach, we empower you to make confident
            decisions and build a sustainable, thriving business.
          </p>

          <h2>
            Why choose <strong>robotics services</strong>
          </h2>

          <p>
            Through expert guidance, we focus on refining your vision,
            enhancing operations, and unlocking new opportunities for growth.
          </p>

          <div className="custom-features">
            {features.map((feature, index) => (
              <div className="custom-feature" key={index}>
                <img src={feature.image} alt="" />

                <h4>{feature.title}</h4>

                <p>
                  Robotics streamline complex tasks, reducing production time
                  and minimizing downtime, which leads to higher output and
                  faster delivery.
                </p>
              </div>
            ))}
          </div>

          <div className="planning-section">
            <h2>
              Planning &amp; <strong>strategy</strong>
            </h2>

            <p>
              Our Industrial Automation and Robotics planning and strategy
              services focus on designing tailored automation solutions that
              align with your business goals.
            </p>

            <div className="strategy-list">
              {strategies.map((item) => (
                <div className="strategy-item" key={item}>
                  <img src={verified} alt="" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="planning-images">
              <img src={C7} alt="Industrial robotic manufacturing" />
              <img src={C8} alt="Industrial automation equipment" />
            </div>
          </div>

          <div className="faq-section">
            <h2>
              Frequently asked <strong>questions</strong>
            </h2>

            <div className="faq-list">
              {faqs.map((faq, index) => (
                <div
                  className={`faq-item ${
                    activeFAQ === index ? "active" : ""
                  }`}
                  key={index}
                >
                  <button
                    type="button"
                    className="faq-question"
                    onClick={() =>
                      setActiveFAQ(activeFAQ === index ? null : index)
                    }
                    aria-expanded={activeFAQ === index}
                  >
                    <span>{faq.question}</span>
                    <span className="faq-arrow">
                      {activeFAQ === index ? "⌃" : "⌄"}
                    </span>
                  </button>

                  {activeFAQ === index && (
                    <p className="faq-answer">{faq.answer}</p>
                  )}
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default CustomContent;
