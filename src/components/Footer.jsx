import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* LEFT - LOGO + TEXT */}
        <div className="footer-col footer-about">
          <div className="footer-logo">
            <img src="https://necu.ac.in/assets/images/footer-logo.png" alt="NECU" />
          </div>
          <p className="footer-text">
            Three years after Asom (Assam) had come under the control of the British,
            the Baptist Missionary Society (B.M.S) or the English Baptists through
            the Serampore Mission, opened a school at Guwahati in 1826.
          </p>
        </div>

        {/* QUICK LINKS */}
        <div className="footer-col">
          <h4>Quick Links</h4>
          <ul>
            <li>About Us</li>
            <li>Vision & Mission</li>
            
            <li>Gallery</li>
            <li>Contact Us</li>
          </ul>
        </div>

        {/* STUDENT CORNER */}
        <div className="footer-col">
          <h4>Student Corner</h4>
          <ul>
            <li>Admission Procedure</li>
            <li>Application Form</li>
            <li>Examination</li>
            
            <li>Campus Life</li>
            <li>Academic Calendar</li>
            <li>Student Login</li>
          </ul>
        </div>

        {/* CONTACT US - with corrected details */}
        <div className="footer-col">
          <h4>Contact Us</h4>
          <ul className="contact-info">
            <li>
              📍 Burma Block, Dimapur<br/>
              City: Dimapur<br/>
              State: Uttar Pradesh<br/>
              District: Gautam Buddha Nagar<br/>
              Pin: 797112
            </li>
            <li>📞 8860247763</li>
            <li>✉ counsellingapex@gmail.com</li>
          </ul>
        </div>

      </div>

      {/* BOTTOM BAR */}
      <div className="footer-bottom">
        <div>© All rights reserved</div>
      </div>

    </footer>
  );
};

export default Footer;