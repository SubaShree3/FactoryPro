import React, { useState } from "react";
import "./QuestionSection.css";
import B12 from "../../assets/B12.jpg";
import phone from "../../assets/phone.png";

const questions = [
  {
    question: "What industries do you serve?",
    answer:
      "We serve manufacturing, automotive, construction, energy, and other industrial sectors.",
  },
  {
    question: "How do you ensure product quality?",
    answer:
      "We implement rigorous quality control measures at every stage of production, ensuring consistency and high standards.",
  },
  {
    question: "What sustainability practices do you follow?",
    answer:
      "We focus on energy efficiency, waste reduction, and responsible resource management.",
  },
  {
    question: "Do you offer customized solutions?",
    answer:
      "Yes, we provide customized industrial solutions based on your project requirements.",
  },
  {
    question: "How do you handle safety in the workplace?",
    answer:
      "We follow strict safety procedures and employee training to maintain a safe workplace.",
  },
];

function QuestionSection() {
  const [activeIndex, setActiveIndex] = useState(1);

  const toggleQuestion = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="questions-section">
      <div className="questions-container">

        <div className="questions-header">

          <div className="questions-heading">
            <span className="questions-label">✺ FAQs</span>

            <h2>
              Frequently asked
              <br />
              <strong>questions</strong>
            </h2>
          </div>

          <a href="#all-questions" className="questions-all-link">
            <span>All FAQs</span>
            <span className="questions-arrow">↗</span>
          </a>

        </div>

        <div className="questions-content">

          <div className="questions-image-wrapper">
            <img
              src={B12}
              alt="Industrial factory"
              className="questions-factory-image"
            />

            <div className="questions-contact">
              <a href="tel:+911234567890">
                <img src={phone} alt="" />
                +91 1234567890
              </a>

              <a href="mailto:info@domainname.com">
                <span className="questions-mail">✉</span>
                info@domainname.com
              </a>
            </div>
          </div>
          
          <div className="questions-accordion" id="all-questions">

            {questions.map((item, index) => (
              <div
                key={index}
                className={`questions-item ${
                  activeIndex === index ? "active" : ""
                }`}
              >
                <button
                  type="button"
                  className="questions-button"
                  onClick={() => toggleQuestion(index)}
                  aria-expanded={activeIndex === index}
                >
                  {item.question}

                  <span className="questions-chevron">⌄</span>
                </button>

                {activeIndex === index && (
                  <div className="questions-answer">
                    <p>{item.answer}</p>
                  </div>
                )}
              </div>
            ))}

          </div>

        </div>
      </div>
    </section>
  );
}

export default QuestionSection;
