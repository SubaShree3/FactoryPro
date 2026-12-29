
import React from "react";
import "./ContactContent.css";

import L1 from "../../assets/L1.png";
import L2 from "../../assets/L2.png";
import L3 from "../../assets/L3.png";
import M4 from "../../assets/M3.png";

const ContactContent = () => {
  return (
    <section className="contact-content-section">

      {/* Factory Background */}
      <div
        className="contact-bg-image"
        style={{ backgroundImage: `url(${M4})` }}
      ></div>

      <div className="contact-main-container">

        {/* LEFT CONTENT */}
        <div className="contact-details">

          <div className="contact-small-title">
            <span>✿</span> CONTACT US
          </div>

          <h2>
            Get in touch <strong>with us</strong>
          </h2>

          <p className="contact-intro">
            Reach out for any inquiries, support, or to discuss how we can
            meet your industrial needs.
          </p>

          <div className="contact-details-list">

            <div className="contact-detail-item">
              <div className="contact-detail-icon">
                <img src={L1} alt="Phone" />
              </div>

              <div className="contact-detail-text">
                <h4>Contact</h4>
                <p>+1.809120.670</p>
              </div>
            </div>

            <div className="contact-detail-item">
              <div className="contact-detail-icon">
                <img src={L2} alt="Email" />
              </div>

              <div className="contact-detail-text">
                <h4>E-mail</h4>
                <p>info@domainname.com</p>
              </div>
            </div>

            <div className="contact-detail-item">
              <div className="contact-detail-icon">
                <img src={L3} alt="Location" />
              </div>

              <div className="contact-detail-text">
                <h4>Our Address</h4>
                <p>
                  37 San Juan Lane Graaf Florisstraat 22A, 3021 CH
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* RIGHT CONTACT FORM */}
        <div className="contact-form-card">

          <h2>
            Contact <strong>me</strong>
          </h2>

          <form onSubmit={(e) => e.preventDefault()}>

            <div className="contact-input-row">
              <input
                type="text"
                placeholder="Enter first name"
                required
              />

              <input
                type="text"
                placeholder="Enter last name"
                required
              />
            </div>

            <input
              type="email"
              placeholder="Enter your e-mail"
              required
            />

            <input
              type="tel"
              placeholder="Enter your phone no."
            />

            <textarea
              placeholder="Write Message"
              required
            ></textarea>

            <button type="submit">
              Submit Message
            </button>

          </form>
        </div>

      </div>
    </section>
  );
};

export default ContactContent;
