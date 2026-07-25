import React, { useState, useEffect, useMemo } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import axios from "axios";
import {
  FaTimes,
  FaSearch,
  FaCloudSun,
  FaThermometerHalf,
  FaHiking,
  FaWater,
  FaBuilding,
  FaTree,
  FaGlobe,
} from "react-icons/fa";
import "leaflet/dist/leaflet.css";

// --- Constants ---
const COLOR_PRIMARY = "#3498db"; // Blue
const COLOR_SECONDARY = "#2c3e50"; // Dark Blue/Grey
const COLOR_ACCENT = "#e74c3c"; // Red/Coral
const COLOR_BACKGROUND = "#f8f9fa"; // Light Grey
const COLOR_CARD_BG = "rgba(255, 255, 255, 0.95)";
const COLOR_LIGHT_TEXT = "#95a5a6";
const COLOR_GREY_LIGHT = "#ecf0f1";
const COLOR_DARK_HEADER = "#212529";
const SHADOW_DEEP = "0 15px 30px rgba(0, 0, 0, 0.3)";
const SHADOW_CARD = "0 8px 15px rgba(0, 0, 0, 0.1)";
const BORDER_RADIUS = "12px"; // Slightly smaller radius for more modern look

// --- API Keys (Replace with your actual keys) ---
const WEATHER_API_KEY = "a695b6e4cf884d5a893172244251010";
const UNSPLASH_ACCESS_KEY = "10DjHy2PtSoy2WUNBXKKaVZadiuH0HfAw2Dqtw3WeEk";

// --- Fix Leaflet Default Icon ---
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
});

// --- Theme Data ---
const THEMES = [
  { name: "All Destinations", key: "ALL", icon: FaGlobe, color: COLOR_PRIMARY },
  { name: "Cities", key: "CITY", icon: FaBuilding, color: "#f39c12" },
  { name: "Beaches", key: "BEACH", icon: FaWater, color: "#1abc9c" },
  { name: "Hikes & Mountains", key: "MOUNTAIN", icon: FaHiking, color: "#2ecc71" },
  { name: "Nature & Jungle", key: "NATURE", icon: FaTree, color: "#3498db" },
];

// --- Helpers ---
const generateFallbackImage = (query) =>
  `https://source.unsplash.com/400x250/?${encodeURIComponent(
    query
  )},travel`;

const MapController = ({ center, zoom }) => {
  const map = useMap();
  useEffect(() => {
    map.setView(center, zoom, { animate: true, duration: 1.5 });
  }, [center, zoom, map]);
  return null;
};

// --- WeatherDisplay ---
const WeatherDisplay = ({ data }) => {
  if (!data)
    return (
      <p style={{ color: COLOR_LIGHT_TEXT, margin: 0, fontSize: "0.9rem" }}>
        Weather data unavailable.
      </p>
    );
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        marginTop: 12,
        fontSize: "1.1rem",
        padding: "8px 0",
        borderTop: `2px solid ${COLOR_GREY_LIGHT}`,
        transition: "all 0.5s ease",
      }}
    >
      <FaCloudSun
        style={{ color: COLOR_ACCENT, marginRight: 10, fontSize: 22 }}
      />
      <span
        style={{
          fontWeight: 700,
          color: COLOR_PRIMARY,
          marginRight: 20,
          textTransform: "uppercase",
        }}
      >
        {data.weather[0]?.description}
      </span>
      <FaThermometerHalf
        style={{ color: COLOR_SECONDARY, marginRight: 10, fontSize: 20 }}
      />
      <span style={{ fontWeight: 900, color: COLOR_DARK_HEADER }}>
        {data.main.temp.toFixed(0)}°C
      </span>
    </div>
  );
};

