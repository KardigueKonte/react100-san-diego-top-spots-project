import "./App.css";
import React, { useState, useEffect } from "react";
import axios from "axios";
import TopSpots from "./TopSpots";
import sanDiego from "./san-diego.jpg";

const App = () => {
  const [topspots, setTopspots] = useState([]);
  const [userLatitude, setUserLatitude] = useState(null);
  const [userLongitude, setUserLongitude] = useState(null);

  // GEOLOCATION
  useEffect(() => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const lat = (position.coords.latitude * Math.PI) / 180;
          const lng = (position.coords.longitude * Math.PI) / 180;
          setUserLatitude(lat);
          setUserLongitude(lng);
        },
        (error) => {
          console.error("Error getting location:", error.message);
        }
      );
    } else {
      console.log("Geolocation is not supported by this browser.");
    }
  }, []);

  // API FETCH
  useEffect(() => {
    axios
      .get("https://ccc.helloworldbox.com/items/top_spots")
      .then((response) => response.data.data)
      .then((data) => setTopspots(data));
  }, []);

  return (
    <div className="app-wrapper">

      {/* HERO SECTION */}
      <header className="hero" style={{ backgroundImage: `url(${sanDiego})` }}>
        <div className="hero-overlay">
          <h1 className="hero-title">San Diego Top Spots</h1>
          <p className="hero-subtitle">
            Discover the best attractions, restaurants, and hidden gems in America’s Finest City.
          </p>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="main-content">
        <h2 className="section-heading">Featured Locations</h2>
        <p className="section-description">
          Explore the top 30 must‑see places across San Diego.
        </p>

        <TopSpots
          spots={topspots}
          userLat={userLatitude}
          userLong={userLongitude}
        />
      </main>

      {/* FOOTER */}
      <footer className="footer">
        <p>© {new Date().getFullYear()} San Top Spots — All Rights Reserved</p>
      </footer>
    </div>
  );
};

export default App;
