import "./App.css";

function App() {
  return (
    <div>
      <nav className="navbar">
        <h2>Internship Landing Page</h2>
        <button>Login</button>
      </nav>

      <section className="hero">
        <h1>Launch Your Career With Us</h1>
        <p>Learn skills, work on real projects, and grow professionally.</p>
        <button className="btn">Get Started</button>
      </section>

      <section className="features">
        <div className="feature">🚀 Skill Development</div>
        <div className="feature">💻 Live Projects</div>
        <div className="feature">📜 Internship Certificate</div>
      </section>

      <footer>
        <p>© 2025 Internship Program</p>
      </footer>
    </div>
  );
}

export default App;
