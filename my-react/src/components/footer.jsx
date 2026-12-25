import { Link } from "react-router-dom";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <Link to="/" className="logo">
        STAYNEST<span>.</span>
      </Link>

      <p>Find your place. Feel at home. Wherever you go.</p>

      <nav className="footer-links" aria-label="Footer navigation">
        <Link to="/">Home</Link>
        <Link to="/explore">Explore USA</Link>
        <Link to="/about">About</Link>
        <Link to="/booking">Bookings</Link>
        <Link to="/list-property">List Your Property</Link>
      </nav>

      <p className="copyright">
        &copy; {currentYear} StayNest. All rights reserved.
      </p>
    </footer>
  );
}
