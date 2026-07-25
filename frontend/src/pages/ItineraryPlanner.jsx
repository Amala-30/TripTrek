import React, { useEffect, useState } from "react";
import { useNavigate, useLocation, Routes, Route } from "react-router-dom";
import { FaArrowLeft, FaMapMarkerAlt, FaInfoCircle, FaTimes, FaGlobeAmericas, FaClock } from "react-icons/fa";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// --- FIX: Import Leaflet Default Marker Icons ---
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

// --- COLOR PALETTE ---
const COLOR_PRIMARY = "#25C685"; // A vibrant green/mint for a fresh travel feel
const COLOR_SECONDARY = "#1E2A3A"; // Deep navy/charcoal for strong text
const COLOR_CARD_BG = "#FFFFFF";
const COLOR_LIGHT_TEXT = "#6B778C"; // Muted grey for secondary text
const COLOR_GREY_LIGHT = "#F4F7F9"; // Very light background for contrast elements
const COLOR_BACKGROUND = "#ECF0F3"; // Light blue-grey background
const COLOR_ACCENT = "#FFD166"; // A warm accent color (e.g., gold)

const UNSPLASH_ACCESS_KEY = "XL1uWI8Bg3voSUEjkDVMmJCPuwdesLsiw2lrLr8bLMc";

// Define the height of your (assumed) fixed navbar
const NAVBAR_HEIGHT = "90px"; 

// Fix Leaflet default icon issue
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});


// --- Helper to fetch Unsplash image ---
const fetchUnsplashImage = async (query) => {
  try {
    const res = await fetch(
      `https://api.unsplash.com/search/photos?query=${encodeURIComponent(query)}&per_page=1&client_id=${UNSPLASH_ACCESS_KEY}`
    );
    const data = await res.json();
    if (data.results && data.results[0]) {
      const photo = data.results[0];
      return {
        url: photo.urls.small,
        location: photo.location?.title || 'Location not specified by photographer',
        photographer: photo.user?.name || 'Unsplash User'
      };
    }
    return {
      url: `https://source.unsplash.com/400x300/?${query.split(",")[0].toLowerCase().trim()}`,
      location: 'Default Image Location',
      photographer: 'Unsplash Default'
    };
  } catch (e) {
    return {
      url: `https://source.unsplash.com/400x300/?${query.split(",")[0].toLowerCase().trim()}`,
      location: 'Default Image Location',
      photographer: 'Unsplash Default'
    };
  }
};

// --- DESTINATIONS DATA (Structure maintained) ---
const simpleDestinations = [
  { id: 1, name: "Paris, France", category: "City", bestTime: "Apr-Jun", special: "Romantic city, art & history", lat: 48.8566, lng: 2.3522 },
  { id: 2, name: "Kyoto, Japan", category: "Historical", bestTime: "Mar-May", special: "Temples & cherry blossoms", lat: 35.0116, lng: 135.7681 },
  { id: 3, name: "Rio de Janeiro, Brazil", category: "Beaches", bestTime: "Dec-Mar", special: "Beaches & carnival", lat: -22.9068, lng: -43.1729 },
  { id: 4, name: "Swiss Alps, Switzerland", category: "Mountains", bestTime: "Jun-Sep", special: "Hiking & skiing", lat: 46.8182, lng: 8.2275 },
  { id: 5, name: "New York, USA", category: "City", bestTime: "Apr-Jun, Sep-Nov", special: "City sightseeing", lat: 40.7128, lng: -74.006 },
  { id: 6, name: "Bali, Indonesia", category: "Beaches", bestTime: "Apr-Oct", special: "Tropical paradise", lat: -8.3405, lng: 115.0920 },
  { id: 7, name: "Rome, Italy", category: "Historical", bestTime: "Apr-Jun, Sep-Oct", special: "Ancient history", lat: 41.9028, lng: 12.4964 },
  { id: 8, name: "Patagonia, Chile", category: "Adventure", bestTime: "Nov-Mar", special: "Trekking & glaciers", lat: -49.3280, lng: -72.3461 },
  { id: 9, name: "Himalayas, Nepal", category: "Mountains", bestTime: "Mar-May, Sep-Nov", special: "Highest peaks", lat: 28.5983, lng: 83.9311 },
  { id: 10, name: "Great Barrier Reef, Australia", category: "Beaches", bestTime: "Jun-Nov", special: "Diving & snorkeling", lat: -18.2871, lng: 147.6992 },
];

