// src/pages/Home.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import wonders from "../assets/images/wonders.jpg";

function Home() {
  const navigate = useNavigate();

  const handleExploreClick = () => {
    navigate("/login");
  };

  return (
    <div
      style={{
        height: "100vh",
        width: "100%",
        backgroundImage: `url(${wonders})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        position: "relative",
        fontFamily: "'Poppins', sans-serif",
        overflow: "hidden",
      }}
    >
      {/* Semi-transparent overlay */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: "rgba(0, 0, 0, 0.35)", // Adjust opacity here
          backdropFilter: "blur(2px)",
        }}
      />

      {/* Main content */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          textAlign: "center",
          maxWidth: "700px",
          padding: "20px",
          animation: "fadeInUp 1.5s ease-in-out",
        }}
      >
        <h1
          style={{
            fontSize: "3.2rem",
            fontWeight: "700",
            marginBottom: "20px",
            lineHeight: "1.2",
            color: "#f8b603ff",
            textShadow: "0 4px 15px rgba(0,0,0,0.5)",
          }}
        >
          Welcome to TripTrek 🌍
        </h1>

        <p
          style={{
            fontSize: "1.1rem",
            marginBottom: "40px",
            color: "#f5f5f5",
            textShadow: "0 2px 8px rgba(0,0,0,0.4)",
            lineHeight: "1.6",
          }}
        >
          Discover your next unforgettable journey!  
          With TripTrek, plan trips, explore new destinations, and create
          personalized itineraries that make every adventure special.
        </p>

        <button
          onClick={handleExploreClick}
          style={{
            backgroundColor: "#f8b603ff",
            color: "#0b0b0bff",
            fontWeight: "600",
            padding: "14px 40px",
            border: "none",
            borderRadius: "10px",
            cursor: "pointer",
            fontSize: "1.1rem",
            transition: "all 0.3s ease",
            boxShadow: "0 4px 20px rgba(0,0,0,0.4)",
          }}
          onMouseEnter={(e) => (e.target.style.backgroundColor = "#e6a700")}
          onMouseLeave={(e) => (e.target.style.backgroundColor = "#f8b603ff")}
        >
          Explore Now
        </button>
      </div>

      {/* Animation keyframes */}
      <style>
        {`
          @keyframes fadeInUp {
            0% {
              opacity: 0;
              transform: translateY(40px);
            }
            100% {
              opacity: 1;
              transform: translateY(0);
            }
          }
        `}
      </style>
    </div>
  );
}

export default Home;
