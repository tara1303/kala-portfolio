import React from "react";

export default function Contact() {
  const email = "hello@example.com"; // replace with your email
  return (
    <section className="contact container">
      <h2>Contact</h2>
      <p>If you'd like to work together or hear about how I can help, reach out:</p>
      <p className="contact-row">
        <a href={"mailto:" + email} className="btn">Email — {email}</a>
      </p>
      <div className="socials">
        {/* Replace hrefs with your actual profiles */}
        <a href="#" aria-label="Twitter">Twitter</a>
        <a href="#" aria-label="LinkedIn">LinkedIn</a>
        <a href="#" aria-label="GitHub">GitHub</a>
      </div>
    </section>
  );
}