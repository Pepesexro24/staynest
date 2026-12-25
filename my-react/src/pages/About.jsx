import { Link } from "react-router-dom";
import Navbar from "../components/navbar";

export default function About() {
  return (
    <>
      <Navbar />
      <main className="page-shell">
        <h1>About StayNest</h1>
        <p>
          StayNest helps guests discover properties and helps owners manage
          listings and booking requests.
        </p>
        <Link to="/explore">Explore properties</Link>
      </main>
    </>
  );
}