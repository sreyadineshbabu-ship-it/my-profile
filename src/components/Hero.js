import React from 'react';

function Hero() {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <h1>Sreya PK</h1>
            <p className="tagline">Computer science student passionate about programming, web development, and building innovative software solutions.</p>
            <div className="hero-buttons">
              <a href="#projects" className="btn btn-primary">View My Work</a>
              <a href="#contact" className="btn btn-secondary">Get In Touch</a>
            </div>
          </div>
          <div className="hero-image">
            <div className="profile-placeholder">
              <span>Sreya PK</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
