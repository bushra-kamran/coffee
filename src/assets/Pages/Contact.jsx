import React from "react";

function Contact() {
  return (
    <div className="contact-page">
      <div className="contact-container">
        <div className="contact-left">
          <h2>Get in Touch</h2>
          <p>
            We would love to hear from you. Feel free to contact us anytime!
          </p>

          <p><strong>📍 Address:</strong> Coffee Street, Lahore</p>
          <p><strong>📞 Phone:</strong> +92 300 1234567</p>
          <p><strong>📧 Email:</strong> coffee@shop.com</p>
          <p><strong>🟩 Open:</strong> Monday-Friday: 9:00 AM - 5:00 PM</p>
          <p><strong>🟩 Open:</strong> Satuarday: 10:00 AM - 3:00 PM</p>
          <p><strong>🟥 Closed:</strong> Sunday</p>
        </div>

        <div className="contact-right">
          <form>
            <input type="text" placeholder="Your Name" required />
            <input type="email" placeholder="Your Email" required />
            <input type="text" placeholder="Your contact Number" />
            <textarea placeholder="Your Message"></textarea>
            <button className="btn order">Send Message</button>
          </form>
        </div>

      </div>
     
    </div>
  );
}

export default Contact;

