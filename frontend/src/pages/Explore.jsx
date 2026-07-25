import { FaSearch, FaMapMarkerAlt, FaGlobe, FaMountain, FaCity, FaHistory, FaHiking, FaPlaneDeparture, FaSignOutAlt } from "react-icons/fa";
import { BiWorld } from "react-icons/bi";
import React, { useState, useEffect } from "react";

// --- React Leaflet Imports ---
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
// import "./Explore.css"; // Ensure you have this file if you need custom styles

// --- CONSTANTS ---
const COLOR_PRIMARY = "#FDCB58"; // Bright Yellow/Gold
const COLOR_SECONDARY = "#1e1e2f"; // Dark Navy/Deep Blue
const COLOR_BACKGROUND = "#f8f9fa"; // Light Gray/Off-White
const COLOR_CARD_BG = "#ffffff"; // Pure White for Cards
const COLOR_TEXT = "#343a30"; // Dark Text
const COLOR_LIGHT_TEXT = "#6c757d"; // Light Text
// NOTE: Please replace this with your actual Unsplash Access Key.
const UNSPLASH_ACCESS_KEY = "XL1uWI8Bg3voSUEjkDVMmJCPuwdesLsiw2lrLr8bLMc";

// Custom map marker icon setup (required for react-leaflet)
import L from 'leaflet';
// This fixes the default marker issue in React-Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png',
    iconUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png',
    shadowUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png',
});


// --- MOCK DESTINATION DATA (Expanded) ---
// I've added more destinations to ensure broader search results.
const destinationDetails = [
    { id: 1, name: "Rio de Janeiro, Brazil", category: "Beaches", coords: [-22.9068, -43.1729], notes: "Famous beaches, carnival, and Christ the Redeemer.", places: ["Christ the Redeemer", "Copacabana Beach"] },
    { id: 2, name: "Kyoto, Japan", category: "Historical", coords: [35.0116, 135.7681], notes: "Historical temples, zen gardens, and cherry blossoms.", places: ["Fushimi Inari Shrine", "Kinkaku-ji"] },
    { id: 3, name: "Paris, France", category: "Cities", coords: [48.8566, 2.3522], notes: "Enjoy art, history, and the Eiffel Tower.", places: ["Eiffel Tower", "Louvre Museum"] },
    { id: 4, name: "Swiss Alps, Switzerland", category: "Mountains", coords: [46.8879, 8.1656], notes: "Incredible hiking, skiing, and panoramic views.", places: ["Matterhorn", "Jungfraujoch"] },
    { id: 5, name: "Great Barrier Reef, Australia", category: "Beaches", coords: [-18.2871, 147.699], notes: "World's largest coral reef system.", places: ["Cairns", "Whitsundays"] },
    { id: 6, name: "Serengeti, Tanzania", category: "Adventure", coords: [-2.3333, 34.8333], notes: "Experience the great wildlife migration.", places: ["Ngorongoro Crater", "Zanzibar"] },
    { id: 7, name: "New York, USA", category: "Cities", coords: [40.7128, -74.0060], notes: "The city that never sleeps: Times Square, Central Park.", places: ["Statue of Liberty", "Central Park"] },
    { id: 8, name: "Rome, Italy", category: "Historical", coords: [41.9028, 12.4964], notes: "Ancient history, the Colosseum, and the Vatican.", places: ["Colosseum", "Vatican City"] },
    { id: 9, name: "Patagonia, Chile", category: "Adventure", coords: [-49.3400, -73.6900], notes: "Trekking and stunning glacial landscapes.", places: ["Torres del Paine", "El Calafate"] },
    { id: 10, name: "Bali, Indonesia", category: "Beaches", coords: [-8.4095, 115.1889], notes: "Tropical paradise with rich culture and beautiful rice fields.", places: ["Ubud Monkey Forest", "Tanah Lot"] },
    { id: 11, name: "Himalayas, Nepal", category: "Mountains", coords: [27.9861, 86.9226], notes: "Home to the world's highest peaks, Everest.", places: ["Everest Base Camp", "Annapurna Circuit"] },
    { id: 12, name: "Prague, Czechia", category: "Historical", coords: [50.0755, 14.4378], notes: "A beautiful medieval city with a stunning castle.", places: ["Charles Bridge", "Prague Castle"] },
    { id: 13, name: "San Francisco, USA", category: "Cities", coords: [37.7749, -122.4194], notes: "Fog, tech, and the iconic Golden Gate Bridge.", places: ["Golden Gate Bridge", "Alcatraz"] },
    { id: 14, name: "Banff National Park, Canada", category: "Adventure", coords: [51.4333, -115.5833], notes: "Turquoise lakes and towering mountains.", places: ["Lake Louise", "Moraine Lake"] },
    { id: 15, name: "Santorini, Greece", category: "Beaches", coords: [36.3932, 25.4615], notes: "Volcanic island with famous white and blue villages.", places: ["Oia Village", "Perissa Beach"] },
];

