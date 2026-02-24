import React from "react";
import "./About.css";

const About = () => {
  return (
    <section id="about" className="about">

      <div className="about-container">

        {/* LEFT CONTENT */}
        <div className="about-left">

          <h2 className="about-title">About</h2>

          <p className="about-text">
            Three years after Asom (Assam) had come under the control of the
            British, the Baptist Missionary Society (B.M.S) or the English
            Baptists through the Serampore Mission, opened a school at Guwahati
            in 1826. Soon after, schools were opened at Cherrapunji, Mawsmai
            and Mawmluh, marking the beginning of Khasi literature. In 1836,
            two American Missionary couples came to Sadiya, and soon moved to
            the hills. Missionaries from different nations and of different
            denominations started schools and later colleges across the North East
          </p>

          <ul className="about-list">
            <li>Recognized by UGC under section 2(f).</li>
            <li>
              Accredited as PrCB for TCHPs by NABCB under ISO/IEC 17024:2012.
            </li>
            <li>
              The NECU act (Act. No. 4 of 2012) adopted by the Nagaland Legislative Assembly.
            </li>
          </ul>

          <button className="about-btn">
            More... →
          </button>

        </div>

        {/* RIGHT IMAGE */}
        <div className="about-right">

          <img
            src="https://www.necu.ac.in/assets/images/about-img.jpg"
            alt="About NECU"
            className="about-image"
          />

        </div>

      </div>

    </section>
  );
};

export default About;