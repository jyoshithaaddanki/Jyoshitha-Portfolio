
import { useState } from "react";
import "./App.css";

function App() {
  const [darkMode, setDarkMode] = useState(true);

  const projects = [
    {
      title: "Women Support Awareness Portal",
      description:
        "A platform designed to create awareness and provide support information for women.",
      tech: "HTML • CSS • JavaScript • MongoDB",
      github: "https://github.com/jyoshithaaddanki/Women-Support-Awareness-Portal",
      live: "https://women-support-awareness-portal-2.onrender.com",
    },
    {
      title: "Student Placement Dashboard",
      description:
        "A dashboard to manage student profiles, job opportunities, applications and placement activities.",
      tech: "React • JavaScript • HTML • CSS",
      github: "https://github.com/jyoshithaaddanki/Student-Placement-Dashboard",
      live: "",
    },
    {
      title: "Task Management API",
      description:
        "A task management application to create, track, update and organize daily tasks.",
      tech: "React • Node.js • Express • MongoDB",
      github: "https://github.com/jyoshithaaddanki/Task-Management-API",
      live: "https://task-management-api-3-n21z.onrender.com",
    },
    {
      title: "E-Commerce Storefront",
      description:
        "An online shopping website with product browsing, search, filters, cart and checkout demo.",
      tech: "React • JavaScript • CSS • Fake Store API",
      github: "https://github.com/jyoshithaaddanki/E-Commerce-Storefront",
      live: "https://e-commerce-storefront-hu30.onrender.com",
    },
    {
      title: "College Event Portal",
      description:
        "A college event platform to explore events, participate and stay updated with campus activities.",
      tech: "HTML • CSS • JavaScript",
      github: "https://github.com/jyoshithaaddanki/College-Event-Portal",
      live: "",
    },
    {
      title: "Income & Expense Tracker",
      description:
        "A personal finance tracker to manage income, expenses, balance and transaction history.",
      tech: "React • JavaScript • CSS",
      github: "https://github.com/jyoshithaaddanki/Income-Expense-Tracker",
      live: "https://income-expense-tracker-2rxj.onrender.com",
    },
  ];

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

  return (
    <div className={darkMode ? "app dark" : "app light"}>
      <nav className="navbar">
        <h2 className="logo">Jyoshitha.</h2>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>

          <button
            className="theme-btn"
            onClick={() => setDarkMode(!darkMode)}
          >
            {darkMode ? "☀️" : "🌙"}
          </button>
        </div>
      </nav>

      <section id="home" className="hero">
        <div className="hero-content">
          <p className="welcome">HELLO, WELCOME TO MY PORTFOLIO</p>

          <h1>
            Hi, I'm <span>Jyoshitha</span>
          </h1>

          <h2>Computer Science Engineering Student</h2>

          <p>
            I am passionate about software development and building
            creative, useful web applications. I enjoy learning new
            technologies and improving my practical skills.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="primary-btn">
              Explore My Projects
            </a>

            <a href="#contact" className="outline-btn">
              Contact Me
            </a>
          </div>

          <div className="social-links">
            <a
              href="https://github.com/jyoshithaaddanki"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub ↗
            </a>
          </div>
        </div>

        <div className="profile-image">
          <img
            src="https://cdn.photo2url.com/uploads/2026/12/d8fbbb69-9393-4b3a-8e50-6ac8f292872e.jpg"
            alt="Jyoshitha"
          />
        </div>
      </section>

      <section id="about" className="section">
        <p className="section-label">GET TO KNOW ME</p>
        <h2 className="section-title">About Me</h2>

        <div className="about-card">
          <p>
            I am Jyoshitha, pursuing B.Tech in Computer Science and
            Engineering at Prathyusha Engineering College. I am interested
            in software development and web technologies. I enjoy creating
            projects, learning new skills and gaining practical experience.
          </p>

          <h3>Education</h3>
          <p>
            B.Tech – Computer Science and Engineering
            <br />
            Prathyusha Engineering College
            <br />
            2024 – 2028
          </p>

          <h3>Career Goal</h3>
          <p>
            To become a skilled Software Engineer and contribute to
            building useful technology solutions.
          </p>
        </div>
      </section>

      <section id="skills" className="section">
        <p className="section-label">WHAT I KNOW</p>
        <h2 className="section-title">My Skills</h2>

        <div className="skills-grid">
          {skills.map((skill, index) => (
            <div className="skill-card" key={index}>
              {skill}
            </div>
          ))}
        </div>
      </section>

      <section id="projects" className="section">
        <p className="section-label">MY RECENT WORK</p>
        <h2 className="section-title">My Projects</h2>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <div className="project-card" key={index}>
              <span className="project-number">
                {String(index + 1).padStart(2, "0")}
              </span>

              <h3>{project.title}</h3>
              <p>{project.description}</p>

              <div className="tech-stack">{project.tech}</div>

              <div className="project-links">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="github-btn"
                >
                  GitHub ↗
                </a>

                {project.live ? (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="live-btn"
                  >
                    Live ↗
                  </a>
                ) : (
                  <span className="tech-stack">Live coming soon</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="section">
        <p className="section-label">LET'S CONNECT</p>
        <h2 className="section-title">Contact Me</h2>

        <div className="contact-card">
          <p>
            I'm always interested in learning, connecting and exploring
            new opportunities.
          </p>

          <a
            href="mailto:jyoshithaaddanki@gmail.com"
            className="primary-btn"
          >
            Email Me ↗
          </a>
        </div>
      </section>

      <footer>
        <p>© 2026 Jyoshitha. All Rights Reserved.</p>
        <a href="#home">Back to Top ↑</a>
      </footer>
    </div>
  );
}

export default App;