const Footer = () => (
    <footer style={{ 
        padding: '20px 5%', 
        backgroundColor: COLOR_SECONDARY, 
        color: '#aaa', 
        textAlign: 'center', 
        fontSize: '0.8rem' 
    }}>
        &copy; 2025 TripTrek. All rights reserved.
    </footer>
);

// --- SUB-COMPONENTS ---

const DestinationCard = ({ destination, onToggleSave, isSaved }) => {
    const [isHovered, setIsHovered] = useState(false);
    
    return (
        <div 
            style={{ 
                backgroundColor: COLOR_CARD_BG, 
                borderRadius: '10px', 
                boxShadow: '0 4px 12px rgba(0,0,0,0.08)', 
                overflow: 'hidden',
                transition: 'transform 0.3s, box-shadow 0.3s',
                transform: isHovered ? 'translateY(-5px)' : 'translateY(0)',
                cursor: 'pointer'
            }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <img 
                src={destination.imageUrl} 
                alt={destination.name} 
                style={{ width: '100%', height: '180px', objectFit: 'cover' }} 
            />
            <div style={{ padding: '15px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                    <h4 style={{ margin: 0, color: COLOR_SECONDARY }}>{destination.name.split(',')[0]}</h4>
                    <span style={{ fontSize: '0.8rem', fontWeight: '600', color: COLOR_LIGHT_TEXT }}>{destination.category}</span>
                </div>
                
                <p style={{ fontSize: '0.9rem', color: COLOR_TEXT, marginBottom: '15px' }}>
                    {destination.notes}
                </p>
                
                <button
                    onClick={() => onToggleSave(destination)}
                    style={{
                        padding: '8px 15px',
                        backgroundColor: isSaved ? '#dc3545' : COLOR_PRIMARY,
                        color: isSaved ? COLOR_CARD_BG : COLOR_SECONDARY,
                        border: 'none',
                        borderRadius: '6px',
                        cursor: 'pointer',
                        fontWeight: '600',
                        transition: 'background 0.3s',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '5px'
                    }}
                >
                    {isSaved ? "Remove from Itinerary" : "Add to Itinerary"}
                </button>
            </div>
        </div>
    );
};

// --- MAIN COMPONENT: ExplorePage ---

const ExplorePage = () => {
    const [allDestinations, setAllDestinations] = useState([]);
    const [filteredDestinations, setFilteredDestinations] = useState([]);
    const [currentCategory, setCurrentCategory] = useState("All");
    const [searchQuery, setSearchQuery] = useState("");
    const [loading, setLoading] = useState(true);
    const [savedItinerary, setSavedItinerary] = useState([]);
    
    // --- LOCAL STORAGE & SAVED ITINERARY MANAGEMENT ---

    useEffect(() => {
        // Load saved itinerary from local storage on mount
        const saved = JSON.parse(localStorage.getItem("triptrek_itinerary")) || [];
        setSavedItinerary(saved);
        
        // Initial fetch of destinations and images
        fetchDestinationsAndImages(saved); 
    }, []);

    // Function to fetch destinations and update images/saved status
    const fetchDestinationsAndImages = async (saved) => {
        setLoading(true);
        const savedMap = (saved || savedItinerary).reduce((acc, dest) => {
            acc[dest.id] = true;
            return acc;
        }, {});

        const updatedDestinations = await Promise.all(
            destinationDetails.map(async (dest) => {
                let imageUrl = `https://source.unsplash.com/400x300/?${dest.name.split(',')[0].trim()}`;
                
                // --- API KEY USAGE ---
                try {
                    // Search using the full name for a better chance of a relevant image
                    const query = encodeURIComponent(dest.name);
                    
                    const res = await fetch(
                        `https://api.unsplash.com/search/photos?query=${query}&per_page=1&client_id=${UNSPLASH_ACCESS_KEY}`
                    );
                    
                    if (!res.ok) {
                        // Throw error if response status is not OK (e.g., 403 Forbidden for API limit)
                        throw new Error(`Unsplash API Error: ${res.status} ${res.statusText}`);
                    }
                    
                    const data = await res.json();
                    
                    // Fallback to placeholder if no image found
                    if (data.results && data.results.length > 0) {
                        imageUrl = data.results[0].urls.small;
                    } else {
                         // Fallback to a simpler search if the first one failed
                         const fallbackQuery = encodeURIComponent(dest.category);
                         const fallbackRes = await fetch(
                             `https://api.unsplash.com/search/photos?query=${fallbackQuery}&per_page=1&client_id=${UNSPLASH_ACCESS_KEY}`
                         );
                         const fallbackData = await fallbackRes.json();
                         if (fallbackData.results && fallbackData.results.length > 0) {
                            imageUrl = fallbackData.results[0].urls.small;
                         }
                    }
                } catch (error) {
                    console.warn(`Unsplash API fetch failed for ${dest.name}. Using placeholder. Error:`, error.message);
                    // Keep the default fallback URL on a hard error
                }
                // --- END API KEY USAGE ---
                
                return { 
                    ...dest, 
                    imageUrl,
                    isSaved: savedMap[dest.id] === true // Check saved status
                };
            })
        );
        
        setAllDestinations(updatedDestinations);
        setFilteredDestinations(updatedDestinations);
        setLoading(false);
    };
    
    const toggleSaveDestination = (destination) => {
        const isCurrentlySaved = savedItinerary.some(s => s.id === destination.id);
        let updatedSaved;

        if (isCurrentlySaved) {
            updatedSaved = savedItinerary.filter((d) => d.id !== destination.id);
        } else {
            // Create a simplified object for saving
            const simplifiedDest = {
                id: destination.id,
                name: destination.name,
                imageUrl: destination.imageUrl,
                category: destination.category,
                notes: destination.notes,
                places: destination.places,
                coords: destination.coords, // Also save coords for the map on the itinerary view
            };
            updatedSaved = [...savedItinerary, simplifiedDest];
        }

        setSavedItinerary(updatedSaved);
        localStorage.setItem("triptrek_itinerary", JSON.stringify(updatedSaved));

        // Update the 'isSaved' status in the main destination lists
        setAllDestinations(prev => prev.map(d => 
            d.id === destination.id ? { ...d, isSaved: !isCurrentlySaved } : d
        ));
        setFilteredDestinations(prev => prev.map(d => 
            d.id === destination.id ? { ...d, isSaved: !isCurrentlySaved } : d
        ));
    };

    const clearSaved = () => {
        if (window.confirm("Are you sure you want to clear all saved destinations?")) {
            setSavedItinerary([]);
            localStorage.removeItem("triptrek_itinerary");
            // Reset isSaved status
            setAllDestinations(prev => prev.map(d => ({ ...d, isSaved: false })));
            setFilteredDestinations(prev => prev.map(d => ({ ...d, isSaved: false })));
        }
    };

    // --- SEARCH AND FILTERING LOGIC ---

    useEffect(() => {
        let results = allDestinations;

        // 1. Filter by Category
        if (currentCategory !== "All") {
            results = results.filter(d => d.category === currentCategory);
        }

        // 2. Filter by Search Query
        if (searchQuery) {
            const lowerCaseQuery = searchQuery.toLowerCase();
            results = results.filter(d =>
                d.name.toLowerCase().includes(lowerCaseQuery) ||
                d.notes.toLowerCase().includes(lowerCaseQuery) ||
                d.category.toLowerCase().includes(lowerCaseQuery)
            );
        }

        setFilteredDestinations(results);
    }, [currentCategory, searchQuery, allDestinations]);

    const handleSearch = (e) => {
        e.preventDefault();
        // Filtering is handled by the useEffect above
    };

    // --- RENDER HELPERS ---

    const getCategoryIcon = (category) => {
        switch (category) {
            case 'Beaches': return <FaGlobe size={18} color="#007BFF" />;
            case 'Mountains': return <FaMountain size={18} color="#6c757d" />;
            case 'Cities': return <FaCity size={18} color="#212529" />;
            case 'Historical': return <FaHistory size={18} color="#ffc107" />;
            case 'Adventure': return <FaHiking size={18} color="#dc3545" />;
            default: return <BiWorld size={18} color={COLOR_SECONDARY} />;
        }
    };

    const CategoryButton = ({ category }) => {
        const isActive = currentCategory === category;
        return (
            <button
                onClick={() => setCurrentCategory(category)}
                style={{
                    padding: '10px 20px',
                    borderRadius: '25px',
                    marginRight: '10px',
                    marginBottom: '10px',
                    backgroundColor: isActive ? COLOR_PRIMARY : COLOR_CARD_BG,
                    color: isActive ? COLOR_SECONDARY : COLOR_TEXT,
                    border: `1px solid ${isActive ? COLOR_PRIMARY : '#ccc'}`,
                    fontWeight: isActive ? '700' : '500',
                    cursor: 'pointer',
                    transition: 'all 0.3s',
                    boxShadow: isActive ? '0 2px 5px rgba(0,0,0,0.1)' : 'none',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '5px'
                }}
            >
                {getCategoryIcon(category)} {category}
            </button>
        );
    };

    return (
        <div style={{ fontFamily: "'Poppins', sans-serif", backgroundColor: COLOR_BACKGROUND, minHeight: "100vh" }}>

            <main style={{ padding: "50px 5%", maxWidth: "1400px", margin: "0 auto" }}>
                <h2 style={{ textAlign: "center", fontSize: "2.5rem", color: COLOR_SECONDARY, marginBottom: "30px" }}>
                    Explore Global Destinations 🌎
                </h2>

                {/* --- SEARCH BAR AND CATEGORY FILTERS --- */}
                <div style={{ marginBottom: "30px", backgroundColor: COLOR_CARD_BG, padding: '25px', borderRadius: '12px', boxShadow: '0 4px 15px rgba(0,0,0,0.05)' }}>
                    <form onSubmit={handleSearch} style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Search a destination..."
                            style={{
                                flex: 1,
                                padding: '12px 18px',
                                borderRadius: '8px',
                                border: '1px solid #ccc',
                                fontSize: '1rem',
                                outlineColor: COLOR_PRIMARY,
                            }}
                        />
                        <button
                            type="submit"
                            style={{
                                padding: '12px 25px',
                                background: COLOR_PRIMARY,
                                color: COLOR_SECONDARY,
                                border: 'none',
                                borderRadius: '8px',
                                cursor: 'pointer',
                                fontWeight: '700',
                                transition: 'background 0.3s'
                            }}
                            onMouseEnter={(e) => e.target.style.background = "#e6a700"}
                            onMouseLeave={(e) => e.target.style.background = COLOR_PRIMARY}
                        >
                            Search
                        </button>
                    </form>

                    {/* Category Buttons */}
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
                        {["All", "Beaches", "Mountains", "Cities", "Historical", "Adventure"].map(cat => (
                            <CategoryButton key={cat} category={cat} />
                        ))}
                    </div>
                </div>
                
                {/* --- REACT-LEAFLET MAP VIEW --- */}
                <h3 style={{ fontSize: "1.8rem", color: COLOR_SECONDARY, borderBottom: `2px solid ${COLOR_PRIMARY}`, paddingBottom: '10px', marginBottom: '20px' }}>
                    Map View of Current Search 🗺️
                </h3>
                <div style={{ marginBottom: "40px", position: 'relative', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 4px 15px rgba(0,0,0,0.1)' }}>
                    <MapContainer 
                        center={[20, 0]} // Center of the world
                        zoom={2} 
                        scrollWheelZoom={false} 
                        style={{ height: '500px', width: '100%', borderRadius: '12px' }}
                    >
                        <TileLayer
                            attribution='&copy; <a href="http://osm.org/copyright">OpenStreetMap</a> contributors'
                            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                        />
                        {/* Markers for filtered destinations */}
                        {filteredDestinations.map(dest => (
                            <Marker 
                                key={dest.id} 
                                position={dest.coords} 
                                // You can use a custom icon here if you include an image file.
                            >
                                <Popup>
                                    <strong style={{ color: COLOR_SECONDARY }}>{dest.name}</strong><br />
                                    <span style={{ fontSize: '0.9rem' }}>{dest.category}</span>
                                </Popup>
                            </Marker>
                        ))}
                    </MapContainer>
                </div>

                {/* --- SAVED ITINERARY SECTION --- */}
                <h3 style={{ fontSize: "1.8rem", color: COLOR_SECONDARY, borderBottom: `2px solid ${COLOR_PRIMARY}`, paddingBottom: '10px', marginBottom: '20px' }}>
                    My Saved Itineraries ({savedItinerary.length}) 💾
                    {savedItinerary.length > 0 && (
                        <button onClick={clearSaved} style={{ float: 'right', padding: '8px 15px', background: '#dc3545', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: '600' }}>
                            Clear All
                        </button>
                    )}
                </h3>
                
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "20px", marginBottom: "40px" }}>
                    {savedItinerary.length === 0 ? (
                        <p style={{ color: COLOR_LIGHT_TEXT, gridColumn: '1 / -1' }}>Save destinations below to start building your itinerary!</p>
                    ) : (
                        savedItinerary.map((dest) => (
                            <DestinationCard 
                                key={dest.id} 
                                destination={{...dest, isSaved: true}} 
                                onToggleSave={toggleSaveDestination} 
                                isSaved={true} 
                            />
                        ))
                    )}
                </div>


                {/* --- EXPLORATION RESULTS --- */}
                <h3 style={{ fontSize: "1.8rem", color: COLOR_SECONDARY, borderBottom: `2px solid ${COLOR_PRIMARY}`, paddingBottom: '10px', marginBottom: '20px' }}>
                    Exploration Results
                </h3>
                
                {loading ? (
                    <p style={{ textAlign: 'center', color: COLOR_LIGHT_TEXT }}>Loading destinations and beautiful photos... 📸</p>
                ) : (
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "20px" }}>
                        {filteredDestinations.length > 0 ? (
                            filteredDestinations.map((dest) => (
                                <DestinationCard 
                                    key={dest.id} 
                                    destination={dest} 
                                    onToggleSave={toggleSaveDestination}
                                    isSaved={dest.isSaved}
                                />
                            ))
                        ) : (
                            <p style={{ color: COLOR_LIGHT_TEXT, gridColumn: '1 / -1', textAlign: 'center' }}>No destinations match your search and filter criteria.</p>
                        )}
                    </div>
                )}
            </main>

            <Footer />
        </div>
    );
};

export default ExplorePage;