import React from "react";
import "./Contact.css";

const Contact = () => {
  return (
    <section id="contact" className="contact">

      <h2 className="contact-title">Contact Us</h2>

      <div className="contact-container">

        {/* LEFT SIDE */}
        <div className="contact-info">

  {/* ROW */}
  <div className="contact-row">

    <div className="contact-block">
      <h4>Address</h4>
      <p>
  
              📍 Burma Block, NECU<br/>
              Dimapur<br/>
              Burma Block, Dimapur
              UTTAR PRADESH,GAUTAM BUDDHA NAGAR,Pin 797112 <br/>
             
          
      </p>
    </div>

    <div className="contact-block">
      <h4>Phone</h4>
      <p>+91 8860247763</p>
    </div>

  </div>


  {/* EMAIL BELOW */}
  <div className="contact-block">
    <h4>Email</h4>
    <p>counsellingapex@gmail.com</p>
  </div>

</div>

        {/* RIGHT SIDE FORM */}
        <div className="contact-form">

          <form>

            <input type="text" placeholder="Your Name" />

            <input type="email" placeholder="Your Email" />

            <input type="text" placeholder="Subject" />

            <textarea placeholder="Your Message"></textarea>

            <button type="submit">
              Send Message
            </button>

          </form>

        </div>

      </div>

    </section>
  );
};

export default Contact;