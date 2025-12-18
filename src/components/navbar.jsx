import { useState } from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

const Navbar = ({ theme, toggleTheme }) => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar">
      {/* Logo */}
      <h1 className="navbar-logo">
        <Link to="/">TTFB</Link>
      </h1>

      {/* Desktop menu */}
      <ul className="navbar-menu">
        <li><Link to="/">Accueil</Link></li>
        <li><Link to="/about">À propos</Link></li>
        <li><Link to="/about">Compétences</Link></li>
        <li><Link to="/projects">Projets</Link></li>
        <li><Link to="/about">Expériences</Link></li>
        <li><Link to="/contact">Contact</Link></li>
      </ul>

      {/* Right actions */}
      <div className="navbar-actions">
        {/* Theme toggle */}
        <button
  className="theme-toggle"
  onClick={toggleTheme}
  aria-label="Toggle theme"
  style={{
    color: theme === "dark" ? "#1f2937" : "#ffffff", // sun dark, moon white
    fontSize: "1.5rem",
  }}
>
  {theme === "dark" ? "☀️" : "🌙"}
</button>

        {/* Mobile menu icon */}
        <div
          className="mobile-menu-icon"
          onClick={() => setOpen(!open)}
        >
          ☰
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <ul className="mobile-menu">
          <li><Link to="/" onClick={() => setOpen(false)}>Accueil</Link></li>
          <li><Link to="/about" onClick={() => setOpen(false)}>À propos</Link></li>
          <li><Link to="/projects" onClick={() => setOpen(false)}>Projets</Link></li>
          <li><Link to="/contact" onClick={() => setOpen(false)}>Contact</Link></li>
        </ul>
      )}
    </nav>
  );
};

export default Navbar;
