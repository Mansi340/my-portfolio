import hero from "./assets/hero.png";
import "./App.css";

function App() {
  return (
    <>
      {/* Navbar */}
      <header>
        <nav>
          <h2 className="logo">Portfolio</h2>

          <ul className="nav-links">
            <li>Home</li>
            <li>About</li>
            <li>Skills</li>
            <li>Projects</li>
            <li>Contact</li>
          </ul>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <img src={hero} alt="hero" className="hero-img" />

          <div className="hero-text">
            <h1>Hello, I'm Mansi</h1>

            <p>Frontend Web Developer</p>

            <button>Hire Me</button>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="about">
        <h2>About Me</h2>

        <p>I am learning React and Web Development.</p>
      </section>

      {/* Skills */}
      <section className="skills">
        <h2>Skills</h2>

        <div className="skills-box">
          <div>HTML</div>
          <div>CSS</div>
          <div>JavaScript</div>
          <div>React</div>
        </div>
      </section>

      {/* Projects */}
      <section className="projects">
        <h2>Projects</h2>

        <div className="project-card">
          <h3>Portfolio Website</h3>

          <p>My first React portfolio website.</p>
        </div>
      </section>

      {/* Contact */}
      <section className="contact">
        <h2>Contact Me</h2>

        <form>
          <input type="text" placeholder="Enter Name" />

          <input type="email" placeholder="Enter Email" />

          <textarea placeholder="Enter Message"></textarea>

          <button type="submit">Send</button>
        </form>
      </section>
    </>
  );
}

export default App;
