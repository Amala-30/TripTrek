import React from "react";
import { useNavigate } from "react-router-dom";

function Footer({ isLoggedIn = false }) {
  const navigate = useNavigate();

  // Links for Quick Access
  const links = [
    { label: "Home", path: "/" },
    { label: "Explore", path: "/explore", requiresLogin: true },
    { label: "About", path: "/about", requiresLogin: false },
    { label: "Dashboard", path: "/dashboard", requiresLogin: true },
  ];

  const handleNavigation = (link) => {
    if (link.requiresLogin && !isLoggedIn) {
      // Redirect to login if not logged in
      navigate("/login");
      return;
    }
    navigate(link.path);
  };

  return (
    <footer
      style={{
        backgroundColor: "#0b0b0bff",
        color: "#f5f5f5",
        padding: "60px 80px 30px",
        fontFamily: "'Poppins', sans-serif",
        marginTop: "auto",
        borderTop: "2px solid rgba(248,182,3,0.3)",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "40px",
          marginBottom: "40px",
        }}
      >
        {/* About Section */}
        <div style={{ flex: "1", minWidth: "220px" }}>
          <h3
            style={{
              color: "#f8b603ff",
              marginBottom: "15px",
              fontSize: "1.3rem",
              fontWeight: "600",
            }}
          >
            About TripTrek
          </h3>
          <p style={{ lineHeight: "1.7", color: "#dcdcdc", fontSize: "0.95rem" }}>
            TripTrek helps you explore destinations, plan your itinerary, and
            discover hidden gems around the world. We make travel simple,
            personalized, and inspiring for every adventurer.
          </p>
        </div>

        {/* Quick Links */}
        <div style={{ flex: "1", minWidth: "180px" }}>
          <h3
            style={{
              color: "#f8b603ff",
              marginBottom: "15px",
              fontSize: "1.3rem",
              fontWeight: "600",
            }}
          >
            Quick Links
          </h3>
          <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
            {links.map((link, index) => (
              <li
                key={index}
                style={{
                  marginBottom: "10px",
                  cursor: "pointer",
                  color: "#dcdcdc",
                  transition: "color 0.3s",
                }}
                onClick={() => handleNavigation(link)}
                onMouseEnter={(e) => (e.target.style.color = "#f8b603ff")}
                onMouseLeave={(e) => (e.target.style.color = "#dcdcdc")}
              >
                {link.label}
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div style={{ flex: "1", minWidth: "220px" }}>
          <h3
            style={{
              color: "#f8b603ff",
              marginBottom: "15px",
              fontSize: "1.3rem",
              fontWeight: "600",
            }}
          >
            Contact Us
          </h3>
          <p style={{ color: "#dcdcdc", marginBottom: "6px" }}>✉️ support@triptrek.com</p>
          <p style={{ color: "#dcdcdc", marginBottom: "6px" }}>📞 +91 98765 43210</p>
          <p style={{ color: "#dcdcdc" }}>📍 Chennai, India</p>
        </div>
      </div>

      {/* Bottom line */}
      <div
        style={{
          borderTop: "1px solid rgba(255,255,255,0.1)",
          textAlign: "center",
          paddingTop: "15px",
          color: "#aaa",
          fontSize: "0.9rem",
        }}
      >
        © {new Date().getFullYear()} TripTrek — All Rights Reserved 🌍
      </div>
    </footer>
  );
}

export default Footer;
