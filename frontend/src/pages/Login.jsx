import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import Navbar from "../components/Header/NavbarLogged";
import profilePic from "../assets/images/prof.jpg"; // Import the profile pic

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  // Redirect to dashboard if already logged in
  useEffect(() => {
    if (localStorage.getItem("isLoggedIn") === "true") {
      navigate("/dashboard");
    }
  }, [navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();

    // Basic validation
    if (!email || !password) {
      setError("Please enter both email and password");
      return;
    }
    setError("");

    // Placeholder login logic
    console.log("Login attempt:", { email, password });

    // Save user info in localStorage
    const loggedInUser = {
      name: email.split("@")[0],
      email: email,
      profilePic: profilePic,
    };
    localStorage.setItem("user", JSON.stringify(loggedInUser));
    localStorage.setItem("isLoggedIn", "true"); // Important: set login flag

    // Navigate to dashboard
    navigate("/dashboard");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        fontFamily: "'Poppins', sans-serif",
      }}
    >
      {/* Navbar */}
      <Navbar />

      {/* Login Form */}
      <div
        style={{
          flex: 1,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          background: "linear-gradient(135deg, #f8b603ff 0%, #1e1e2f 100%)",
          padding: "20px",
        }}
      >
        <div
          style={{
            width: "100%",
            maxWidth: "450px",
            backgroundColor: "#1e1e2f",
            padding: "50px 35px",
            borderRadius: "16px",
            boxShadow: "0 15px 40px rgba(0,0,0,0.6)",
            textAlign: "center",
          }}
        >
          <h2
            style={{
              marginBottom: "30px",
              color: "#FDCB58",
              fontSize: "2.2rem",
              fontWeight: "700",
            }}
          >
            TripTrek Login
          </h2>

          {error && (
            <p
              style={{
                color: "#ff6b6b",
                marginBottom: "20px",
                fontSize: "1rem",
                fontWeight: "500",
              }}
            >
              {error}
            </p>
          )}

          <form
            style={{ display: "flex", flexDirection: "column", gap: "20px" }}
            onSubmit={handleSubmit}
          >
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{
                padding: "14px 18px",
                borderRadius: "10px",
                border: "1px solid #333",
                backgroundColor: "#0b0b0bff",
                color: "#fff",
                fontSize: "1rem",
                outline: "none",
                transition: "all 0.3s",
              }}
              onFocus={(e) => (e.target.style.borderColor = "#FDCB58")}
              onBlur={(e) => (e.target.style.borderColor = "#333")}
              required
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{
                padding: "14px 18px",
                borderRadius: "10px",
                border: "1px solid #333",
                backgroundColor: "#0b0b0bff",
                color: "#fff",
                fontSize: "1rem",
                outline: "none",
                transition: "all 0.3s",
              }}
              onFocus={(e) => (e.target.style.borderColor = "#FDCB58")}
              onBlur={(e) => (e.target.style.borderColor = "#333")}
              required
            />

            <button
              type="submit"
              style={{
                padding: "14px",
                borderRadius: "10px",
                backgroundColor: "#FDCB58",
                color: "#0b0b0bff",
                fontWeight: "700",
                fontSize: "1rem",
                border: "none",
                cursor: "pointer",
                transition: "all 0.3s",
                boxShadow: "0 6px 20px rgba(0,0,0,0.4)",
              }}
              onMouseEnter={(e) => (e.target.style.backgroundColor = "#e6a700")}
              onMouseLeave={(e) => (e.target.style.backgroundColor = "#FDCB58")}
            >
              Login
            </button>
          </form>

          <p
            style={{
              marginTop: "25px",
              fontSize: "0.95rem",
              color: "#dcdcdc",
            }}
          >
            Don't have an account?{" "}
            <Link
              to="/register"
              style={{ color: "#FDCB58", fontWeight: "600" }}
            >
              Sign Up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
