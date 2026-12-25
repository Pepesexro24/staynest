import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { isSupabaseConfigured, supabase } from "../lib/supabaseClient";

function Login({ accountType = "client", mode = "login" }) {
  const isSignup = mode === "signup";
  const isOwner = accountType === "owner";
  const accountLabel = isOwner ? "property owner" : "client";
  const loginPath = isOwner ? "/owner/login" : "/client/login";
  const signupPath = isOwner ? "/owner/signup" : "/client/signup";
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFeedback(null);

    if (!isSupabaseConfigured || !supabase) {
      setFeedback({
        type: "error",
        message:
          "Authentication is unavailable. Add Supabase environment settings to .env.local.",
      });
      return;
    }

    if (isSignup && password !== confirmPassword) {
      setFeedback({ type: "error", message: "Passwords do not match." });
      return;
    }

    setSubmitting(true);
    try {
      const { data, error } = isSignup
        ? await supabase.auth.signUp({
            email,
            password,
            options: {
              data: { full_name: name, account_type: accountType },
            },
          })
        : await supabase.auth.signInWithPassword({ email, password });

      if (error) {
        setFeedback({ type: "error", message: error.message });
        return;
      }

      if (!isSignup) {
        const { data: profile, error: profileError } = await supabase
          .from("profiles")
          .select("account_type")
          .eq("user_id", data.user.id)
          .single();

        if (profileError) {
          const metadataType =
            data.user?.user_metadata?.account_type === "owner"
              ? "owner"
              : "client";
          if (profileError.code !== "PGRST116" && profileError.code !== "42501") {
            setFeedback({
              type: "error",
              message: `Could not verify this account. ${profileError.message}`,
            });
            return;
          }
          if (metadataType !== accountType) {
            await supabase.auth.signOut();
            setFeedback({
              type: "error",
              message: `This account is registered as a ${metadataType}. Use the matching sign-in page.`,
            });
            return;
          }
          navigate(isOwner ? "/owner/dashboard" : "/client/dashboard");
          return;
        }

        const signedInType = profile.account_type;
        const metadataType =
          data.user?.user_metadata?.account_type === "owner"
            ? "owner"
            : "client";
        const effectiveType =
          metadataType === "owner" || metadataType === "client"
            ? metadataType
            : signedInType;

        if (effectiveType !== accountType) {
          const { error: signOutError } = await supabase.auth.signOut();
          setFeedback({
            type: "error",
            message: signOutError
              ? `This account is registered as a ${effectiveType}. Sign out failed: ${signOutError.message}`
              : `This account is registered as a ${effectiveType}. Use the matching sign-in page.`,
          });
          return;
        }
      }

      if (isSignup && !data.session) {
        setFeedback({
          type: "success",
          message: "Account created. Check your email to confirm your address.",
        });
        return;
      }

      navigate(isOwner ? "/owner/dashboard" : "/client/dashboard");
    } catch (error) {
      setFeedback({
        type: "error",
        message:
          error instanceof Error
            ? error.message
            : "Authentication failed. Please try again.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  async function handleForgotPassword() {
    if (!isSupabaseConfigured || !supabase) {
      setFeedback({
        type: "error",
        message:
          "Password recovery is unavailable until Supabase is configured.",
      });
      return;
    }

    const recoveryEmail = window.prompt(
      "Enter the email address registered to your account:",
    );
    if (!recoveryEmail) return;

    const { error } = await supabase.auth.resetPasswordForEmail(
      recoveryEmail.trim(),
      { redirectTo: `${window.location.origin}/reset-password` },
    );

    setFeedback(
      error
        ? { type: "error", message: error.message }
        : {
            type: "success",
            message:
              "If the account can receive recovery emails, check your inbox for the reset link.",
          },
    );
  }

  return (
    <div style={styles.page}>

      <div style={styles.container}>

        {/* Left Side */}
        <div style={styles.leftSide}>
          <div style={styles.overlay}>
            <h1>Welcome Home.</h1>

            <p>
              Discover beautiful apartments,
              find your perfect space and
              experience a better way to rent.
            </p>
          </div>
        </div>

        {/* Right Side */}
        <div style={styles.rightSide}>

          <Link to="/" style={styles.logo}>
            StayNest<span style={{ color: "#d6a14a" }}>.</span>
          </Link>

          <h2 style={styles.heading}>
            {isSignup
              ? `Create your ${accountLabel} account`
              : `Welcome Back, ${accountLabel}!`}
          </h2>

          <p style={styles.subtitle}>
            {isSignup
              ? `Sign up for a StayNest ${accountLabel} account.`
              : `Log in to continue to your ${accountLabel} account.`}
          </p>

          <form onSubmit={handleSubmit}>
            {isSignup && (
              <div style={styles.formGroup}>
                <label htmlFor="full-name" style={styles.label}>
                  Full Name
                </label>
                <input
                  id="full-name"
                  type="text"
                  autoComplete="name"
                  placeholder="Enter your full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  style={styles.input}
                  required
                />
              </div>
            )}

            <div style={styles.formGroup}>
              <label htmlFor="email" style={styles.label}>
                Email Address
              </label>

              <input
                id="email"
                type="email"
                autoComplete="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={styles.input}
                required
              />
            </div>

            <div style={styles.formGroup}>
              <label htmlFor="password" style={styles.label}>
                Password
              </label>

              <div style={styles.passwordBox}>
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete={isSignup ? "new-password" : "current-password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  style={styles.passwordInput}
                  required
                  minLength={6}
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  style={styles.showButton}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>

              </div>
            </div>

            {isSignup && (
              <div style={styles.formGroup}>
                <label htmlFor="confirm-password" style={styles.label}>
                  Confirm Password
                </label>
                <input
                  id="confirm-password"
                  type="password"
                  autoComplete="new-password"
                  placeholder="Enter your password again"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  style={styles.input}
                  required
                  minLength={6}
                />
              </div>
            )}

            {feedback && (
              <p
                role={feedback.type === "error" ? "alert" : "status"}
                style={styles.feedback(feedback.type)}
              >
                {feedback.message}
              </p>
            )}

            <button
              type="submit"
              style={styles.loginButton}
              disabled={submitting}
            >
              {submitting
                ? "Please wait..."
                : isSignup
                  ? "Create Account"
                  : "Log In"}
            </button>
          </form>

          <p style={styles.registerText}>
            {isSignup ? "Already have an account?" : "Don't have an account?"}{" "}
            <Link
              to={isSignup ? loginPath : signupPath}
              style={styles.registerLink}
            >
              {isSignup ? "Log in" : "Create Account"}
            </Link>
          </p>
          {!isSignup && (
            <button
              type="button"
              className="forgot-password"
              onClick={handleForgotPassword}
            >
              Forgot password?
            </button>
          )}

          <p style={styles.registerText}>
            {isOwner ? "Looking for a place?" : "Listing a property?"}{" "}
            <Link
              to={isOwner ? "/client/login" : "/owner/login"}
              style={styles.registerLink}
            >
              {isOwner ? "Client sign in" : "Owner sign in"}
            </Link>
          </p>

          <p style={styles.footer}>
            © 2026 StayNest. All rights reserved.
          </p>

        </div>

      </div>

    </div>
  );
}
  
const styles = {
  page: {
    minHeight: "100vh",
    background: "#f5f7f8",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "25px",
    fontFamily: "Arial, sans-serif",
  },

  container: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    maxWidth: "1050px",
    width: "100%",
    minHeight: "620px",
    background: "#fff",
    borderRadius: "15px",
    overflow: "hidden",
    boxShadow: "0 10px 35px rgba(0,0,0,0.08)",
  },

  leftSide: {
    backgroundImage:
      "linear-gradient(rgba(0,0,0,0.35), rgba(0,0,0,0.6)), url('https://images.unsplash.com/photo-1600607687939-ce8a6c25118c')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    display: "flex",
    alignItems: "end",
    padding: "40px",
    color: "white",
  },

  overlay: {
    maxWidth: "380px",
    lineHeight: "1.7",
  },

  rightSide: {
    padding: "45px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
  },

  logo: {
    fontSize: "28px",
    fontWeight: "bold",
    color: "#173b35",
    textDecoration: "none",
  },

  heading: {
    fontSize: "30px",
    color: "#173b35",
    marginTop: "30px",
    marginBottom: "8px",
  },

  subtitle: {
    color: "#777",
    marginBottom: "30px",
  },

  formGroup: {
    marginBottom: "20px",
  },

  label: {
    display: "block",
    marginBottom: "9px",
    fontWeight: "bold",
    color: "#333",
  },

  input: {
    width: "100%",
    padding: "14px",
    border: "1px solid #ddd",
    borderRadius: "7px",
    boxSizing: "border-box",
    fontSize: "15px",
  },

  passwordBox: {
    display: "flex",
    alignItems: "center",
    border: "1px solid #ddd",
    borderRadius: "7px",
  },

  passwordInput: {
    flex: 1,
    minWidth: 0,
    padding: "14px",
    border: "none",
    outline: "none",
    fontSize: "15px",
  },

  showButton: {
    border: "none",
    background: "white",
    color: "#173b35",
    cursor: "pointer",
    padding: "10px",
    fontWeight: "bold",
  },

  loginButton: {
    width: "100%",
    padding: "15px",
    background: "#173b35",
    color: "white",
    border: "none",
    borderRadius: "7px",
    fontSize: "16px",
    fontWeight: "bold",
    cursor: "pointer",
  },

  feedback: (type) => ({
    margin: "0 0 18px",
    color: type === "error" ? "#b42318" : "#137547",
    fontSize: "14px",
  }),

  registerText: {
    textAlign: "center",
    marginTop: "25px",
    fontSize: "14px",
  },

  registerLink: {
    color: "#173b35",
    fontWeight: "bold",
    textDecoration: "none",
  },

  footer: {
    textAlign: "center",
    marginTop: "30px",
    fontSize: "12px",
    color: "#999",
  },
};

export default Login;