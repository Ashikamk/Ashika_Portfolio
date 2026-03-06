import React from "react";
import Swal from "sweetalert2";

export default function Contact() {
  const handleSubmit = async (e) => {
    e.preventDefault();

    Swal.fire({
      title: "Sending...",
      text: "Please wait while we send your message",
      allowOutsideClick: false,
      allowEscapeKey: false,
      showConfirmButton: false,
      background: "#1a1a1a",
      color: "#ffffff",
      willOpen: () => {
        Swal.showLoading();
      },
    });

    const formData = new FormData(e.target);

    try {
      const response = await fetch("https://formsubmit.co/msg2ashika@gmail.com", {
        method: "POST",
        body: formData,
      });

      if (response.ok) {
        Swal.fire({
          icon: "success",
          title: "Message Sent!",
          html: "Thank you for contacting me.<br>I will get back to you soon.",
          confirmButtonColor: "#68f2c2",
          confirmButtonText: "OK",
          background: "#1a1a1a",
          color: "#ffffff",
          iconColor: "#68f2c2",
        });

        e.target.reset();
      } else {
        throw new Error("Failed");
      }
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "Something went wrong. Please try again or email me directly at msg2ashika@gmail.com",
        confirmButtonColor: "#68f2c2",
          confirmButtonText: "OK",
          background: "#1a1a1a",
          color: "#ffffff",
          iconColor: "#ff4444",
        });
    }
  };

  return (
    <section className="contact" id="contact">
      <h2 className="heading">
        <i className="fas fa-headset"></i> Get in <span>Touch</span>
      </h2>

      <div className="container" id="contact-form-box">
        <div className="content">
          <div className="image-box">
            <img
              draggable="false"
              src="/assets/images/contactus_image.png"
              alt="contact"
            />
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <input
              type="hidden"
              name="_subject"
              value="New message from Ashika's Portfolio"
            />
            <input type="hidden" name="_captcha" value="false" />
            <input type="hidden" name="_template" value="box" />

            <div className="form-group">
              <div className="field">
                <input type="text" name="name" placeholder="Name" required />
              </div>

              <div className="field">
                <input type="email" name="email" placeholder="Email" required />
              </div>

              <div className="field">
                <input type="text" name="phone" placeholder="Phone" />
              </div>

              <div className="message">
                <textarea name="message" placeholder="Message" required></textarea>
              </div>
            </div>

            <div className="button-area">
              <button type="submit">
                Submit <i className="fa fa-paper-plane"></i>
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
