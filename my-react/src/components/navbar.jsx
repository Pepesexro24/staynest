import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="site-header">
      <nav className="navbar" aria-label="Main navigation">
        <Link to="/" className="logo" onClick={closeMenu}>
          STAYNEST<span>.</span>
        </Link>

        <button
          type="button"
          className="menu-toggle"
          aria-expanded={menuOpen}
          aria-controls="primaryNav"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? "Close Menu" : "Menu"}
        </button>

        <div
          className={`nav-links ${menuOpen ? "is-open" : ""}`}
          id="primaryNav"
        >
          <NavLink to="/" onClick={closeMenu}>
            Home
          </NavLink>

          <NavLink to="/explore" onClick={closeMenu}>
            Explore USA
          </NavLink>

          <NavLink to="/about" onClick={closeMenu}>
            About
          </NavLink>

          <NavLink to="/booking" onClick={closeMenu}>
            Request Booking
          </NavLink>
        </div>

        <div className="nav-actions">
          <Link to="/login" className="login" onClick={closeMenu}>
            Log in
          </Link>

          <Link to="/list-property" className="host-btn" onClick={closeMenu}>
            List Your Property
          </Link>
        </div>
      </nav>
    </header>
  );
}