const destinations = [
  {
    id: 1,
    name: "Paris, France",
    category: "City",
    bestTime: "Apr-Jun",
    special: "Romantic city, art & history",
    about: "Paris, the 'City of Love,' is famous for its iconic Eiffel Tower, Louvre Museum, and sophisticated fashion. It's a global center for art, romance, and culture.",
    lat: 48.8566,
    lng: 2.3522,
    itinerary: [
      { id: 101, day: 1, time: "9:00 AM", title: "Eiffel Tower Visit", description: "Ascend to the top for panoramic city views. Book your tickets in advance to skip the long queue!", imageQuery: "Eiffel Tower" },
      { id: 102, day: 1, time: "1:00 PM", title: "Louvre Museum", description: "Explore the vast collection including the Mona Lisa, Venus de Milo, and Winged Victory of Samothrace.", imageQuery: "Louvre Museum exterior" },
      { id: 103, day: 2, time: "10:00 AM", title: "Notre Dame & Seine River Cruise", description: "View the historic cathedral exterior and enjoy a relaxing cruise along the Seine.", imageQuery: "Notre Dame Cathedral" },
      { id: 104, day: 2, time: "6:00 PM", title: "Montmartre Dinner", description: "Wander the artistic streets of Montmartre and enjoy a classic French dinner.", imageQuery: "Montmartre streets" },
    ],
  },
  ...simpleDestinations.filter(d => d.id !== 1).map(d => ({
    ...d,
    about: d.special,
    itinerary: [
      { id: d.id*100+1, day: 1, time: "9:00 AM", title: `Explore ${d.name.split(',')[0]} Main Sight`, description: `The highlight attraction of ${d.name.split(',')[0]} is a must-see.`, imageQuery: d.name.split(',')[0] + ' landmark' },
      { id: d.id*100+2, day: 2, time: "2:00 PM", title: `Try local cuisine`, description: "Enjoy a fantastic authentic food experience at a highly-rated local restaurant.", imageQuery: d.name.split(',')[0] + ' food' }
    ]
  }))
];

