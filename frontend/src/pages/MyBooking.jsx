import React, { useState, useEffect } from "react";
// Mocking external components to make the file runnable/testable
const NavbarLogged = () => <header style={{ background: '#1e1e2f', padding: '20px', color: 'white', textAlign: 'center' }}>Navigation Bar</header>;
const Footer = () => <footer style={{ background: '#1e1e2f', padding: '15px', color: '#FDCB58', textAlign: 'center', fontSize: '0.8rem' }}>© 2025 Travel Planner</footer>;

import { FaCalendarAlt, FaUsers, FaMapMarkerAlt, FaCheckCircle, FaClock, FaTimesCircle, FaRupeeSign, FaPlaneDeparture, FaHotel, FaCar, FaShoppingCart, FaArrowLeft } from "react-icons/fa";
// const MyItineraries = ({ /* Assuming props here */ }) => 
//   <div style={{ padding: '20px', background: '#ffffff', borderRadius: '15px', boxShadow: '0 5px 15px rgba(0,0,0,0.05)', color: '#343a40' }}>
//     <h4 style={{ color: '#1e1e2f', marginBottom: '15px' }}>Itinerary List:</h4>
//     <ul style={{ listStyle: 'none', padding: 0 }}>
//       <li style={{ borderBottom: '1px solid #ccc', padding: '8px 0' }}>1. Southeast Asia Adventure - 14 Days</li>
//       <li style={{ borderBottom: '1px solid #ccc', padding: '8px 0' }}>2. Himalayan Trekking Trip - 5 Days</li>
//     </ul>
//     <p style={{ marginTop: '15px', color: '#6c757d' }}>This is the mock MyItineraries component.</p>
//   </div>;
// IMPORTANT: Use the actual imported component for the final structure as you did:
import MyItineraries from "../pages/MyItineraries"; // **ENSURE THIS FILE EXISTS AND EXPORTS A COMPONENT**


// --- Theme Colors ---
const COLOR_PRIMARY = "#FDCB58"; // Musted Yellow
const COLOR_SECONDARY = "#1e1e2f"; // Black/Dark Navy
const COLOR_BACKGROUND = "#f8f9fa"; // Light Gray Background
const COLOR_CARD_BG = "#ffffff"; // White
const COLOR_TEXT = "#343a40"; // Dark Text
const COLOR_LIGHT_TEXT = "#6c757d"; // Gray Text

// NOTE: Your Unsplash Key is exposed in your code. In a real app, this should be hidden.
const accessKey = "XL1uWI8Bg3voSUEjkDVMmJCPuwdesLsiw2lrLr8bLMc"; // Unsplash Access Key
const CURRENCY_SYMBOL = "₹";

// --- Mock Itinerary Data (Detailed View) ---
const getMockItineraryDetails = (bookingId) => {
  const details = {
    1: { // Paris
      durationDays: 8,
      totalCost: 120000,
      breakdown: [
        { type: "Flights", description: "Round trip Mumbai-Paris, Economy", cost: 45000, icon: FaPlaneDeparture },
        { type: "Accommodation", description: "Hotel near Eiffel Tower (7 nights), 3-Star", cost: 50000, icon: FaHotel },
        { type: "Local Transport", description: "Paris Metro Pass & Taxi allowance", cost: 5000, icon: FaCar },
        { type: "Activities/Food", description: "Museum entry & dining allowance (₹2k/day)", cost: 20000, icon: FaShoppingCart },
      ],
      bookNowDetails: {
        searchQuery: "Flights & Hotels Paris 7 Nights",
        estimatedSavings: 15000,
        bookingLink: "https://example.com/search?q=Paris-booking-link",
      }
    },
    2: { // Tokyo
      durationDays: 8,
      totalCost: 150000,
      breakdown: [
        { type: "Flights", description: "Round trip Delhi-Tokyo, Economy", cost: 60000, icon: FaPlaneDeparture },
        { type: "Accommodation", description: "Hotel Shinjuku (7 nights), 4-Star", cost: 55000, icon: FaHotel },
        { type: "Local Transport", description: "Japan Rail Pass (7 days) & Metro", cost: 15000, icon: FaCar },
        { type: "Activities/Food", description: "Attractions, temples, & dining allowance", cost: 25000, icon: FaShoppingCart },
      ],
      bookNowDetails: {
        searchQuery: "Flights & Hotels Tokyo 7 Nights",
        estimatedSavings: 20000,
        bookingLink: "https://example.com/search?q=Tokyo-booking-link",
      }
    },
    3: { // New York
      durationDays: 8,
      totalCost: 180000,
      breakdown: [
        { type: "Flights", description: "Round trip Chennai-NY, Economy", cost: 80000, icon: FaPlaneDeparture },
        { type: "Accommodation", description: "Hotel Manhattan (7 nights), 4-Star", cost: 70000, icon: FaHotel },
        { type: "Local Transport", description: "NY Subway Pass (7 days)", cost: 5000, icon: FaCar },
        { type: "Activities/Food", description: "Broadway shows & dining allowance", cost: 25000, icon: FaShoppingCart },
      ],
      bookNowDetails: {
        searchQuery: "Flights & Hotels New York 7 Nights",
        estimatedSavings: 10000,
        bookingLink: "https://example.com/search?q=NY-booking-link",
      }
    }
  };
  return details[bookingId] || {};
};

