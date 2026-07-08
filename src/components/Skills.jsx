import React from "react";

export default function Skills() {
  const skills = [
    {
      name: "ReactJS",
      icon: "https://img.icons8.com/external-tal-revivo-color-tal-revivo/48/000000/external-react-a-javascript-library-for-building-user-interfaces-logo-color-tal-revivo.png",
    },
    { name: "Bootstrap", icon: "https://img.icons8.com/color/48/bootstrap.png" },
    { name: "HTML5", icon: "https://img.icons8.com/color/48/html-5--v1.png" },
    { name: "CSS3", icon: "https://img.icons8.com/color/48/css3.png" },
    { name: "JavaScript", icon: "https://img.icons8.com/color/48/javascript--v1.png" },
    { name: "MySQL", icon: "https://img.icons8.com/color/48/mysql-logo.png" },
    { name: "jQuery", icon: "https://img.icons8.com/ios-filled/48/1169ae/jquery.png" },
    { name: "GitHub", icon: "https://img.icons8.com/glyph-neue/48/ffffff/github.png" },
    { name: "C#", icon: "https://img.icons8.com/color/48/c-sharp-logo.png" },
    { name: "ASP.Net Core", icon: "https://img.icons8.com/color/48/asp.png" },
    { name: "Figma", icon: "https://img.icons8.com/color/48/figma--v1.png" },
    { name: "Postman", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg" },
    {
      name: "Photoshop",
      icon: "https://img.icons8.com/color/48/adobe-photoshop--v1.png",
    },
    { name: "PostgreSQL", icon: "https://img.icons8.com/color/48/postgreesql.png" },
    {
      name: "API Integration",
      icon: "https://img.icons8.com/color/48/api-settings.png",
    },
  ];

  return (
    <section className="skills" id="skills">
      <h2 className="heading">
        <i className="fas fa-laptop-code"></i> Skills & <span>Abilities</span>
      </h2>

      <div className="container">
        <div className="row" id="skillsContainer">
          {skills.map((s, index) => (
            <div className="bar" key={index}>
              <div className="info">
                <img
                  src={s.icon}
                  alt={s.name}
                  style={{ width: "45px", height: "45px" }}
                />
                <span>{s.name}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
