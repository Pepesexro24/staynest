import { Link } from "react-router-dom";
import Navbar from "../components/navbar";

export default function ListProperty() {
  return (
    <>
      <Navbar />
      <main className="page-shell">
        <h1>List your property</h1>
        <p>Sign in as a property owner to publish and manage a listing.</p>
        <Link className="host-btn" to="/owner/login">
          Continue as owner
        </Link>
      </main>
    </>
  );
}