// --- BookingDetails Component (Styled Detailed View) ---
const BookingDetails = ({ booking, onBack }) => {
  if (!booking) return null;

  const itinerary = getMockItineraryDetails(booking.id);

  const StatusIcon = 
    booking.status === "Confirmed" ? FaCheckCircle :
    booking.status === "Pending" ? FaClock :
    FaTimesCircle;

  return (
    <div 
      style={{
        maxWidth: "900px",
        margin: "0 auto 40px",
        background: COLOR_CARD_BG,
        borderRadius: "20px",
        boxShadow: "0 15px 40px rgba(30,30,47,0.15)", // Darker shadow for depth
        padding: "40px",
      }}
    >
      <button 
        onClick={onBack}
        style={{
          background: "none",
          border: "none",
          color: COLOR_SECONDARY,
          fontSize: "1rem",
          fontWeight: "600",
          cursor: "pointer",
          marginBottom: "30px",
          display: "flex",
          alignItems: "center",
          gap: "8px",
          transition: 'color 0.2s',
        }}
        onMouseEnter={(e) => e.currentTarget.style.color = COLOR_PRIMARY}
        onMouseLeave={(e) => e.currentTarget.style.color = COLOR_SECONDARY}
      >
        <FaArrowLeft /> Back to My Bookings
      </button>

      <div style={{ textAlign: "center", marginBottom: "30px" }}>
        <h2 style={{ color: COLOR_SECONDARY, fontSize: "2.5rem", marginBottom: "10px" }}>
          {booking.place} Trip Details
        </h2>
        <p style={{ color: COLOR_LIGHT_TEXT, fontSize: "1.2rem" }}>
          <FaCalendarAlt style={{ marginRight: "5px" }} /> {booking.startDate} to {booking.endDate} ({itinerary.durationDays} Days)
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', marginTop: '15px' }}>
            <StatusIcon size={24} style={{ 
                marginRight: '10px', 
                color: booking.status === "Confirmed" ? "green" : booking.status === "Pending" ? "#f0ad4e" : "red" 
            }} />
            <span style={{ 
                fontWeight: '700', 
                color: COLOR_SECONDARY, 
                fontSize: '1.2rem' 
            }}>
                Status: {booking.status}
            </span>
        </div>
      </div>

      <div style={{ border: `1px solid ${COLOR_PRIMARY}50`, borderRadius: '15px', overflow: 'hidden', marginBottom: '30px' }}>
        {/* --- Cost Breakdown Section --- */}
        <h3 style={{ 
          background: COLOR_SECONDARY, 
          color: COLOR_PRIMARY, 
          padding: "15px 20px", 
          margin: 0, 
          fontSize: "1.6rem" 
        }}>
          Expense Breakdown 💰
        </h3>
        <div style={{ padding: "20px" }}>
          {itinerary.breakdown.map((item, index) => (
            <div 
              key={index} 
              style={{ 
                display: "flex", 
                justifyContent: "space-between", 
                padding: "12px 0", 
                borderBottom: `1px dashed ${COLOR_LIGHT_TEXT}33` ,
                alignItems: 'center',
              }}
            >
              <div style={{ display: "flex", alignItems: "center", color: COLOR_TEXT, fontWeight: "500", flex: 1 }}>
                <item.icon style={{ marginRight: "12px", color: COLOR_PRIMARY, minWidth: '20px' }} />
                <strong>{item.type}:</strong> <span style={{ marginLeft: "10px", color: COLOR_LIGHT_TEXT, flexGrow: 1 }}>{item.description}</span>
              </div>
              <span style={{ color: COLOR_SECONDARY, fontWeight: "700", marginLeft: '20px' }}>
                {CURRENCY_SYMBOL} {item.cost.toLocaleString()}
              </span>
            </div>
          ))}
          <div style={{ display: "flex", justifyContent: "space-between", padding: "15px 0 0", marginTop: '15px', borderTop: `2px solid ${COLOR_PRIMARY}` }}>
            <span style={{ color: COLOR_SECONDARY, fontWeight: "700", fontSize: "1.3rem" }}>TOTAL TRIP COST:</span>
            <span style={{ color: COLOR_SECONDARY, fontWeight: "700", fontSize: "1.3rem" }}>
              {CURRENCY_SYMBOL} {itinerary.totalCost.toLocaleString()}
            </span>
          </div>
        </div>
      </div>
      
      {/* --- Book Now Section --- */}
      <h3 style={{ color: COLOR_SECONDARY, borderBottom: `2px solid ${COLOR_SECONDARY}30`, paddingBottom: "10px", marginBottom: "20px", fontSize: "1.8rem" }}>
        Ready to Book? Find the Best Deals! 🚀
      </h3>
      <div 
        style={{ 
          background: `${COLOR_PRIMARY}20`, 
          padding: "30px", 
          borderRadius: "15px", 
          textAlign: "center",
          border: `1px solid ${COLOR_PRIMARY}`,
        }}
      >
        <p style={{ color: COLOR_TEXT, marginBottom: "15px", fontSize: "1.1rem" }}>
          Use this query to search for the trip components: <br/>
          <strong style={{ color: COLOR_SECONDARY, background: '#fff', padding: '5px 10px', borderRadius: '5px', display: 'inline-block', marginTop: '5px', fontSize: '1.2rem' }}>
            {itinerary.bookNowDetails.searchQuery}
          </strong>
        </p>
        <p style={{ color: "green", fontWeight: "600", marginBottom: "20px", fontSize: "1.2rem" }}>
          *Potential Savings based on current market rates: {CURRENCY_SYMBOL} {itinerary.bookNowDetails.estimatedSavings.toLocaleString()}*
        </p>
        <a 
          href={itinerary.bookNowDetails.bookingLink} 
          target="_blank" 
          rel="noopener noreferrer"
          style={{
            padding: "12px 30px",
            backgroundColor: COLOR_PRIMARY,
            border: "none",
            borderRadius: "10px",
            fontWeight: "700",
            cursor: "pointer",
            transition: "all 0.3s",
            color: COLOR_SECONDARY,
            textDecoration: "none",
            fontSize: "1.1rem",
            boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
          }}
          onMouseEnter={(e) => (e.target.style.backgroundColor = "#e6a700")}
          onMouseLeave={(e) => (e.target.style.backgroundColor = COLOR_PRIMARY)}
        >
          Go to Booking Site
        </a>
      </div>
    </div>
  );
};


