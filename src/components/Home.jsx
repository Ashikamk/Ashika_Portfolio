import React, { useEffect, useRef } from "react";
import Typed from "typed.js";
import VanillaTilt from "vanilla-tilt";

export default function Home() {
  const typedTargetRef = useRef(null);

  useEffect(() => {
    const typed = new Typed(typedTargetRef.current, {
      strings: [
        "Full Stack Developer",
        "ASP.NET Developer",
        "Web Designer",
        "Backend Developer",
      ],
      loop: true,
      typeSpeed: 50,
      backSpeed: 25,
      backDelay: 500,
    });

    VanillaTilt.init(document.querySelectorAll(".tilt"), {
      max: 25,
      speed: 400,
    });

    return () => {
      typed.destroy();
    };
  }, []);

  return (
    <section className="home" id="home">
      <div className="content">
        <h2>
          Hi There, I'm <span style={{ color: "#68f2c2" }}>Ashika</span>
        </h2>

        <p className="intro-text">
          I am into <span ref={typedTargetRef} className="typing-text"></span>
        </p>

        <a href="#about" className="btn">
          <span>About Me</span>
          <i className="fas fa-arrow-circle-down"></i>
        </a>
      </div>

      <div className="image">
        <img
          draggable="false"
          className="tilt"
          src="/assets/images/home_section_image.png"
          alt="Ashika"
        />
      </div>
    </section>
  );
}
