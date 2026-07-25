import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const MyItineraries = () => {
  const navigate = useNavigate();
  const [savedTrips, setSavedTrips] = useState([]);

  useEffect(() => {
    const trips = JSON.parse(localStorage.getItem("triptrek_itinerary")) || [];
    setSavedTrips(trips);
  }, []);

  const removeTrip = (id) => {
    const updated = savedTrips.filter(trip => trip.id !== id);
    setSavedTrips(updated);
    localStorage.setItem("triptrek_itinerary", JSON.stringify(updated));
  };

  return (
    <div style={{ fontFamily: "'Poppins', sans-serif", minHeight: "100vh", background: "#f8f9fa", paddingTop: "90px" }}>
      <h1 style={{ textAlign: "center", fontSize: "2.5rem", color: "#1e1e2f", marginBottom: "40px" }}>
        My Itineraries
      </h1>

      {savedTrips.length === 0 ? (
        <div style={{ textAlign: "center", color: "#6c757d", marginTop: "50px" }}>
          <p style={{ fontSize: "1.2rem" }}>No trip data found 😕</p>
          <button
            onClick={() => navigate("/explore")}
            style={{
              marginTop: "20px",
              padding: "12px 25px",
              background: "#FDCB58",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              fontWeight: "600",
              transition: "background 0.3s",
            }}
            onMouseEnter={(e) => (e.target.style.background = "#e6a700")}
            onMouseLeave={(e) => (e.target.style.background = "#FDCB58")}
          >
            Explore Destinations
          </button>
        </div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "25px", padding: "0 50px" }}>
          {savedTrips.map((trip) => (
            <div
              key={trip.id}
              style={{
                background: "#fff",
                borderRadius: "12px",
                overflow: "hidden",
                boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
                transition: "transform 0.3s",
              }}
            >
              <img src={trip.imageUrl} alt={trip.name} style={{ width: "100%", height: "180px", objectFit: "cover" }} />
              <div style={{ padding: "20px" }}>
                <h2 style={{ margin: "0 0 10px 0", color: "#1e1e2f" }}>{trip.name}</h2>
                <p style={{ fontSize: "0.9rem", color: "#6c757d", marginBottom: "8px" }}>
                  Category: <strong>{trip.category}</strong>
                </p>
                {trip.bestTime && (
                  <p style={{ fontSize: "0.9rem", color: "#6c757d", marginBottom: "8px" }}>
                    Best Time: <strong>{trip.bestTime}</strong>
                  </p>
                )}
                {trip.places && (
                  <p style={{ fontSize: "0.9rem", color: "#6c757d", marginBottom: "10px" }}>
                    Places: {trip.places.join(", ")}
                  </p>
                )}
                {trip.notes && (
                  <p style={{ fontSize: "0.9rem", color: "#343a40", marginBottom: "15px" }}>
                    {trip.notes}
                  </p>
                )}
                <button
                  onClick={() => removeTrip(trip.id)}
                  style={{
                    padding: "8px 15px",
                    background: "#dc3545",
                    color: "#fff",
                    border: "none",
                    borderRadius: "6px",
                    cursor: "pointer",
                    fontWeight: "600",
                    transition: "background 0.3s",
                  }}
                  onMouseEnter={(e) => (e.target.style.background = "#c82333")}
                  onMouseLeave={(e) => (e.target.style.background = "#dc3545")}
                >
                  Remove Trip
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyItineraries;
