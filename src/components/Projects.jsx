import React from "react";

export default function Projects() {
  return (
    <section className="projects" id="projects">
      <h2 className="heading">
        <i className="fas fa-laptop-code"></i> My <span>Projects</span>
      </h2>

      <div className="projects-grid">

        <div className="project-card">
          <h3>Messenger Website</h3>
          <p>
           Designed chat application with Admin/User login , individual/group messaging and integrated video call system
            using ASP.NET Core MVC, C#, Entity Framework, and MySQL. 
          </p>
          <div className="project-links">
            <a
              href="https://github.com/Ashikamk/Messenger_Website"
              target="_blank"
              rel="noreferrer"
            >
              Source Code
            </a>
          </div>
        </div>

        <div className="project-card">
          <h3>My Portfolio</h3>
          <p>
            Designed and developed a responsive portfolio website using React to showcase my projects, technical skills, and resume with an interactive user interface. 
          </p>
          <div className="project-links">
            <a
              href="https://github.com/Ashikamk/Ashika_Portfolio"
              target="_blank"
              rel="noreferrer"
            >
              Source Code
            </a>
          </div>
        </div>

        <div className="project-card">
          <h3>Student Registration & Course Management</h3>
          <p>
            A .NET 6 MVC application with modules for student registration, login, email verification,
            and password reset functionality.
          </p>
          <div className="project-links">
            <a
              href="https://github.com/Ashikamk/Student_Registration_and_Course_Management_System"
              target="_blank"
              rel="noreferrer"
            >
              Source Code
            </a>
          </div>
        </div>

        <div className="project-card">
          <h3>AI Chatbot for Depression Detection</h3>
          <p>
            Interactive chatbot developed using AI and NLP techniques to assist users in identifying
            and addressing mental health challenges.
          </p>
          <div className="project-links">
            <a
              href="https://github.com/Ashikamk/AI_Chatbot_for_Detecting_and_Solving_Depression-"
              target="_blank"
              rel="noreferrer"
            >
              Source Code
            </a>
          </div>
        </div>

        <div className="project-card">
          <h3>Real-time Chat Desktop Application</h3>
          <p>
            Real-time chat application with Admin/User authentication and individual/group messaging
            using ASP.NET Core MVC, C#, Entity Framework, and MySQL.
          </p>
          <div className="project-links">
            <a
              href="https://github.com/Ashikamk/Real-time_Chat_Desktop_Application"
              target="_blank"
              rel="noreferrer"
            >
              Source Code
            </a>
          </div>
        </div>

        <div className="project-card">
          <h3>Hotel Management System</h3>
          <p>
            Web-based hotel management system developed using HTML, CSS, JavaScript, and PHP
            for room booking, billing, and management.
          </p>
          <div className="project-links">
            <a
              href="https://github.com/Ashikamk/Hotel_Management_System"
              target="_blank"
              rel="noreferrer"
            >
              Source Code
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}