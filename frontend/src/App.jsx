import React from "react";
import "./App.css";

export default function App() {
  return (
    <div>

      {/* HERO */}
      <section className="hero">
        <h1>NovaCore Digital</h1>
        <p className="tagline">
          Building modern digital experiences for growing businesses.
        </p>
        <p className="desc">
          We help startups and businesses grow with websites, marketing, branding, and AI automation.
        </p>
        <a href="#contact1" class="btn btn-light btn-lg">Book a Free Consultation</a>

      </section>

      {/* ABOUT */}
      <section className="about">
        <h2>About Us</h2>
        <p>
          NovaCore Digital is a modern agency focused on clean design, fast delivery, and conversion-focused solutions.
        </p>

        <div className="about-box">
          <div>⚡ Fast Delivery</div>
          <div>🎨 Clean Design</div>
          <div>📈 Growth Focused</div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="services">
        <h2>Our Services</h2>

        <div className="grid">
          <div className="card">
            <h3>Website Design & Development</h3>
            <p>Modern responsive websites.</p>
          </div>

          <div className="card">
            <h3>Social Media Marketing</h3>
            <p>Content, reels, campaigns.</p>
          </div>

          <div className="card">
            <h3>Branding & Design</h3>
            <p>Logos, posters, identity.</p>
          </div>

          <div className="card">
            <h3>SEO & Marketing</h3>
            <p>Google ranking & leads.</p>
          </div>

          <div className="card">
            <h3>AI Automation</h3>
            <p>Chatbots & workflows.</p>
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section className="why">
        <h2>Why Choose Us</h2>

        <div className="grid">
          <div>Fast Delivery</div>
          <div>Modern UI/UX</div>
          <div>Affordable</div>
          <div>Business Strategy</div>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="projects">
        <h2>Our Projects</h2>

        <div className="grid">
          <div className="card">Restaurant Website Redesign</div>
          <div className="card">Real Estate Lead Page</div>
          <div className="card">Fitness Campaign</div>
          <div className="card">AI Chatbot System</div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="testimonials">
        <h2>Testimonials</h2>

        <div className="grid">
          <div className="card">
            “NovaCore transformed our online presence.”
            <h4>- Sarah Mitchell</h4>
          </div>

          <div className="card">
            “Delivered a modern website within days.”
            <h4>- Daniel Weber</h4>
          </div>

          <div className="card">
            “Helped us generate more leads.”
            <h4>- Aisha Khan</h4>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="contact" id="contact1">
        <h2>Contact Us</h2>

        <form>
          <input type="text" placeholder="Name" />
          <input type="email" placeholder="Email" />
          <textarea placeholder="Message"></textarea>
          <button type="submit">Submit</button>
        </form>

        <div className="info">
          <p>Email: hello@novacoredigital.com</p>
          <p>Phone: +91 9876543210</p>
          <p>Location: Berlin, Germany</p>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        © 2026 NovaCore Digital
      </footer>

    </div>
  );
}