// --- MyBooking Component (Main) ---
function MyBooking() {
  const [bookings, setBookings] = useState([]);
  const [loadingPhotos, setLoadingPhotos] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState(null); // Controls the view

  // 1. Initial Booking Data
  useEffect(() => {
    const userBookings = [
      { id: 1, place: "Paris", startDate: "2025-11-15", endDate: "2025-11-22", travelers: 2, price: 120000, status: "Confirmed", query: "Eiffel Tower Paris", },
      { id: 2, place: "Tokyo", startDate: "2025-12-05", endDate: "2025-12-12", travelers: 3, price: 150000, status: "Pending", query: "Tokyo Japan", },
      { id: 3, place: "New York", startDate: "2026-01-10", endDate: "2026-01-17", travelers: 4, price: 180000, status: "Cancelled", query: "New York City", },
    ];
    setBookings(userBookings);
  }, []);

  // 2. Fetch Photos Effect
  useEffect(() => {
    // Only fetch photos if a booking list exists and we haven't selected a detail view
    const fetchPhotos = async () => {
      setLoadingPhotos(true);
      const updated = await Promise.all(
        bookings.map(async (b) => {
          try {
            // NOTE: This API call is rate-limited and requires a valid key.
            const res = await fetch(
              `https://api.unsplash.com/search/photos?query=${b.query}&per_page=1&client_id=${accessKey}`
            );
            const data = await res.json();
            return { ...b, photo: data.results[0]?.urls?.regular || "" };
          } catch {
            return { ...b, photo: "" };
          }
        })
      );
      setBookings(updated);
      setLoadingPhotos(false);
    };
    if (bookings.length > 0 && !selectedBooking) fetchPhotos();
  }, [bookings.length, selectedBooking]);

  const handleViewDetails = (booking) => {
    setSelectedBooking(booking);
  };

  const handleBackToBookings = () => {
    setSelectedBooking(null);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        fontFamily: "'Poppins', sans-serif",
        background: COLOR_BACKGROUND,
        display: "flex",
        flexDirection: "column",
      }}
    >
      <NavbarLogged />
      <main style={{ flex: 1, padding: "80px 4vw 40px" }}>
        
        {/* CONDITIONAL RENDERING LOGIC */}
        {selectedBooking ? (
          // VIEW 1: Detailed Itinerary
          <BookingDetails 
            booking={selectedBooking} 
            onBack={handleBackToBookings} 
          />
        ) : (
          // VIEW 2: List of Bookings + MyItineraries
          <>
            <h2
              style={{
                fontSize: "2.3rem",
                fontWeight: "700",
                color: COLOR_SECONDARY,
                marginBottom: "30px",
                textAlign: "center",
              }}
            >
              My Bookings ✈️
            </h2>

            {loadingPhotos && (
              <p style={{ textAlign: "center", color: COLOR_LIGHT_TEXT }}>
                Loading your trip photos...
              </p>
            )}
            
            {/* Booking Cards Grid */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
                gap: "25px",
                marginBottom: "60px", 
              }}
            >
              {bookings.map((b) => (
                <div
                  key={b.id}
                  style={{
                    background: COLOR_CARD_BG,
                    borderRadius: "20px",
                    overflow: "hidden",
                    boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
                    transition: "transform 0.5s, box-shadow 0.5s",
                    position: "relative",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-12px) scale(1.03)";
                    e.currentTarget.style.boxShadow = "0 25px 45px rgba(0,0,0,0.25)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateY(0) scale(1)";
                    e.currentTarget.style.boxShadow = "0 10px 25px rgba(0,0,0,0.15)";
                  }}
                >
                  {/* Trip Image */}
                  {b.photo && (
                    <img
                      src={b.photo}
                      alt={b.place}
                      style={{
                        width: "100%",
                        height: "220px",
                        objectFit: "cover",
                        transition: "transform 1s ease-in-out",
                      }}
                    />
                  )}
                  <div
                    style={{
                      padding: "20px",
                      background: "#fff",
                    }}
                  >
                    <h3 style={{ color: COLOR_SECONDARY, fontSize: "1.5rem", marginBottom: "10px" }}>
                      <FaMapMarkerAlt style={{ marginRight: "8px", color: COLOR_PRIMARY }} />
                      {b.place}
                    </h3>
                    {/* Details */}
                    <p style={{ color: COLOR_LIGHT_TEXT, marginBottom: "8px" }}>
                      <FaCalendarAlt style={{ marginRight: "6px" }} />
                      {b.startDate} → {b.endDate}
                    </p>
                    <p style={{ color: COLOR_LIGHT_TEXT, marginBottom: "8px" }}>
                      <FaUsers style={{ marginRight: "6px" }} /> Travelers: {b.travelers}
                    </p>
                    <p style={{ color: COLOR_LIGHT_TEXT, marginBottom: "10px", fontWeight: '600' }}>
                      <FaRupeeSign style={{ marginRight: "6px" }} />
                      Total Price: {b.price.toLocaleString()}
                    </p>

                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        marginTop: "10px",
                      }}
                    >
                      {/* Status Indicator */}
                      <span
                        style={{
                          fontWeight: "600",
                          color:
                            b.status === "Confirmed"
                              ? "green"
                              : b.status === "Pending"
                              ? "#f0ad4e"
                              : "red",
                          display: "flex",
                          alignItems: "center",
                          gap: "8px",
                        }}
                      >
                        {b.status === "Confirmed" && <FaCheckCircle />}
                        {b.status === "Pending" && <FaClock />}
                        {b.status === "Cancelled" && <FaTimesCircle />}
                        {b.status}
                      </span>

                      {/* View Details Button */}
                      <button
                        onClick={() => handleViewDetails(b)} 
                        style={{
                          padding: "8px 15px",
                          backgroundColor: COLOR_PRIMARY,
                          border: "none",
                          borderRadius: "10px",
                          fontWeight: "600",
                          cursor: "pointer",
                          transition: "all 0.3s",
                          color: COLOR_SECONDARY,
                        }}
                        onMouseEnter={(e) => (e.target.style.backgroundColor = "#e6a700")}
                        onMouseLeave={(e) => (e.target.style.backgroundColor = COLOR_PRIMARY)}
                      >
                        View Details
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            {/* MyItineraries Section */}
            <div style={{ padding: "40px 0", borderTop: `2px solid ${COLOR_LIGHT_TEXT}30`, marginTop: '20px' }}>
                <h2
                    style={{
                        fontSize: "2.3rem",
                        fontWeight: "700",
                        color: COLOR_SECONDARY,
                        marginBottom: "30px",
                        textAlign: "center",
                    }}
                >
                    Your Saved Itineraries 🗺️
                </h2>
                <MyItineraries /> 
            </div>
          </>
        )}
      </main>
      <Footer />
    </div>
  );
}

export default MyBooking;