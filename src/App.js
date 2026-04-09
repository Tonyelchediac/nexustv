import React, { useState } from "react";
import "./App.css";
import HeroSection from "./components/HeroSection";
import NewsSection from "./components/NewsSection";
import ScheduleSection from "./components/ScheduleSection";
import { stationInfo, newsArticles, tvSchedule } from "./data/mockData";

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <div className="app-container" id="home">
      <nav className="navbar">
        <div className="logo">
          NEXUS<span>TV</span>
        </div>

        <button
          className="mobile-menu-btn"
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          {isMenuOpen ? "✖" : "☰"}
        </button>

        <div className={`nav-links ${isMenuOpen ? "active" : ""}`}>
          <a
            href="#home"
            className="nav-link"
            onClick={() => setIsMenuOpen(false)}
          >
            Home
          </a>
          <a
            href="#news"
            className="nav-link"
            onClick={() => setIsMenuOpen(false)}
          >
            News
          </a>
          <a
            href="#schedule"
            className="nav-link"
            onClick={() => setIsMenuOpen(false)}
          >
            Schedule
          </a>
          <a
            href="#live"
            className="nav-link"
            style={{ color: "var(--accent-cyan)" }}
            onClick={() => setIsMenuOpen(false)}
          >
            Live TV
          </a>
        </div>
      </nav>

      <main>
        <HeroSection info={stationInfo} />
        <NewsSection news={newsArticles} />
        <ScheduleSection schedule={tvSchedule} />
      </main>

      <footer className="footer">
        <p>
          &copy; {new Date().getFullYear()} Nexus TV Station. All rights
          reserved.
        </p>
        <p style={{ marginTop: "0.5rem", fontSize: "0.875rem" }}>
          Broadcasting globally from our headquarters.
        </p>
      </footer>
    </div>
  );
}

export default App;
