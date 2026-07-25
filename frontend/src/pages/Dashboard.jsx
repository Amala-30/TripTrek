import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FaMapMarkedAlt, FaSuitcase, FaCalendarAlt, FaInfoCircle } from "react-icons/fa";
import profilePic from "../assets/images/prof.jpg";
import ChatBot from "../pages/ChatBotPage";
import MyBooking from "./MyBooking";

// --- Theme Colors ---
const COLOR_PRIMARY = "#FDCB58";
const COLOR_SECONDARY = "#1e1e2f";
const COLOR_BACKGROUND = "#f8f9fa";
const COLOR_CARD_BG = "#ffffff";
const COLOR_TEXT = "#343a40";

function Dashboard() {
  const [user, setUser] = useState(null);
  const [query, setQuery] = useState("");
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const accessKey = "XL1uWI8Bg3voSUEjkDVMmJCPuwdesLsiw2lrLr8bLMc"; // Unsplash API Key

  // Load user info from localStorage
  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (storedUser) {
      setUser({
        name: storedUser.name || "Adventurer",
        email: storedUser.email || "not.provided@triptrek.com",
        profilePic: storedUser.profilePic || profilePic,
      });
    } else {
      setUser({
        name: "Guest",
        email: "Not logged in",
        profilePic,
      });
    }
  }, []);

  // Fetch travel photos
  const fetchPhotos = async () => {
    if (!accessKey) {
      setError("Unsplash Access Key is missing.");
      return;
    }

    setLoading(true);
    setError("");
    try {
      const response = await fetch(
        `https://api.unsplash.com/search/photos?query=${query || "travel adventure"}&per_page=12&client_id=${accessKey}`
      );
      const data = await response.json();

      if (data.results && data.results.length > 0) {
        setPhotos(data.results);
      } else {
        setPhotos([]);
        setError("No photos found.");
      }
    } catch (err) {
      console.error(err);
      setError("Failed to fetch photos.");
      setPhotos([]);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchPhotos();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchPhotos();
  };

  if (!user)
    return (
      <div style={{ padding: "50px", textAlign: "center", color: COLOR_TEXT }}>
        Loading user info...
      </div>
    );

  return (
    <div
      style={{
        minHeight: "100%",
        display: "flex",
        flexDirection: "column",
        fontFamily: "'Poppins', sans-serif",
        background: COLOR_BACKGROUND,
        padding: "80px 4vw 40px",
        
        // --- START OF REQUESTED STYLE CHANGE ---
        position: 'relative', // Ensures 'top' is relative to its normal position
        top: "20px",           // Added: Pushes content down by 10% of the viewport height
        // --- END OF REQUESTED STYLE CHANGE ---
        
      }}
    >
      {/* --- PROFILE CARD --- */}
      <div
        style={{
          display: window.innerWidth < 600 ? "column" : "row",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: "40px",
          background: COLOR_SECONDARY,
          padding: "25px 35px",
          borderRadius: "15px",
          color: COLOR_CARD_BG,
        
          boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "25px" }}>
          <div
            style={{
              border: `3px solid ${COLOR_PRIMARY}`,
              borderRadius: "50%",
              padding: "2px",
            }}
          >
            <img
              src={user.profilePic}
              alt="Profile"
              style={{
                borderRadius: "50%",
                width: "90px",
                height: "90px",
                objectFit: "cover",
              }}
            />
          </div>
          <div>
            <h2 style={{ margin: 0, fontSize: "2rem", fontWeight: "700" }}>
              Welcome back, {user.name} 👋
            </h2>
            <p style={{ margin: 0, color: COLOR_PRIMARY }}>{user.email}</p>
          </div>
        </div>

      
      </div>

      {/* --- QUICK NAVIGATION --- */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
          gap: "20px",
          marginBottom: "40px",
        }}
      >
        {[
          { icon: <FaMapMarkedAlt size={30} color={COLOR_PRIMARY} />, label: "Explore Destinations", link: "/explore" },
          { icon: <FaSuitcase size={30} color={COLOR_PRIMARY} />, label: "Itinerary Planner", link: "/itineraryplanner" },
          { icon: <FaCalendarAlt size={30} color={COLOR_PRIMARY} />, label: "My Bookings", link: "/mybooking" },
          { icon: <FaMapMarkedAlt size={30} color={COLOR_PRIMARY} />, label: "Map View", link: "/mapview" },
          { icon: <FaInfoCircle size={30} color={COLOR_PRIMARY} />, label: "About TripTrek", link: "/about" },
        ].map((card, idx) => (
          <div
            key={idx}
            onClick={() => navigate(card.link)}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: "15px",
              background: COLOR_CARD_BG,
              padding: "30px 20px",
              borderRadius: "15px",
              cursor: "pointer",
              boxShadow: "0 4px 15px rgba(0,0,0,0.08)",
              textAlign: "center",
              color: COLOR_TEXT,
              borderBottom: `4px solid ${COLOR_PRIMARY}`,
              transition: "transform 0.3s, box-shadow 0.3s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-8px)";
              e.currentTarget.style.boxShadow = "0 15px 30px rgba(0,0,0,0.15)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 4px 15px rgba(0,0,0,0.08)";
            }}
          >
            {card.icon}
            <span style={{ fontWeight: "600", fontSize: "1.05rem" }}>{card.label}</span>
          </div>
        ))}
      </div>

      {/* --- PHOTO GALLERY --- */}
      <h3
        style={{
          marginBottom: "20px",
          fontSize: "1.6rem",
          color: COLOR_SECONDARY,
          borderBottom: `2px solid ${COLOR_PRIMARY}`,
          paddingBottom: "10px",
        }}
      >
        Explore Travel Photos 🖼️
      </h3>

      <form
        onSubmit={handleSearch}
        style={{
          display: "flex",
          gap: "10px",
          marginBottom: "30px",
          background: COLOR_CARD_BG,
          padding: "15px",
          borderRadius: "10px",
          boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
        }}
      >
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search for destinations..."
          style={{
            flex: 1,
            padding: "12px 15px",
            borderRadius: "8px",
            border: "1px solid #ddd",
            fontSize: "1rem",
            outlineColor: COLOR_PRIMARY,
          }}
        />
        <button
          type="submit"
          style={{
            padding: "10px 20px",
            borderRadius: "8px",
            backgroundColor: COLOR_PRIMARY,
            color: COLOR_SECONDARY,
            fontWeight: "600",
            cursor: "pointer",
            border: "none",
            transition: "all 0.3s",
          }}
        >
          Search
        </button>
      </form>

      {loading && <p style={{ textAlign: "center", color: COLOR_SECONDARY }}>Loading photos...</p>}
      {error && <p style={{ textAlign: "center", color: "#dc3545" }}>{error}</p>}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "25px",
        }}
      >
        {photos.map((photo) => (
          <div
            key={photo.id}
            style={{
              borderRadius: "15px",
              overflow: "hidden",
              boxShadow: "0 6px 15px rgba(0,0,0,0.1)",
              position: "relative",
              transition: "transform 0.3s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-5px)")}
            onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
          >
            <img
              src={photo.urls.regular}
              alt={photo.alt_description || "Travel photo"}
              style={{ width: "100%", height: "250px", objectFit: "cover", display: "block" }}
            />
            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                background: "linear-gradient(to top, rgba(30,30,47,0.9), rgba(30,30,47,0))",
                color: "#fff",
                padding: "15px",
                fontSize: "0.9rem",
              }}
            >
              Photo by: {photo.user.name}
            </div>
          </div>
        ))}
      </div>

      {/* ChatBot */}
      <ChatBot />
    </div>
  );
}

export default Dashboard;