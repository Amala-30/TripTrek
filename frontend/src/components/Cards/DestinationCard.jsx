import React, { useState } from "react";

// DestinationCard component
const DestinationCard = ({ destination, onToggleSave, isSaved }) => {
  const [isHovered, setIsHovered] = useState(false);

  if (!destination) return null; // Safety check

  return (
    <div
      style={{
        backgroundColor: "#ffffff",
        borderRadius: "10px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
        overflow: "hidden",
        transition: "transform 0.3s, box-shadow 0.3s",
        transform: isHovered ? "translateY(-5px)" : "translateY(0)",
        cursor: "pointer",
        display: "flex",
        flexDirection: "column",
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Destination Image */}
      <img
        src={destination.imageUrl || "https://via.placeholder.com/400x300"} // fallback image
        alt={destination.name}
        style={{ width: "100%", height: "180px", objectFit: "cover" }}
      />

      {/* Card Content */}
      <div style={{ padding: "15px", flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
        <div style={{ marginBottom: "10px" }}>
          <h4 style={{ margin: 0, color: "#1e1e2f" }}>{destination.name}</h4>
          <span style={{ fontSize: "0.8rem", fontWeight: "600", color: "#6c757d" }}>
            {destination.category}
          </span>
        </div>

        <p style={{ fontSize: "0.9rem", color: "#343a40", marginBottom: "15px" }}>
          {destination.notes}
        </p>

        <button
          onClick={() => onToggleSave(destination)}
          style={{
            padding: "8px 15px",
            backgroundColor: isSaved ? "#dc3545" : "#FDCB58",
            color: isSaved ? "#ffffff" : "#1e1e2f",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
            fontWeight: "600",
            transition: "background 0.3s",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {isSaved ? "Remove from Itinerary" : "Add to Itinerary"}
        </button>
      </div>
    </div>
  );
};

export default DestinationCard;
