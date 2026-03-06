import React, { useEffect, useState } from "react";
import Header from "./components/Header";
import Home from "./components/Home";
import About from "./components/About";
import Skills from "./components/Skills";
import Education from "./components/Education";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ScrollTop from "./components/ScrollTop";

import ScrollReveal from "scrollreveal";
import "particles.js";

function App() {
  const [showContact, setShowContact] = useState(false);

  const handleLetsTalk = () => {
    setShowContact(true);
    setTimeout(() => {
      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
    }, 0);
  };

  useEffect(() => {
    window.particlesJS("particles-js", {
      particles: {
        number: { value: 160, density: { enable: true, value_area: 900 } },
        color: { value: "#c9fff0" },
        shape: { type: "circle" },
        opacity: { value: 0.75, random: true },
        size: { value: 3.2, random: true },
        line_linked: {
          enable: true,
          distance: 165,
          color: "#7dffd6",
          opacity: 0.75,
          width: 1.4
        },
        move: { enable: true, speed: 2.2, direction: "none", out_mode: "out" }
      },
      interactivity: {
        detect_on: "canvas",
        events: {
          onhover: { enable: true, mode: "grab" },
          onclick: { enable: true, mode: "push" }
        },
        modes: {
          grab: { distance: 230, line_linked: { opacity: 0.95 } },
          push: { particles_nb: 7 }
        }
      },
      retina_detect: true
    });

    ScrollReveal().reveal(
      ".home .content, .about .content, .skills .container, .education .box, .project-card",
      {
        distance: "40px",
        duration: 1000,
        delay: 200,
        opacity: 0,
        easing: "cubic-bezier(0.5, 0, 0, 1)",
        reset: false,
      }
    );
  }, []);

  return (
    <>
      <div id="particles-js"></div>
      <div className="glass-overlay"></div>

      <Header />
      <Home />
      <About />
      <Skills />
      <Education />
      <Projects />
      <Experience />
      {showContact && <Contact />}
      <Footer onLetsTalk={handleLetsTalk} />
      <ScrollTop />
    </>
  );
}

export default App;
