
import { FiMenu, FiX } from "react-icons/fi";
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const isHome = location.pathname === "/";

  const homeLink = (section) =>
    isHome ? `#${section}` : `/#${section}`;

  return (
    <nav className="navbar">
      <Link
        to="/"
        className="logo"
        onClick={() => setMenuOpen(false)}
      >
        ALPH<span>DEV</span>
      </Link>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
      >
        {menuOpen ? <FiX /> : <FiMenu />}
      </button>

      <div className={`nav-links ${menuOpen ? "active" : ""}`}>
        <a href={homeLink("home")} onClick={() => setMenuOpen(false)}>
          Home
        </a>

        <a href={homeLink("about")} onClick={() => setMenuOpen(false)}>
          About
        </a>

        <a href={homeLink("skills")} onClick={() => setMenuOpen(false)}>
          Skills
        </a>

        <a href={homeLink("projects")} onClick={() => setMenuOpen(false)}>
          Projects
        </a>

        <a href={homeLink("contact")} onClick={() => setMenuOpen(false)}>
          Contact
        </a>

        <a
          href={homeLink("contact")}
          className="hire-btn"
          onClick={() => setMenuOpen(false)}
        >
          Hire Me
        </a>
      </div>
    </nav>
  );
}

export default Navbar;
