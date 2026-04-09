import React from 'react';

const HeroSection = ({ info }) => {
  return (
    <section className="hero">
      <div className="hero-background"></div>
      <div className="hero-content">
        <div className="live-badge">
          <div className="live-dot"></div>
          ON AIR: Midday Briefing
        </div>
        <h1 className="hero-title">{info.name}</h1>
        <h2 className="hero-description" style={{ fontSize: "1.75rem", marginBottom: "1rem", color: "var(--text-primary)" }}>{info.slogan}</h2>
        <p className="hero-description">{info.description}</p>
        <button className="primary-btn">WATCH LIVE NOW</button>
      </div>
    </section>
  );
};

export default HeroSection;
