
import { useState } from "react";
import "./App.css";

function App() {
  const [darkMode, setDarkMode] = useState(true);

  const skills = [
    "Python",
    "Java",
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Node.js",
    "MongoDB",
  ];

  const projects = [
    {
      title: "Women Support Awareness Portal",
      description:
        "A web platform designed to provide awareness and support resources for women.",
      tech: "React • JavaScript • CSS",
      link: "https://github.com/jyoshithaaddanki",
    },
    {
      title: "Student Placement Dashboard",
      description:
        "A dashboard to manage student profiles, job opportunities, applications and placement activities.",
      tech: "React • JavaScript • CSS",
      link: "https://github.com/jyoshithaaddanki/Student-Placement-Dashboard",
    },
    {
      title: "Task Management API",
      description:
        "An API project for creating, managing and tracking daily tasks.",
      tech: "Node.js • Express • MongoDB",
      link: "https://github.com/jyoshithaaddanki",
    },
    {
      title: "E-Commerce Storefront",
      description:
        "A shopping website interface with product displays and a user-friendly design.",
      tech: "React • JavaScript • CSS",
      link: "https://github.com/jyoshithaaddanki",
    },
    {
      title: "College Event Portal",
      description:
        "A college event website to share event information and connect students.",
      tech: "HTML • CSS • JavaScript",
      link: "https://github.com/jyoshithaaddanki",
    },
    {
      title: "Expense Tracker",
      description:
        "An application to record and track income and expenses.",
      tech: "HTML • CSS • JavaScript",
      link: "https://github.com/jyoshithaaddanki",
    },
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
          className="theme-toggle"
          onClick={() => setDarkMode(!darkMode)}
        >
          {darkMode ? "☀️ Light" : "🌙 Dark"}
        </button>
      </header>

      <main>
        <section id="home" className="hero hero-layout">
          <div className="hero-content">
            <p className="welcome-text">HELLO, WELCOME TO MY PORTFOLIO</p>

            <h1>
              Hi, I'm <span>Jyoshitha</span>
            </h1>

            <h2>Web Developer & Student</h2>

            <p className="hero-description">
              I am a passionate Computer Science Engineering student
              interested in creating websites and learning new technologies.
              I enjoy turning ideas into useful digital experiences.
            </p>

            <div className="hero-buttons">
              <a href="#projects" className="primary-btn">
                View My Work
              </a>

              <a href="#contact" className="secondary-btn">
                Contact Me
              </a>
            </div>

            <div className="social-links">
              <a
                href="https://github.com/jyoshithaaddanki"
                target="_blank"
                rel="noreferrer"
              >
                GitHub ↗
              </a>

              <a href="mailto:jyoshithaaddanki7@gmail.com">
                Email ↗
              </a>
            </div>
          </div>

          <div className="profile-container">
            <div className="profile-glow">
              <img
                src="https://res.cloudinary.com/dtz0urit6/image/upload/q_auto:best,f_jpg/cloudinary-tools-uploads/upyjovsrc1pfxywkbmky"
                alt="Jyoshitha - Profile"
                className="profile-photo"
              />
            </div>
          </div>
        </section>

        <section id="about" className="section">
          <p className="section-subtitle">GET TO KNOW ME</p>
          <h2 className="section-title">
            About <span>Me</span>
          </h2>

          <div className="about-content">
            <p>
              Hello! I'm Jyoshitha, currently pursuing my B.Tech
              3rd year in Computer Science and Engineering at
              Prathyusha Engineering College.
            </p>

            <p>
              I am interested in web development and software
              development. I enjoy building projects, exploring
              technologies and improving my technical skills.
            </p>

            <p>
              My career goal is to become a Software Developer
              and contribute to meaningful real-world projects.
            </p>
          </div>
        </section>

        <section id="skills" className="section">
          <p className="section-subtitle">WHAT I KNOW</p>
          <h2 className="section-title">
            My <span>Skills</span>
          </h2>

          <div className="skills-grid">
            {skills.map((skill, index) => (
              <div className="skill-card" key={index}>
                {skill}
              </div>
            ))}
          </div>
        </section>

        <section id="projects" className="section">
          <p className="section-subtitle">MY RECENT WORK</p>
          <h2 className="section-title">
            My <span>Projects</span>
          </h2>

          <div className="projects-grid">
            {projects.map((project, index) => (
              <div className="project-card" key={index}>
                <div className="project-number">
                  0{index + 1}
                </div>

                <h3>{project.title}</h3>

                <p>{project.description}</p>

                <div className="project-tech">
                  {project.tech}
                </div>

                <a
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                  className="project-link"
                >
                  View Project ↗
                </a>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="section contact-section">
          <p className="section-subtitle">LET'S CONNECT</p>

          <h2 className="section-title">
            Contact <span>Me</span>
          </h2>

          <p>
            Have a project idea or an opportunity?
            Feel free to get in touch with me.
          </p>

          <div className="contact-details">
            <a href="mailto:jyoshithaaddanki7@gmail.com">
              ✉ jyoshithaaddanki7@gmail.com
            </a>

            <a
              href="https://github.com/jyoshithaaddanki"
              target="_blank"
              rel="noreferrer"
            >
              GitHub: jyoshithaaddanki
            </a>
          </div>

          <a
            href="mailto:jyoshithaaddanki7@gmail.com"
            className="primary-btn"
          >
            Send Me an Email
          </a>
        </section>
      </main>

      <footer className="footer">
        <p>
          © 2026 Jyoshitha. Made with ❤️ and React.
        </p>
      </footer>
    </div>
  );
}

export default App;
