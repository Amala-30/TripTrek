import React, { useEffect, useState } from "react";
import NavbarLogged from "../components/Header/NavbarLogged";

const UNSPLASH_ACCESS_KEY = "XL1uWI8Bg3voSUEjkDVMmJCPuwdesLsiw2lrLr8bLMc"; 

function About() {
  const [bgImage, setBgImage] = useState("");

  // Fetch a random travel image from Unsplash
  useEffect(() => {
    async function fetchImage() {
      try {
        const response = await fetch(
          `https://api.unsplash.com/photos/random?query=travel,destination&orientation=landscape&client_id=${UNSPLASH_ACCESS_KEY}`
        );
        const data = await response.json();
        setBgImage(data.urls.full);
      } catch (err) {
        console.error("Error fetching Unsplash image:", err);
        setBgImage(
          "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1950&q=80"
        ); // fallback image
      }
    }
    fetchImage();
  }, []);

  const containerStyle = {
    minHeight: "100vh",
    fontFamily: "'Poppins', sans-serif",
    color: "#fff",
    background: `linear-gradient(to bottom, rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url(${bgImage}) center/cover no-repeat`,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    textAlign: "center",
    padding: "0 20px",
    transition: "background 0.5s ease-in-out",
  };

  const headingStyle = {
    fontSize: "3rem",
    fontWeight: "700",
    marginBottom: "20px",
    color: "#FDCB58",
    textShadow: "2px 2px 8px rgba(0,0,0,0.7)",
  };

  const paragraphStyle = {
    fontSize: "1.5rem",
    maxWidth: "900px",
    lineHeight: "2rem",
    color: "#fff",
    textShadow: "1px 1px 6px rgba(0,0,0,0.6)",
    marginBottom: "30px",
  };

  const featureBoxStyle = {
    display: "flex",
    justifyContent: "center",
    flexWrap: "wrap",
    gap: "20px",
    marginTop: "40px",
  };

  const featureCard = {
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    padding: "20px",
    borderRadius: "15px",
    backdropFilter: "blur(8px)",
    width: "250px",
    textAlign: "center",
    transition: "transform 0.3s ease, box-shadow 0.3s ease",
    cursor: "pointer",
  };

  const featureCardHover = {
    transform: "translateY(-10px)",
    boxShadow: "0 10px 25px rgba(0,0,0,0.5)",
  };

  return (
    <div style={containerStyle}>
      <NavbarLogged />
      <h1 style={headingStyle}>About TripTrek</h1>
      <p style={paragraphStyle}>
        TripTrek is your ultimate travel companion. Explore amazing destinations,
        plan personalized itineraries, and discover hidden gems for your next
        adventure.
      </p>

      <div style={featureBoxStyle}>
        {["Explore Destinations", "Plan Trips", "Create Itineraries"].map(
          (feature, index) => (
            <div
              key={index}
              style={featureCard}
              onMouseEnter={(e) =>
                Object.assign(e.currentTarget.style, featureCardHover)
              }
              onMouseLeave={(e) =>
                Object.assign(e.currentTarget.style, featureCard)
              }
            >
              <h3 style={{ marginBottom: "10px", fontWeight: "700" }}>
                {feature}
              </h3>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed
                lacinia, nunc at pulvinar.
              </p>
            </div>
          )
        )}
      </div>
    </div>
  );
}

export default About;
