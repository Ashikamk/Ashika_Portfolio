import React from "react";

export default function LetsTalk({ onLetsTalk }) {
  return (
    <>
      <h2 className="footer-title">Contact</h2>

      <div className="footer-container">
        <div className="footer-box">
          <h3>Ashika's Portfolio</h3>
          <p>
            Thanks for exploring my little <br />
            corner of the web. <br />
            <br />
            This portfolio is just the trailer, the <br />
            real story begins when we connect.
          </p>
        </div>

        <div className="footer-box">
          <h3>Reach Out</h3>
          <p>
            <i className="fas fa-phone"></i> +91 6385224773
          </p>
          <p>
            <i className="fas fa-envelope"></i>{" "}
            <span className="email-text">msg2ashika@gmail.com</span>
          </p>
          <p>
            <i className="fas fa-map-marker-alt"></i> India
          </p>
        </div>

        <div className="footer-box">
          <h3>Catch Me Online</h3>

          <div className="social-icons">
            <a href="https://wa.me/916385224773">
              <i className="fab fa-whatsapp"></i>
            </a>
            <a href="https://t.me/@Mk_Ashika143">
              <i className="fab fa-telegram-plane"></i>
            </a>
            <a href="https://www.linkedin.com/in/mk-ashika/">
              <i className="fab fa-linkedin-in"></i>
            </a>
            <a href="https://github.com/Ashikamk">
              <i className="fab fa-github"></i>
            </a>
          </div>

          <button className="footer-btn" onClick={onLetsTalk}>
            Let's Talk
          </button>
        </div>
      </div>
    </>
  );
}
