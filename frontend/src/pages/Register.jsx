import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Header/NavbarLogged";
export default function Register() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    try {
      const response = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.username,
          email: formData.email,
          password: formData.password,
        }),
      });

      const data = await response.json();
      console.log("Backend response:", data);

      if (response.ok) {
        alert("Registration successful!");
        navigate("/login");
      } else {
        alert(data.message || "Registration failed!");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Something went wrong. Try again later.");
    }
  };

  // --- Styles with yellow, black, white theme ---
  const formStyle = {
    display: "flex",
    flexDirection: "column",
    background: "#fff",
    padding: "40px",
    borderRadius: "20px",
    boxShadow: "0 6px 20px rgba(0,0,0,0.15)",
    width: "100%",
    maxWidth: "420px",
    margin: "60px auto",
    fontFamily: "Poppins, sans-serif",
    border: "2px solid #FFD700", // yellow border
  };

  const inputStyle = {
    margin: "10px 0",
    padding: "12px",
    borderRadius: "10px",
    border: "1px solid #000", // black border
    fontSize: "16px",
    outline: "none",
  };

  const buttonStyle = {
    backgroundColor: "#FFD700", // yellow background
    color: "#000", // black text
    padding: "12px",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer",
    marginTop: "10px",
    fontSize: "16px",
    fontWeight: "bold",
  };

  const textStyle = {
    textAlign: "center",
    marginTop: "15px",
    color: "#000", // black text
  };

  const containerStyle = {
    minHeight: "100vh",
    background: "#000", // black background
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  };

  return (
    <div style={containerStyle}>
      <form style={formStyle} onSubmit={handleSubmit}>
        <h2 style={{ textAlign: "center", color: "#FFD700", marginBottom: "20px" }}>
          Create an Account
        </h2>

        <input
          style={inputStyle}
          type="text"
          name="username"
          placeholder="Username"
          value={formData.username}
          onChange={handleChange}
          required
        />
        <input
          style={inputStyle}
          type="email"
          name="email"
          placeholder="Email Address"
          value={formData.email}
          onChange={handleChange}
          required
        />
        <input
          style={inputStyle}
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          required
        />
        <input
          style={inputStyle}
          type="password"
          name="confirmPassword"
          placeholder="Confirm Password"
          value={formData.confirmPassword}
          onChange={handleChange}
          required
        />

        <button type="submit" style={buttonStyle}>
          Sign Up
        </button>

        <p style={textStyle}>
          Already have an account?{" "}
          <span
            style={{
              color: "#FFD700",
              fontWeight: "bold",
              cursor: "pointer",
              textDecoration: "underline",
            }}
            onClick={() => navigate("/login")}
          >
            Login
          </span>
        </p>
      </form>
    </div>
  );
}
