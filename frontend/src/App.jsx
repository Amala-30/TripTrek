
import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
  Navigate,
} from "react-router-dom";

// Components
import NavbarLogged from "./components/Header/NavbarLogged";
import Footer from "./components/Footer/Footer";

// Pages
import First from "./pages/First";
import Explore from "./pages/Explore";
import ItineraryPlanner from "./pages/ItineraryPlanner";
import MapView from "./pages/MapView";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import About from "./pages/About";
import MyItineraries from "./pages/MyItineraries";
import MyBooking from "./pages/MyBooking";

// 🔒 Protected Route Wrapper
function ProtectedRoute({ element }) {
  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
  return isLoggedIn ? element : <Navigate to="/login" replace />;
}

// Wrapper component to handle layout and conditional Navbar/Footer
function AppWrapper() {
  const location = useLocation();

  // Pages where Navbar/Footer are hidden
  const hideLayout = ["/login", "/register"];
  const showLayout = !hideLayout.includes(location.pathname);

  return (
    <>
      {showLayout && <NavbarLogged />}

      <Routes>
        {/* 🌍 Public Routes */}
        <Route path="/" element={<First />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* 🔒 Protected Routes */}
        <Route
          path="/dashboard"
          element={<ProtectedRoute element={<Dashboard />} />}
        />
        <Route
          path="/explore"
          element={<ProtectedRoute element={<Explore />} />}
        />
        <Route
          path="/itineraryplanner/*"
          element={<ProtectedRoute element={<ItineraryPlanner />} />}
        />
        <Route
          path="/mapview"
          element={<ProtectedRoute element={<MapView />} />}
        />
        <Route
          path="/about"
          element={<ProtectedRoute element={<About />} />}
        />
        <Route
          path="/myitineraries"
          element={<ProtectedRoute element={<MyItineraries />} />}
        />
        <Route
          path="/mybooking"
          element={<ProtectedRoute element={<MyBooking />} />}
        />

        {/* 🔄 Fallback Route */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      {showLayout && <Footer />}
    </>
  );
}

// ✅ Root Component
export default function App() {
  return (
    <Router>
      <AppWrapper />
    </Router>
  );
}
