import React from "react";

export default function Education() {
  return (
    <section className="education" id="education">
      <h1 className="heading">
        <i className="fas fa-graduation-cap"></i> My <span>Education</span>
      </h1>

      <p
        className="qoute"
        style={{ textAlign: "center", fontSize: "1.6rem", color: "#ccc" }}
      >
        Education is not the learning of facts, but the training of the mind to think.
      </p>

      <div className="box-container">
        <div className="box">
          <div className="image">
            <img
              draggable="false"
              src="/assets/images/college_image.jpg"
              alt="college"
            />
          </div>
          <div className="content">
            <h3>Bachelor of Engineering in Computer Science and Engineering</h3>
            <p>Bethlahem Institute of Engineering</p>
            <h4>2020-2024 | Completed</h4>
          </div>
        </div>

        <div className="box">
          <div className="image">
            <img
              draggable="false"
              src="/assets/images/school_image.jpg"
              alt="school"
            />
          </div>
          <div className="content">
            <h3>Maths Computer</h3>
            <p>Bethlahem Matriculation School</p>
            <h4>2018-2020 | Completed</h4>
          </div>
        </div>
      </div>
    </section>
  );
}
