// Footer.jsx
import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-about">
          <h3 className="about-me">About Me</h3>
          <p>
            Hi! <br />
            I'm Ayodhya Rode,{" "}
            <b style={{ color: "red" }}>a MERN Stack developer </b>🌟. I built
            this Recipe App with my imagination and took help from Google and AI
            tools like ChatGPT and Gemini. <br />
            Skills:{" "}
            <b style={{ color: "red" }}>
              {" "}
              MongoDB, Express, React, Node, JavaScript, CSS, Tailwind css, HTML
              and AI use.
            </b>{" "}
            <br />
            <br />
            <strong>
              "Dream it. Build it. Share it." <br />
            </strong>
          </p>
        </div>

        <div className="footer-contact">
          <h3 className="contact-me">Contact Me</h3>
          <p>Email: rodeayodhya.pro@gmail.com</p>
          <p>Phone: +91 8380907165</p>

          <div class="social-links">
            <a
              href="https://www.linkedin.com/in/ayodhya-rode-b30886284"
              target="_blank"
            >
              LinkedIn
            </a>{" "}
            |
            <a href="https://github.com/Ayodhya-Rode?tab=repositories" target="_blank">
              GitHub
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2025 Ayodhya Rode. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