// --- Theme Selector ---
const ThemeSelector = ({ selectedTheme, onSelectTheme }) => (
  <div
    style={{
      width: "90%",
      maxWidth: 1200,
      margin: "20px auto 30px auto",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: 10,
      background: COLOR_CARD_BG,
      borderRadius: BORDER_RADIUS,
      boxShadow: SHADOW_CARD,
      animation: "slideDown 0.5s ease-out",
    }}
  >
    {THEMES.map((theme) => {
      const isSelected = selectedTheme === theme.key;
      return (
        <div
          key={theme.key}
          onClick={() => onSelectTheme(theme.key)}
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            padding: "8px 15px",
            cursor: "pointer",
            borderRadius: 10,
            transition: "all 0.3s ease",
            borderBottom: isSelected
              ? `3px solid ${theme.color}`
              : "3px solid transparent",
            backgroundColor: isSelected ? COLOR_GREY_LIGHT : "transparent",
            transform: isSelected ? "scale(1.05)" : "scale(1)",
            color: isSelected ? theme.color : COLOR_LIGHT_TEXT,
            fontWeight: isSelected ? 700 : 500,
            userSelect: 'none',
          }}
        >
          <theme.icon style={{ fontSize: 24, marginBottom: 5 }} />
          <span style={{ fontSize: "0.85rem" }}>{theme.name}</span>
        </div>
      );
    })}
  </div>
);

// --- Footer ---
const Footer = () => (
  <footer
    style={{
      padding: 20,
      background: COLOR_SECONDARY,
      color: COLOR_GREY_LIGHT,
      textAlign: "center",
      marginTop: 20,
      width: "100%",
    }}
  >
    <p style={{ margin: 0, fontSize: 0.9, fontWeight: 300 }}>
      Developed for a Great View | Data from OpenStreetMap, OpenWeatherMap,
      Unsplash
    </p>
  </footer>
);

