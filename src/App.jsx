
import { useState } from "react";
import "./App.css";

function App() {
  const [darkMode, setDarkMode] = useState(true);

  const projects = [
    {
      title: "Women Support Awareness Portal",
      description: "A web portal designed to provide awareness and support resources for women.",
      tech: "HTML, CSS, JavaScript, React",
      link: "https://github.com/jyoshithaaddanki",
    },
    {
      title: "Student Placement Dashboard",
      description: "A platform to manage student profiles, job opportunities and placement activities.",
      tech: "React, JavaScript, CSS",
      link: "https://github.com/jyoshithaaddanki/Student-Placement-Dashboard",
    },
    {
      title: "Task Management API",
      description: "An API project for creating, managing and tracking tasks.",
      tech: "Node.js, Express, MongoDB",
      link: "https://github.com/jyoshithaaddanki",
    },
    {
      title: "E-Commerce Storefront",
      description: "A responsive online shopping website with a modern user interface.",
      tech: "React, CSS, JavaScript",
      link: "https://github.com/jyoshithaaddanki",
    },
    {
      title: "College Event Portal",
      description: "A website to showcase college events and college activities.",
      tech: "HTML, CSS, JavaScript",
      link: "https://github.com/jyoshithaaddanki",
    },
    {
      title: "Expense Tracker",
      description: "An application to record and manage daily income and expenses.",
      tech: "React, JavaScript, CSS",
      link: "https://github.com/jyoshithaaddanki",
    },
  ];

  const skills = [
    "Python",
    "Java",
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Git",
    "GitHub",
  ];

  return (
    <div className={darkMode ? "app dark" : "app light"}>
      <header className="navbar">
        <a href="#home" className="logo">
          Jyoshitha<span>.</span>
        </a>

        <nav>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>

        <button
          className="theme-btn"
          onClick={() => setDarkMode(!darkMode)}
        >
          {darkMode ? "☀️" : "🌙"}
        </button>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <p className="welcome-text">
              Hello, I'm Jyoshitha 👋
            </p>

            <h1>Aspiring Software Developer</h1>

            <p className="hero-description">
              B.Tech CSE Student | Passionate about Web Development
            </p>

            <p className="hero-intro">
              I enjoy learning new technologies and building creative,
              useful and responsive web applications.
            </p>

            <div className="hero-buttons">
              <a href="#projects" className="primary-btn">
                View My Projects
              </a>

              <a href="#contact" className="secondary-btn">
                Contact Me
              </a>
            </div>
          </div>

          <div className="profile-container">
  <div className="profile-glow">
    <img
      src="https://res.cloudinary.com/dtz0urit6/image/upload/q_auto:best,f_jpg/cloudinary-tools-uploads/yt3rmrum4oar7wj1u6od"
      alt="Jyoshitha Profile"
      className="profile-photo"
    />
  </div>
</div>
        </section>

        <section className="about section" id="about">
          <h2>About Me</h2>
          <p>
            Hello! I'm Jyoshitha, a third-year B.Tech Computer Science
            and Engineering student at Prathyusha Engineering College.
            I am interested in software development and web technologies.
            I enjoy exploring new skills, improving my technical knowledge
            and working on practical projects.
          </p>
        </section>

        <section className="skills section" id="skills">
          <h2>My Skills</h2>
          <div className="skills-container">
            {skills.map((skill) => (
              <div className="skill-card" key={skill}>
                {skill}
              </div>
            ))}
          </div>
        </section>

        <section className="projects section" id="projects">
          <h2>My Projects</h2>
          <div className="projects-container">
            {projects.map((project, index) => (
              <div className="project-card" key={index}>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <p className="project-tech">
                  <strong>Technologies:</strong> {project.tech}
                </p>
                <a
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                  className="project-link"
                >
                  View Project →
                </a>
              </div>
            ))}
          </div>
        </section>

        <section className="contact section" id="contact">
          <h2>Contact Me</h2>
          <p>
            I'm always interested in learning, connecting and
            exploring new opportunities.
          </p>

          <div className="contact-details">
            <p>
              📧 Email:{" "}
              <a href="mailto:jyoshithaaddanki7@gmail.com">
                jyoshithaaddanki7@gmail.com
              </a>
            </p>

            <p>
              💻 GitHub:{" "}
              <a
                href="https://github.com/jyoshithaaddanki"
                target="_blank"
                rel="noreferrer"
              >
                github.com/jyoshithaaddanki
              </a>
            </p>
            <p>
  💼 LinkedIn:{" "}
  <a
    href="https://www.linkedin.com/in/jyoshitha-addanki-918451354/"
    target="_blank"
    rel="noreferrer"
  >
    linkedin.com/in/jyoshitha-addanki-918451354
  </a>
</p>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>© 2026 Jyoshitha. All Rights Reserved.</p>
      </footer>
    </div>
  );
}

export default App;
