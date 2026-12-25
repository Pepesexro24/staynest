import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { isSupabaseConfigured, supabase } from "../lib/supabaseClient";
import "../styles/Dashboards.css";

function DashboardLayout({ accountType, user, children }) {
  const navigate = useNavigate();
  const [signOutError, setSignOutError] = useState("");

  const isOwner = accountType === "owner";

  const signOut = async () => {
    setSignOutError("");
    if (!isSupabaseConfigured || !supabase) {
      navigate(isOwner ? "/owner/login" : "/client/login", { replace: true });
      return;
    }
    const { error } = await supabase.auth.signOut();
    if (error) {
      setSignOutError(error.message);
      return;
    }
    navigate(isOwner ? "/owner/login" : "/client/login", { replace: true });
  };

  return (
    <div className="dashboard-page">
      <header className="dashboard-header">
        <Link className="dashboard-logo" to="/">
          StayNest<span>.</span>
        </Link>
        <nav className="dashboard-nav" aria-label="Dashboard navigation">
          <Link to={isOwner ? "/owner/dashboard" : "/client/dashboard"}>
            Dashboard
          </Link>
          <Link to="/">Browse stays</Link>
          <span className="dashboard-account">
            {user.fullName || user.email}
          </span>
          <button type="button" className="dashboard-signout" onClick={signOut}>
            Sign out
          </button>
        </nav>
      </header>
      {signOutError && (
        <p className="dashboard-global-error" role="alert">
          Could not sign out: {signOutError}
        </p>
      )}
      <main className="dashboard-main">{children}</main>
    </div>
  );
}

export default DashboardLayout;
