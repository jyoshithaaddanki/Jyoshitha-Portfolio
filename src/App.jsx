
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
        "A platform designed to create awareness and provide support information for women.",
      tech: "HTML • CSS • JavaScript • MongoDB",
      github:
        "https://github.com/jyoshithaaddanki/Women-Support-Awareness-Portal",
      demo: "",
    },
    {
      title: "Student Placement Dashboard",
      description:
        "A dashboard to manage student profiles, job opportunities and placement activities.",
      tech: "React • JavaScript • CSS",
      github:
        "https://github.com/jyoshithaaddanki/Student-Placement-Dashboard",
      demo: "",
    },
    {
      title: "Task Management API",
      description:
        "An API project to create, manage, update and track daily tasks.",
      tech: "Node.js • Express • MongoDB",
      github:
        "https://github.com/jyoshithaaddanki/Task-Management-API",
      demo: "",
    },
    {
      title: "E-Commerce Storefront",
      description:
        "An online shopping website with product listings and a modern interface.",
      tech: "React • CSS • JavaScript",
      github:
        "https://github.com/jyoshithaaddanki/E-Commerce-Storefront",
      demo: "",
    },
    {
      title: "College Event Portal",
      description:
        "A college event platform to share events and connect students.",
      tech: "HTML • CSS • JavaScript",
      github:
        "https://github.com/jyoshithaaddanki/College-Event-Portal",
      demo: "",
    },
    {
      title: "Expense Tracker",
      description:
        "A simple application to record and manage income and expenses.",
      tech: "React • JavaScript • CSS",
      github:
        "https://github.com/jyoshithaaddanki/Expense-Tracker",
      demo: "",
    },
  ];

  return (
    <div className={darkMode ? "app dark" : "app light"}>

      {/* Navbar */}
      <nav className="navbar">
        <a href="#home" className="logo">
          Jyoshitha<span>.</span>
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>

        <button
          className="theme-btn"
          onClick={() => setDarkMode(!darkMode)}
        >
          {darkMode ? "☀️" : "🌙"}
        </button>
      </nav>

      {/* Home */}
      <section className="hero section" id="home">

        <div className="hero-content">
          <p className="welcome">
            WELCOME TO MY PORTFOLIO
          </p>

          <h1>
            Hi, I'm <span>Jyoshitha</span>
          </h1>

          <h2>Web Developer | Software Developer</h2>

          <p className="hero-description">
            I am a Computer Science Engineering student passionate
            about developing creative websites and learning new
            technologies. I love turning ideas into real-world
            projects through coding and creativity.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="primary-btn">
              View My Work →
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

            <a
              href="https://www.linkedin.com/in/jyoshitha-addanki-918451354/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn ↗
            </a>
          </div>
        </div>

        <div className="profile-container">
          <div className="profile-glow">
            <img
              src="https://cdn.photo2url.com/uploads/2026/12/84b9f945-b6db-450e-8fa4-7ccb5de19379.jpg"
              alt="Jyoshitha Profile"
              className="profile-image"
            />
          </div>
        </div>

      </section>

      {/* About */}
      <section className="section about" id="about">
        <p className="section-label">GET TO KNOW ME</p>

        <h2 className="section-title">
          About <span>Me</span>
        </h2>

        <div className="about-card">
          <h3>Hello! I'm Jyoshitha 👋</h3>

          <p>
            I am pursuing B.Tech in Computer Science and Engineering
            at Prathyusha Engineering College. I am interested in
            web development and software development.
          </p>

          <p>
            I have knowledge of Python, Java, HTML, CSS and
            JavaScript. I enjoy building projects, exploring new
            technologies and improving my practical skills.
          </p>

          <p>
            My goal is to become a Software Developer and contribute
            to building useful and innovative applications.
          </p>
        </div>
      </section>

      {/* Skills */}
      <section className="section skills" id="skills">
        <p className="section-label">WHAT I KNOW</p>

        <h2 className="section-title">
          My <span>Skills</span>
        </h2>

        <div className="skills-grid">
          {skills.map((skill, index) => (
            <div className="skill-card" key={index}>
              <span>✦</span>
              {skill}
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section className="section projects" id="projects">
        <p className="section-label">MY RECENT WORK</p>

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

              <div className="tech-stack">
                {project.tech}
              </div>

              <div className="project-links">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub ↗
                </a>

                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Live Demo ↗
                  </a>
                )}
              </div>

            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section className="section contact" id="contact">
        <p className="section-label">LET'S CONNECT</p>

        <h2 className="section-title">
          Contact <span>Me</span>
        </h2>

        <div className="contact-card">
          <h3>Have a project or opportunity?</h3>

          <p>
            I'm always interested in learning, collaborating
            and exploring new opportunities.
          </p>

          <a
            href="mailto:jyoshithaaddanki7@gmail.com"
            className="primary-btn"
          >
            Send Me an Email →
          </a>

          <div className="contact-socials">
            <a
              href="https://github.com/jyoshithaaddanki"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>

            <a
              href="https://www.linkedin.com/in/jyoshitha-addanki-918451354/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn ↗
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>
          © 2026 Jyoshitha. Made with ❤️ and Code.
        </p>
      </footer>

    </div>
  );
}

export default App;
