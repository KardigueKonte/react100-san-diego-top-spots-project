import "./App.css";
import { useState } from "react";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="nav-logo">San Top Spots</div>

      <div className={`nav-links ${open ? "open" : ""}`}>
        <a href="#" className="nav-item">Home</a>
        <a href="#" className="nav-item">Top Spots</a>
        <a href="#" className="nav-item">Map</a>
        <a href="#" className="nav-item">About</a>
      </div>

      <div
        className={`nav-toggle ${open ? "open" : ""}`}
        onClick={() => setOpen(!open)}
      >
        <span></span>
        <span></span>
        <span></span>
      </div>
    </nav>
  );
};

export default Navbar;
