import React from "react";

export default function Hero() {
  return (
    <section className="hero container">
      <div className="hero-inner">
        <h1 className="hero-title">Design meets purpose.</h1>
        <p className="hero-sub">I build interactive React experiences — a mix of business-focused products and passion projects. Royal purple foundation, minimalist design, deliberate interactions.</p>
        <div className="hero-ctas">
          <a href="#projects" className="btn">See projects</a>
          <a href="#contact" className="btn ghost">Get in touch</a>
        </div>
      </div>
      <div className="hero-visual" aria-hidden>
        {/* visual placeholder: replace with image or interactive canvas */}
        <div className="visual-block">✨</div>
      </div>
    </section>
  );
}