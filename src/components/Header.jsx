import React, { useEffect } from "react";
import $ from "jquery";
import "../App.css";

export default function Header() {
  useEffect(() => {
    $("#menu").click(function () {
      $(".navbar").toggleClass("nav-toggle");
      $("#menu").toggleClass("fa-times");
    });

    $(window).on("scroll load", function () {
      $("#menu").removeClass("fa-times");
      $(".navbar").removeClass("nav-toggle");
    });
  }, []);

  return (
    <header>
      <a href="#home" className="logo">
        <img
          src="/assets/images/star_navebar_image.png"
          className="logo-icon"
          alt="navbar logo"
        />
        Ashika M
      </a>

      <div id="menu" className="fas fa-bars"></div>

      <nav className="navbar">
        <ul>
          <li>
            <a className="active" href="#home">
              Home
            </a>
          </li>
          <li>
            <a href="#about">About</a>
          </li>
          <li>
            <a href="#skills">Skills</a>
          </li>
          <li>
            <a href="#education">Education</a>
          </li>
          <li>
            <a href="#projects">Projects</a>
          </li>
          <li>
            <a href="#experience">Experience</a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
