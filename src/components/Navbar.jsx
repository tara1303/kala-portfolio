import React from "react";

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="container nav-inner">
        <div className="brand">Kala<span className="accent">.</span></div>
        <nav>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#contact" className="cta">Contact</a>
        </nav>
      </div>
    </header>
  );
}