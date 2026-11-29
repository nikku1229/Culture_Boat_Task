import { useState, useEffect } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { ArrowUpRight, Menu, X } from "lucide-react";

import "../styles/header.css";

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const location = useLocation();

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  const navLinks = [
    { name: "Design", path: "/design" },
    { name: "About Us", path: "/about-us" },
  ];

  return (
    <header className={`site-header ${isMenuOpen ? "menu-is-open" : ""}`}>
      <div className="header-container">
        <Link
          to="/design"
          className="header-logo"
          aria-label="Cultre Boat - Design"
        >
          <span>CULTRE</span>
          <span className="logo-bottom">
            BOAT<span className="logo-dot">.</span>
          </span>
        </Link>

        <nav className="desktop-nav" aria-label="Main navigation">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `nav-link ${isActive ? "active" : ""}`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </nav>

        <Link to="/about-us" className="header-cta">
          <span>LET'S TALK</span>
          <ArrowUpRight size={18} />
        </Link>

        <button
          className="mobile-menu-btn"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
        >
          {isMenuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </div>

      <div
        id="mobile-navigation"
        className={`mobile-nav ${isMenuOpen ? "open" : ""}`}
        aria-hidden={!isMenuOpen}
        inert={!isMenuOpen}
      >
        <div className="mobile-nav-inner">
          <span className="mobile-nav-label">EXPLORE CULTRE BOAT</span>

          {navLinks.map((link, index) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `mobile-nav-link ${isActive ? "active" : ""}`
              }
              onClick={() => setIsMenuOpen(false)}
              style={{ "--item-index": index }}
            >
              <span>0{index + 1}</span>
              {link.name}
              <ArrowUpRight size={26} />
            </NavLink>
          ))}

          <Link
            to="/about-us"
            className="mobile-contact"
            onClick={() => setIsMenuOpen(false)}
          >
            Let's create something together <ArrowUpRight size={20} />
          </Link>
        </div>
      </div>
    </header>
  );
}

export default Header;