// --- MAIN PAGE ---
const ItineraryMain = () => {
  const navigate = useNavigate();
  const [trips, setTrips] = useState([]);

  useEffect(() => {
    const fetchCoverImages = async () => {
      // Simulate a loading delay for better UX
      await new Promise(resolve => setTimeout(resolve, 500)); 
      
      const tripsWithImages = await Promise.all(
        destinations.map(async (dest) => {
          const imageDetails = await fetchUnsplashImage(dest.name);
          return { ...dest, coverImage: imageDetails.url };
        })
      );
      setTrips(tripsWithImages);
    };
    fetchCoverImages();
  }, []);

  const openTripDetail = (trip) => {
    navigate("detail", { state: { tripData: trip } });
  };
  
  const CardStyle = {
    background: COLOR_CARD_BG,
    borderRadius: "16px",
    overflow: "hidden",
    boxShadow: "0 10px 30px rgba(30, 42, 58, 0.15)",
    transition: "transform 0.4s cubic-bezier(0.25, 0.8, 0.25, 1), box-shadow 0.4s",
    border: `1px solid ${COLOR_GREY_LIGHT}`,
  };

  const onMouseEnter = (e) => {
    e.currentTarget.style.transform = "translateY(-8px) scale(1.02)";
    e.currentTarget.style.boxShadow = "0 20px 40px rgba(30, 42, 58, 0.25)";
  };

  const onMouseLeave = (e) => {
    e.currentTarget.style.transform = "translateY(0) scale(1)";
    e.currentTarget.style.boxShadow = "0 10px 30px rgba(30, 42, 58, 0.15)";
  };

  return (
    // FIX 1: Adjusted paddingTop to account for the fixed navbar
    <div style={{ fontFamily: "'Poppins', sans-serif", paddingTop: `calc(${NAVBAR_HEIGHT} + 30px)`, minHeight: "100vh", background: COLOR_BACKGROUND, paddingBottom: "50px" }}>
      
      {/* Simulation of a Fixed Navbar (to show context) */}
      <div style={{ position: 'fixed', top: 0, left: 0, right: 0, height: NAVBAR_HEIGHT, background: `linear-gradient(90deg, ${COLOR_SECONDARY} 0%, #3a506b 100%)`, boxShadow: '0 4px 15px rgba(0,0,0,0.2)', zIndex: 50 }}>
        <h1 style={{ textAlign: "center", fontSize: "2.2rem", color: COLOR_CARD_BG, margin: "0", lineHeight: NAVBAR_HEIGHT, letterSpacing: "2px" }}>
          🌍 Travel Planner
        </h1>
      </div>
      
      <h2 style={{ textAlign: "center", fontSize: "1.6rem", color: COLOR_SECONDARY, marginBottom: "50px", fontWeight: 300 }}>
        Select your next great escape
      </h2>

      {/* Grid Container */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "30px", padding: "0 8%", maxWidth: '1400px', margin: '0 auto' }}>
        {trips.length === 0 ? (
          <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '50px' }}>
            <h3 style={{ color: COLOR_SECONDARY }}>Loading amazing destinations... ✈️</h3>
          </div>
        ) : (
          trips.map((trip) => (
            <div
              key={trip.id}
              onClick={() => openTripDetail(trip)}
              style={{ ...CardStyle, cursor: "pointer" }}
              onMouseEnter={onMouseEnter}
              onMouseLeave={onMouseLeave}
            >
              <div style={{ height: "220px", overflow: "hidden" }}>
                <img src={trip.coverImage} alt={trip.name} style={{ width: "100%", height: "100%", objectFit: "cover", transition: 'transform 0.5s' }} />
              </div>
              <div style={{ padding: "20px" }}>
                <h2 style={{ margin: "0 0 8px 0", color: COLOR_SECONDARY, fontSize: "1.5rem", borderBottom: `2px solid ${COLOR_ACCENT}`, paddingBottom: '5px' }}>{trip.name}</h2>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px', fontSize: '0.9rem' }}>
                    <p style={{ color: COLOR_PRIMARY, margin: '0' }}><FaGlobeAmericas /> **{trip.category}**</p>
                    <p style={{ color: COLOR_LIGHT_TEXT, margin: '0' }}><FaClock /> {trip.bestTime}</p>
                </div>
                <p style={{ fontSize: "1rem", color: COLOR_LIGHT_TEXT, margin: '0', fontStyle: 'italic' }}>"{trip.special}"</p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

// --- ACTIVITY DETAIL MODAL ---
const ActivityDetailModal = ({ item, onClose }) => {
  const [imageDetails, setImageDetails] = useState(null);

  useEffect(() => {
    const fetchDetails = async () => {
      // FIX 2: Activity-specific image fetched using API
      if (item.imageQuery) {
        const details = await fetchUnsplashImage(item.imageQuery);
        setImageDetails(details);
      }
    };
    fetchDetails();
  }, [item.imageQuery]);

  const modalBackdropStyle = {
    position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
    backgroundColor: 'rgba(30, 42, 58, 0.85)',
    display: 'flex', justifyContent: 'center', alignItems: 'center',
    zIndex: 1000,
    backdropFilter: 'blur(5px)',
    animation: 'fadeIn 0.3s ease-out'
  };

  const modalContentStyle = {
    backgroundColor: COLOR_CARD_BG, padding: '0', borderRadius: '20px',
    maxWidth: '800px', width: '90%', maxHeight: '90vh', overflowY: 'auto',
    boxShadow: '0 25px 50px rgba(0, 0, 0, 0.5)',
    transform: 'scale(1)',
    transition: 'transform 0.3s ease-out',
    animation: 'slideUp 0.3s ease-out'
  };

  const imageStyle = { 
    width: "100%", height: "350px", objectFit: "cover", 
    borderTopLeftRadius: "20px", borderTopRightRadius: "20px",
    boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
  };
  
  return (
    <div style={modalBackdropStyle}>
      <div style={modalContentStyle}>
        
        {/* Close Button */}
        <button 
          onClick={onClose} 
          style={{ 
            position: 'absolute', top: '20px', right: '20px', 
            background: COLOR_PRIMARY, border: 'none', 
            color: COLOR_CARD_BG, fontSize: '1.2rem', 
            cursor: 'pointer', width: '40px', height: '40px', 
            borderRadius: '50%', boxShadow: '0 2px 10px rgba(0,0,0,0.3)', 
            transition: 'background 0.2s', zIndex: 1001 
          }}
          onMouseEnter={(e) => e.currentTarget.style.background = COLOR_SECONDARY}
          onMouseLeave={(e) => e.currentTarget.style.background = COLOR_PRIMARY}
        >
          <FaTimes />
        </button>

        {/* Image Section */}
        {imageDetails?.url && (
          <img src={imageDetails.url} alt={item.title} style={imageStyle} />
        )}

        {/* Content Section */}
        <div style={{ padding: '30px', paddingTop: imageDetails?.url ? '15px' : '30px' }}>
            <h2 style={{ color: COLOR_SECONDARY, margin: '0 0 10px 0', borderBottom: `3px solid ${COLOR_ACCENT}`, paddingBottom: '5px' }}>
                {item.title}
            </h2>
            
            <p style={{ color: COLOR_SECONDARY, fontSize: '1.1rem', marginBottom: '20px', lineHeight: '1.6' }}>
                **Description:** {item.description}
            </p>

            <div style={{ display: 'flex', gap: '20px', marginBottom: '20px' }}>
                <span style={{ padding: '5px 10px', background: COLOR_PRIMARY, color: COLOR_CARD_BG, borderRadius: '20px', fontSize: '0.9rem', fontWeight: 'bold' }}>
                    <FaClock style={{ marginRight: '5px' }} /> {item.time}
                </span>
                <span style={{ padding: '5px 10px', background: COLOR_SECONDARY, color: COLOR_CARD_BG, borderRadius: '20px', fontSize: '0.9rem', fontWeight: 'bold' }}>
                    Day {item.day}
                </span>
            </div>

            {imageDetails && (
            <div style={{ background: COLOR_GREY_LIGHT, padding: '20px', borderRadius: '12px', border: `1px solid ${COLOR_PRIMARY}` }}>
                <h4 style={{ color: COLOR_SECONDARY, margin: '0 0 10px 0', display: 'flex', alignItems: 'center' }}>
                    <FaInfoCircle style={{ marginRight: '8px', color: COLOR_PRIMARY }} /> Image Source Details
                </h4>
                <p style={{ margin: '5px 0', fontSize: '0.95rem', color: COLOR_LIGHT_TEXT }}>
                    <FaMapMarkerAlt style={{ marginRight: '8px', color: COLOR_ACCENT }} /> **Location:** {imageDetails.location}
                </p>
                <p style={{ margin: '5px 0', fontSize: '0.95rem', color: COLOR_LIGHT_TEXT }}>
                    <FaGlobeAmericas style={{ marginRight: '8px', color: COLOR_ACCENT }} /> **Photographer:** {imageDetails.photographer}
                </p>
            </div>
            )}
        </div>
      </div>
    </div>
  );
};

// --- DETAIL PAGE WITH LEAFLET MAP ---
const ItineraryDetail = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const tripData = state?.tripData;
  const [selectedActivity, setSelectedActivity] = useState(null);
  const days = tripData?.itinerary ? [...new Set(tripData.itinerary.map(item => item.day))] : [];

  if (!tripData) {
    return (
      <div style={{ padding: "50px", textAlign: "center", background: COLOR_BACKGROUND, minHeight: '100vh' }}>
        <h2 style={{color: COLOR_SECONDARY}}>No trip data found 😕</h2>
        <button
          onClick={() => navigate("/itinerary")}
          style={{ 
            marginTop: "30px", padding: "12px 25px", 
            background: COLOR_PRIMARY, color: COLOR_CARD_BG, 
            border: "none", borderRadius: "8px", cursor: "pointer", 
            fontWeight: 'bold', fontSize: '1rem', transition: 'background 0.3s' 
          }}
          onMouseEnter={(e) => e.currentTarget.style.background = '#1dae75'}
          onMouseLeave={(e) => e.currentTarget.style.background = COLOR_PRIMARY}
        >
          <FaArrowLeft style={{marginRight: '8px'}} /> Back to Itineraries
        </button>
      </div>
    );
  }

  // Activity Item Style
  const activityItemStyle = {
    marginBottom: "15px", padding: "15px", 
    backgroundColor: COLOR_GREY_LIGHT, 
    borderRadius: "10px", cursor: 'pointer', 
    transition: 'all 0.3s', 
    borderLeft: `5px solid transparent`,
    boxShadow: '0 2px 10px rgba(0,0,0,0.05)' // Added subtle shadow
  };

  const activityHover = (e) => {
    e.currentTarget.style.backgroundColor = '#E0E0E0';
    e.currentTarget.style.borderLeft = `5px solid ${COLOR_PRIMARY}`;
    e.currentTarget.style.transform = 'translateX(5px)'; // Added slight movement
  };

  const activityLeave = (e) => {
    e.currentTarget.style.backgroundColor = COLOR_GREY_LIGHT;
    e.currentTarget.style.borderLeft = `5px solid transparent`;
    e.currentTarget.style.transform = 'translateX(0)';
  };


  return (
    // FIX 1: Ensure the Detail page content also sits below the fixed navbar.
    <div style={{ backgroundColor: COLOR_BACKGROUND, minHeight: "100vh", padding: `calc(${NAVBAR_HEIGHT} + 5px) 5% 40px`, fontFamily: "'Poppins', sans-serif" }}>
      
      {/* Back Button - Positioned correctly below the navbar */}
      <button
        onClick={() => navigate(-1)}
        style={{ 
          marginBottom: "30px", 
          background: COLOR_SECONDARY, 
          color: COLOR_CARD_BG, 
          border: "none", 
          padding: '10px 15px',
          borderRadius: '5px',
          fontWeight: "bold", 
          cursor: "pointer",
          fontSize: '1rem',
          transition: 'background 0.3s',
          // Removed fixed/absolute positioning to keep it in the normal flow
        }}
        onMouseEnter={(e) => e.currentTarget.style.background = COLOR_PRIMARY}
        onMouseLeave={(e) => e.currentTarget.style.background = COLOR_SECONDARY}
      >
        <FaArrowLeft /> Back to List
      </button>

      {/* Main Grid: Details and Map - Adjusted grid for better use of space */}
      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(400px, 1.5fr) 1fr', gap: '40px', marginBottom: '40px' }}>
        
        {/* Left Column: Trip Info */}
        <div style={{ padding: '30px', backgroundColor: COLOR_CARD_BG, borderRadius: '15px', boxShadow: '0 8px 25px rgba(0,0,0,0.1)' }}>
          <h1 style={{ color: COLOR_SECONDARY, margin: "0 0 5px 0", fontSize: '2.5rem' }}>{tripData.name}</h1>
          <div style={{ display: 'flex', gap: '15px', marginBottom: '20px', fontSize: '1rem', color: COLOR_PRIMARY, fontWeight: '600' }}>
            <span style={{ border: `1px solid ${COLOR_PRIMARY}`, padding: '5px 10px', borderRadius: '5px' }}>{tripData.category}</span>
            <span style={{ border: `1px solid ${COLOR_PRIMARY}`, padding: '5px 10px', borderRadius: '5px' }}>Best Time: {tripData.bestTime}</span>
          </div>

          <h3 style={{ color: COLOR_SECONDARY, marginTop: "20px", marginBottom: "10px" }}><FaInfoCircle style={{ color: COLOR_ACCENT, marginRight: '8px' }} /> Destination Overview</h3>
          <p style={{ color: COLOR_LIGHT_TEXT, marginBottom: "30px", lineHeight: '1.7' }}>{tripData.about || "No detailed 'about' section available for this location."}</p>

          <img
            src={tripData.coverImage || "https://source.unsplash.com/800x400/?travel,trip"}
            alt={tripData.name}
            style={{ width: "100%", borderRadius: "10px", objectFit: "cover", maxHeight: '350px', boxShadow: '0 4px 15px rgba(0,0,0,0.1)' }}
          />
        </div>

        {/* Right Column: Interactive Leaflet Map - Consistent height for good visual balance */}
        <div style={{ height: '550px', borderRadius: '15px', overflow: 'hidden', boxShadow: '0 8px 25px rgba(0,0,0,0.1)', border: `4px solid ${COLOR_CARD_BG}` }}>
          <MapContainer 
            key={`${tripData.lat}-${tripData.lng}`}
            center={[tripData.lat, tripData.lng]} 
            zoom={6} 
            scrollWheelZoom={false}
            style={{ height: '100%', width: '100%' }}
          >
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            />
            <Marker position={[tripData.lat, tripData.lng]}>
              <Popup>
                **{tripData.name}** <br /> *{tripData.special}*
              </Popup>
            </Marker>
          </MapContainer>
        </div>
      </div>

      <h2 style={{ color: COLOR_SECONDARY, marginBottom: "25px", borderBottom: `2px solid ${COLOR_GREY_LIGHT}`, paddingBottom: '10px' }}>
        🗓️ Detailed Itinerary
      </h2>

      {/* Itinerary Timeline Section */}
      <div style={{ backgroundColor: COLOR_CARD_BG, padding: "30px", borderRadius: "15px", boxShadow: "0 8px 25px rgba(0,0,0,0.1)" }}>
        {days.length > 0 ? (
          days.map(day => (
            <div key={day} style={{ marginBottom: "35px", borderLeft: `5px solid ${COLOR_ACCENT}`, paddingLeft: '30px', position: 'relative' }}>
              
              {/* Day Header */}
              <div style={{ position: 'absolute', left: '-18px', top: '0', background: COLOR_PRIMARY, color: COLOR_CARD_BG, padding: '5px 10px', borderRadius: '5px', fontWeight: 'bold' }}>
                DAY {day}
              </div>
              <h4 style={{ margin: "0 0 20px 0", color: COLOR_SECONDARY, fontSize: '1.6rem', paddingTop: '5px' }}>Activities</h4>

              {/* Activity List */}
              {tripData.itinerary.filter(item => item.day === day).map((item) => (
                <div 
                  key={item.id} 
                  onClick={() => setSelectedActivity(item)}
                  style={activityItemStyle}
                  onMouseEnter={activityHover}
                  onMouseLeave={activityLeave}
                >
                  <h5 style={{ margin: "0", color: COLOR_SECONDARY, display: 'flex', alignItems: 'center', fontSize: '1.1rem' }}>
                    <FaClock style={{ marginRight: '10px', color: COLOR_PRIMARY }} />
                    <strong style={{ minWidth: '80px', color: COLOR_ACCENT }}>{item.time}</strong> — {item.title}
                  </h5>
                  <p style={{ color: COLOR_LIGHT_TEXT, margin: '5px 0 0 30px', fontSize: '0.9rem' }}>Click to see image and full details.</p>
                </div>
              ))}
            </div>
          ))
        ) : (
          <p style={{ color: COLOR_LIGHT_TEXT }}>No detailed itinerary available.</p>
        )}
      </div>

      {/* Activity Modal */}
      {selectedActivity && (
        <ActivityDetailModal 
          item={selectedActivity} 
          onClose={() => setSelectedActivity(null)} 
        />
      )}
    </div>
  );
};

// --- EXPORT ROUTES ---
const ItineraryPlanner = () => {
  return (
    <Routes>
      <Route path="/" element={<ItineraryMain />} />
      <Route path="detail" element={<ItineraryDetail />} />
    </Routes>
  );
};

export default ItineraryPlanner;