// --- Main MapView ---
const MapView = () => {
  // Enhanced Destinations List with 'theme' property
  const initialDestinations = useMemo(
    () => [
      {
        id: 1,
        name: "Paris",
        lat: 48.8566,
        lon: 2.3522,
        theme: "CITY",
        specials: [
          { name: "Eiffel Tower", lat: 48.8584, lon: 2.2945 },
          { name: "Louvre Museum", lat: 48.8606, lon: 2.3376 },
          { name: "Notre Dame", lat: 48.8529, lon: 2.35 },
          { name: "Montmartre", lat: 48.8867, lon: 2.3431 },
        ],
      },
      {
        id: 2,
        name: "Tokyo",
        lat: 35.6762,
        lon: 139.6503,
        theme: "CITY",
        specials: [
          { name: "Shibuya Crossing", lat: 35.6595, lon: 139.7006 },
          { name: "Senso-ji Temple", lat: 35.7148, lon: 139.7967 },
          { name: "Tokyo Skytree", lat: 35.7100, lon: 139.8105 },
          { name: "Akihabara", lat: 35.7023, lon: 139.7745 },
        ],
      },
      {
        id: 3,
        name: "Bora Bora",
        lat: -16.5004,
        lon: -151.7415,
        theme: "BEACH",
        specials: [
          { name: "Mount Otemanu Hike", lat: -16.495, lon: -151.758 },
          { name: "Matira Beach", lat: -16.5407, lon: -151.7247 },
          { name: "Tupuna Safari", lat: -16.51, lon: -151.74 },
          { name: "Lagoonarium", lat: -16.518, lon: -151.727 },
        ],
      },
      {
        id: 4,
        name: "Machu Picchu",
        lat: -13.1631,
        lon: -72.545,
        theme: "MOUNTAIN",
        specials: [
          { name: "Inca Trail Hike", lat: -13.238, lon: -72.331 },
          { name: "Huayna Picchu Climb", lat: -13.152, lon: -72.528 },
          { name: "Temple of the Sun", lat: -13.164, lon: -72.545 },
          { name: "Intihuatana Stone", lat: -13.164, lon: -72.545 },
        ],
      },
      {
        id: 5,
        name: "Amazon Rainforest",
        lat: -3.4653,
        lon: -58.384,
        theme: "NATURE",
        specials: [
          { name: "Manaus River Tour", lat: -3.119, lon: -60.021 },
          { name: "Anavilhanas Islands", lat: -2.716, lon: -60.892 },
          { name: "Jungle Trekking", lat: -3.4, lon: -58.3 },
          { name: "Pink Dolphin Watching", lat: -3.1, lon: -58.0 },
        ],
      },
      {
        id: 6,
        name: "Sydney",
        lat: -33.8688,
        lon: 151.2093,
        theme: "CITY",
        specials: [
          { name: "Sydney Opera House", lat: -33.8568, lon: 151.2153 },
          { name: "Harbour Bridge Climb", lat: -33.8523, lon: 151.2108 },
          { name: "Bondi Beach", lat: -33.8908, lon: 151.2743 },
          { name: "Royal Botanic Garden", lat: -33.8643, lon: 151.2166 },
        ],
      },
      {
        id: 7,
        name: "Banff National Park",
        lat: 51.1419,
        lon: -115.5802,
        theme: "MOUNTAIN",
        specials: [
          { name: "Lake Louise", lat: 51.4259, lon: -116.1802 },
          { name: "Moraine Lake", lat: 51.3283, lon: -116.1834 },
          { name: "Sulphur Mountain Gondola", lat: 51.144, lon: -115.57 },
          { name: "Sunshine Village Ski", lat: 51.09, lon: -115.8 },
        ],
      },
      {
        id: 8,
        name: "Phuket",
        lat: 7.8804,
        lon: 98.3923,
        theme: "BEACH",
        specials: [
          { name: "Patong Beach", lat: 7.8931, lon: 98.2934 },
          { name: "Big Buddha", lat: 7.828, lon: 98.312 },
          { name: "Phi Phi Islands Tour", lat: 7.742, lon: 98.775 },
          { name: "Old Phuket Town", lat: 7.886, lon: 98.397 },
        ],
      },
      {
        id: 9,
        name: "Serengeti National Park",
        lat: -2.3333,
        lon: 34.8333,
        theme: "NATURE",
        specials: [
          { name: "Great Migration Safari", lat: -2.3, lon: 34.8 },
          { name: "Balloon Safari", lat: -2.5, lon: 34.7 },
          { name: "Grumeti River Crossing", lat: -1.9, lon: 34.0 },
          { name: "Ngorongoro Crater Visit", lat: -3.2, lon: 35.5 },
        ],
      },
    ],
    []
  );

  const initialCenter = [20, 0];
  const initialZoom = 2;

  const [destinations] = useState(initialDestinations);
  const [destinationsWithImages, setDestinationsWithImages] = useState([]);
  const [selectedDest, setSelectedDest] = useState(null);
  const [selectedTrek, setSelectedTrek] = useState(null);
  const [weatherData, setWeatherData] = useState(null);
  const [search, setSearch] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [mapCenter, setMapCenter] = useState(initialCenter);
  const [mapZoom, setMapZoom] = useState(initialZoom);
  const [selectedTheme, setSelectedTheme] = useState("ALL");

  const currentMapTarget = selectedTrek || selectedDest;

  // --- Filter Destinations by Theme ---
  const filteredDestinations = useMemo(() => {
    if (selectedTheme === "ALL") {
      return destinationsWithImages;
    }
    return destinationsWithImages.filter(
      (dest) => dest.theme === selectedTheme
    );
  }, [selectedTheme, destinationsWithImages]);


  // --- Fetch Images (Unchanged) ---
  useEffect(() => {
    const fetchImages = async () => {
      const results = await Promise.all(
        destinations.map(async (dest) => {
          const specialsWithImages = await Promise.all(
            dest.specials.map(async (place) => {
              let image = generateFallbackImage(place.name);
              try {
                const res = await axios.get(
                  `https://api.unsplash.com/search/photos?query=${encodeURIComponent(
                    place.name
                  )}&per_page=1&client_id=${UNSPLASH_ACCESS_KEY}`
                );
                image = res.data.results[0]?.urls.small || image;
              } catch {}
              return { ...place, image };
            })
          );
          let mainImage = generateFallbackImage(dest.name);
          try {
            const res = await axios.get(
              `https://api.unsplash.com/search/photos?query=${encodeURIComponent(
                dest.name
              )}&per_page=1&client_id=${UNSPLASH_ACCESS_KEY}`
            );
            mainImage = res.data.results[0]?.urls.small || mainImage;
          } catch {}
          return { ...dest, specialsWithImages, mainImage };
        })
      );
      setDestinationsWithImages(results);
    };
    fetchImages();
  }, [destinations]);

  // --- Weather Fetch & Map Zoom (Unchanged) ---
  useEffect(() => {
    if (!currentMapTarget?.lat || !currentMapTarget?.lon) {
      setWeatherData(null);
      if (filteredDestinations.length > 0) {
        setMapCenter([filteredDestinations[0].lat, filteredDestinations[0].lon]);
        setMapZoom(5);
      } else {
        setMapCenter(initialCenter);
        setMapZoom(initialZoom);
      }
      return;
    }

    const fetchWeather = async () => {
      try {
        const res = await axios.get(
          `https://api.openweathermap.org/data/2.5/weather?lat=${currentMapTarget.lat}&lon=${currentMapTarget.lon}&units=metric&appid=${WEATHER_API_KEY}`
        );
        setWeatherData(res.data);
      } catch {
        setWeatherData(null);
      }
    };
    fetchWeather();
    setMapCenter([currentMapTarget.lat, currentMapTarget.lon]);
    setMapZoom(selectedTrek ? 14 : 9);
  }, [currentMapTarget, filteredDestinations, initialCenter, initialZoom]);

  // --- Search Logic (Unchanged) ---
  useEffect(() => {
    if (search.length < 2) return setSearchResults([]);
    const delay = setTimeout(() => {
      const matches = filteredDestinations.filter((d) =>
        d.name.toLowerCase().includes(search.toLowerCase())
      );
      setSearchResults(matches);
    }, 300);
    return () => clearTimeout(delay);
  }, [search, filteredDestinations]);

  const handleDestSelect = (dest) => {
    const fullDest = destinationsWithImages.find((d) => d.id === dest.id);
    setSelectedDest(fullDest);
    setSelectedTrek(null);
    setSearch("");
    setSearchResults([]);
  };

  const handleTrekSelect = (trek) => setSelectedTrek(trek);

  const handleClearSelection = () => {
    setSelectedDest(null);
    setSelectedTrek(null);
    setWeatherData(null);
  };

  // --- Search Bar Component (MODIFIED for flow) ---
  const renderSearchBar = () => (
    <div
      style={{
        // Replaced absolute positioning with margin for normal flow
        
        margin: "90px auto 10px auto",
        display: "flex",
        alignItems: "center",
        width: "90%",
        maxWidth: 600,
        padding: "10px 20px",
        borderRadius: BORDER_RADIUS,
        background: COLOR_CARD_BG,
        boxShadow: SHADOW_DEEP,
        transition: "all 0.3s ease",
        border: `2px solid ${COLOR_PRIMARY}`,
      }}
    >
      <input
        style={{
          flex: 1,
          border: "none",
          outline: "none",
          background: "transparent",
          fontSize: "1.1rem",
          color: COLOR_DARK_HEADER,
        }}
        placeholder="Search destination..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <FaSearch
        style={{
          fontSize: 20,
          color: COLOR_PRIMARY,
          cursor: "pointer",
          marginLeft: 15,
        }}
        onClick={() => { /* Optional: Trigger search submission if needed */ }}
      />
    </div>
  );

  // --- Render Search Results Panel (MODIFIED relative positioning) ---
  const renderSearchResultsPanel = () =>
    search.length >= 2 && searchResults.length > 0 && (
      <div
        style={{
          // Absolute positioning relative to the new, relative parent wrapper
          position: "absolute",
          top: "100%", // Position right below the search bar
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 1100,
          width: "90%",
          maxWidth: 600,
          background: COLOR_CARD_BG,
          borderRadius: BORDER_RADIUS,
          boxShadow: SHADOW_DEEP,
          padding: 10,
          maxHeight: 400,
          overflowY: "auto",
          animation: "slideDown 0.3s ease-out",
        }}
      >
        {searchResults.map((dest) => (
          <div
            key={dest.id}
            onClick={() => handleDestSelect(dest)}
            style={{
              display: "flex",
              alignItems: "center",
              padding: "10px",
              marginBottom: 8,
              borderRadius: BORDER_RADIUS,
              cursor: "pointer",
              background: COLOR_GREY_LIGHT,
              transition: "all 0.3s",
              ":hover": {
                transform: "scale(1.02)",
                boxShadow: SHADOW_CARD,
              },
            }}
          >
            <img
              src={dest.mainImage}
              alt={dest.name}
              style={{
                width: 70,
                height: 50,
                objectFit: "cover",
                borderRadius: 8,
                marginRight: 15,
              }}
            />
            <span style={{ fontWeight: 700, color: COLOR_DARK_HEADER }}>
              {dest.name}
            </span>
          </div>
        ))}
      </div>
    );

  // --- Detail Panel (Unchanged) ---
  const renderDetailPanel = () => (
    <div
      style={{
        background: COLOR_CARD_BG,
        padding: 20,
        display: "flex",
        flexDirection: "column",
        overflowY: "auto",
        borderRadius: BORDER_RADIUS,
        boxShadow: SHADOW_DEEP,
        height: "100%",
        animation: "slideInRight 0.5s ease-out",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <h2 style={{ margin: 0, color: COLOR_PRIMARY }}>{selectedDest.name}</h2>
        <FaTimes
          style={{ cursor: "pointer", color: COLOR_ACCENT }}
          onClick={handleClearSelection}
        />
      </div>
      <WeatherDisplay data={weatherData} />
      <h3 style={{ marginTop: 15, marginBottom: 10, color: COLOR_SECONDARY }}>
        Popular Treks/Sights
      </h3>
      {selectedDest.specialsWithImages.map((trek) => (
        <div
          key={trek.name}
          onClick={() => handleTrekSelect(trek)}
          style={{
            marginBottom: 15,
            display: "flex",
            alignItems: "center",
            background: COLOR_GREY_LIGHT,
            borderRadius: BORDER_RADIUS,
            padding: 10,
            cursor: "pointer",
            transition: "0.3s",
            boxShadow: SHADOW_CARD,
            border:
              selectedTrek?.name === trek.name
                ? `2px solid ${COLOR_ACCENT}`
                : "none",
            transform:
              selectedTrek?.name === trek.name ? "scale(1.03)" : "scale(1)",
          }}
        >
          <img
            src={trek.image}
            alt={trek.name}
            style={{
              width: 80,
              height: 60,
              objectFit: "cover",
              borderRadius: 8,
              marginRight: 12,
            }}
          />
          <span style={{ fontWeight: 700, color: COLOR_DARK_HEADER }}>
            {trek.name}
          </span>
        </div>
      ))}
    </div>
  );

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        minHeight: "100vh",
        background: `linear-gradient(135deg, ${COLOR_BACKGROUND} 0%, #dcdde1 100%)`,
        position: "relative",
        paddingTop: 0, // Removed unnecessary padding
      }}
    >

      {/* --- FLOATING SEARCH BAR CONTAINER (New Wrapper for Flow) --- */}
      <div 
        style={{ 
          position: 'relative', // Set context for absolute search results
          zIndex: 1000, 
          width: '100%', 
          // Adds space below the search bar when results are open to prevent overlap
          marginBottom: search.length >= 2 ? searchResults.length * 50 + 20 : 0 
        }}
      >
        {/* 1. In-Flow Search Bar */}
        {renderSearchBar()}
        {/* 2. Floating Search Results Panel (positioned relative to its new wrapper) */}
        {renderSearchResultsPanel()}
      </div>
      
      
      {/* 3. Theme Selector - Now correctly pushed down by the Search Bar above it */}
      <ThemeSelector
        selectedTheme={selectedTheme}
        onSelectTheme={(theme) => {
          setSelectedTheme(theme);
          handleClearSelection(); 
        }}
      />

      {/* --- Main Grid Layout Container --- */}
      <div
        style={{
          display: "grid",
          flexGrow: 1,
          minHeight: "calc(100vh - 250px)",
          padding: "0 5%",
          gridTemplateColumns: selectedDest ? "1fr 380px" : "1fr",
          gap: selectedDest ? "20px" : "0",
          transition: "grid-template-columns 0.5s ease, gap 0.5s ease",
        }}
      >
        {/* MAP CONTAINER (Grid Item 1) */}
        <div
          style={{
            overflow: "hidden",
            border: `4px solid ${COLOR_PRIMARY}`,
            borderRadius: BORDER_RADIUS,
            boxShadow: SHADOW_DEEP,
            background: COLOR_GREY_LIGHT,
            // Blur effect only if search results are visible to focus user attention
            filter: search.length >= 2 ? "blur(3px) brightness(0.8)" : "none",
            transition: "all 0.5s ease",
          }}
        >
          <MapContainer
            center={mapCenter}
            zoom={mapZoom}
            style={{ width: "100%", height: "100%" }}
            minZoom={1}
            // Disabled dragging only when search results are showing to avoid accidental map movement
            options={{
              dragging: !(search.length >= 2),
              touchZoom: !(search.length >= 2),
              doubleClickZoom: !(search.length >= 2),
              scrollWheelZoom: !(search.length >= 2),
            }}
          >
            <TileLayer
              attribution='&copy; <a href="http://osm.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <MapController center={mapCenter} zoom={mapZoom} />
            
            {/* Render Markers for Filtered Destinations */}
            {filteredDestinations.map((dest) => (
              <Marker 
                key={dest.id} 
                position={[dest.lat, dest.lon]}
                eventHandlers={{
                    click: () => handleDestSelect(dest),
                }}
              >
                <Popup>
                    <span style={{ fontWeight: 'bold' }}>{dest.name}</span>
                    <br />
                    Click to view details.
                </Popup>
              </Marker>
            ))}

            {/* Special Trek Marker */}
            {selectedTrek && (
              <Marker position={[selectedTrek.lat, selectedTrek.lon]}>
                <Popup>
                  <FaHiking /> {selectedTrek.name}
                </Popup>
              </Marker>
            )}
          </MapContainer>
        </div>

        {/* DETAIL PANEL (Grid Item 2) */}
        {selectedDest && renderDetailPanel()}
      </div>

      <Footer />

      {/* --- Animations and Global CSS --- */}
      <style>{`
        body {
          margin: 10px;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif;
        }
        @keyframes fadeIn {
          0% { opacity: 0; transform: translateY(-10px);}
          100% { opacity: 1; transform: translateY(0);}
        }
        @keyframes slideDown {
          0% { opacity: 0; transform: translateY(-20px);}
          100% { opacity: 1; transform: translateY(0);}
        }
        @keyframes slideInRight {
          0% { opacity: 0; transform: translateX(50px);}
          100% { opacity: 1; transform: translateX(0);}
        }
        input::placeholder {
          color: ${COLOR_LIGHT_TEXT};
          font-weight: 400;
        }
        div::-webkit-scrollbar {
          width: 8px;
        }
        div::-webkit-scrollbar-thumb {
          background-color: ${COLOR_PRIMARY};
          border-radius: 10px;
        }
        /* Custom styles for Leaflet markers */
        .leaflet-popup-content-wrapper, .leaflet-popup-tip {
            border-radius: ${BORDER_RADIUS} !important;
            box-shadow: ${SHADOW_CARD} !important;
        }
      `}</style>
    </div>
  );
};

export default MapView;