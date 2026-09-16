import React from "react";

export default function About() {
  return (
    <section className="about" id="about">
      <h2 className="heading">
        <i className="fas fa-user-alt"></i> About <span>Me</span>
      </h2>

      <div className="row">
        <div className="image">
          <img
            draggable="false"
            className="tilt"
            src="/assets/images/aboutme_image.png"
            alt=""
          />
        </div>

        <div className="content">
          <h3>
            I'm <span style={{ color: "#68f2c2" }}>Ashika</span>
          </h3>

          <span className="tag">Full-Stack .NET Developer</span>

          <p>
            I am a Full-Stack .NET Developer with a strong focus on designing and developing scalable web applications using ASP.NET and modern web technologies. I am passionate about writing clean, efficient code and continuously improving my development skills by building practical projects and full-stack applications. I enjoy solving real-world problems through technology and delivering reliable, user-focused web solutions.
          </p>

          <div className="resumebtn">
            <a
              href={process.env.PUBLIC_URL + "/assets/Resume/Ashika-Resume.pdf"}
              target="_blank"
              rel="noreferrer"
              className="btn"
            >
              <span>Resume</span>
              <i className="fas fa-chevron-right"></i>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}


