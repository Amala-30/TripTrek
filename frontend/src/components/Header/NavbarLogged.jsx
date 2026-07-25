import React from "react";
import { useNavigate } from "react-router-dom";

function NavbarLogged() {
  const navigate = useNavigate();

  const links = [
    { name: "Home", path: "/" },
    { name: "Explore", path: "/explore" },
    { name: "Itinerary Planner", path: "/itineraryplanner" },
    { name: "Map View", path: "/mapview" },
    { name: "Dashboard", path: "/dashboard" },
  ];

  // Inline hover effect for links
  const handleMouseEnter = (e) => {
    e.target.style.color = "#FDCB58";
    e.target.style.transform = "translateY(-3px)";
  };

  const handleMouseLeave = (e) => {
    e.target.style.color = "#eaeaea";
    e.target.style.transform = "translateY(0)";
  };

  // Logout handler
  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn"); // Clear login flag
    localStorage.removeItem("user"); // Clear user info
    navigate("/login");
  };

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "95%",
        height:"10%",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "15px 50px",
        background: "rgba(15, 15, 20, 0.85)",
        backdropFilter: "blur(12px)",
        color: "#fff",
        zIndex: 100,
        fontFamily: "'Poppins', sans-serif",
        boxShadow: "0 6px 25px rgba(0,0,0,0.3)",
      }}
    >
      {/* Logo */}
      <h1
        onClick={() => navigate("/dashboard")}
        style={{
          fontSize: "2rem",
          color: "#FDCB58",
          fontWeight: "700",
          letterSpacing: "1.2px",
          cursor: "pointer",
          transition: "transform 0.3s ease",
        }}
        onMouseEnter={(e) => (e.target.style.transform = "scale(1.1)")}
        onMouseLeave={(e) => (e.target.style.transform = "scale(1)")}
      >
        TripTrek
      </h1>

      {/* Navigation Links */}
      <div
        style={{
          display: "flex",
          gap: "35px",
          fontSize: "1.1rem",
          flexWrap: "wrap",
          alignItems: "center",
        }}
      >
        {links.map((link, index) => (
          <span
            key={index}
            style={{
              color: "#eaeaea",
              textDecoration: "none",
              cursor: "pointer",
              fontWeight: "500",
              transition: "color 0.3s ease, transform 0.25s ease",
            }}
            onClick={() => navigate(link.path)}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            {link.name}
          </span>
        ))}

        {/* Logout Button */}
        <button
          onClick={handleLogout}
          style={{
            padding: "8px 15px",
            backgroundColor: "#FDCB58",
            color: "#000",
            border: "none",
            borderRadius: "6px",
            fontWeight: "600",
            cursor: "pointer",
            transition: "background 0.3s ease",
          }}
          onMouseEnter={(e) => (e.target.style.backgroundColor = "#fff")}
          onMouseLeave={(e) => (e.target.style.backgroundColor = "#FDCB58")}
        >
          Logout
        </button>
      </div>
    </nav>
  );
}

export default NavbarLogged;
