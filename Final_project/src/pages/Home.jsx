import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <main className="home-landing">
      <header className="home-hero">
        <div className="home-top-actions">
          <Link to="/login" className="btn-login">Login</Link>
        </div>
        <div className="home-hero-inner">
          <div className="home-brand">OE</div>
          <h1 className="hero-title">Office Attendance</h1>
          <p className="hero-sub">A simple, open demo for tracking employee check-ins, working hours, and attendance reports.</p>

          <div className="hero-cta">
            <Link to="/login" className="btn-login">Get Started</Link>
          </div>
        </div>
      </header>

      <section className="features container">
        <h2 style={{gridColumn: '1 / -1'}}>Features</h2>
        <div className="feature-card">
          <div className="feature-icon">👥</div>
          <h4>Trainer Management</h4>
          <p>Create and maintain trainer profiles with skills and contact details.</p>
        </div>

        <div className="feature-card">
          <div className="feature-icon">📅</div>
          <h4>Session Scheduling</h4>
          <p>Plan sessions with clear timing and conflict detection.</p>
        </div>

        <div className="feature-card">
          <div className="feature-icon">⏱️</div>
          <h4>Attendance Tracking</h4>
          <p>Check-in/out with automatic hours calculation and status badges.</p>
        </div>

        <div className="feature-card">
          <div className="feature-icon">📊</div>
          <h4>Reports & Analytics</h4>
          <p>Export CSV and view summarized insights by trainer and date.</p>
        </div>
      </section>

      {/* About section removed per request */}

      <footer style={{padding: '22px 0', textAlign: 'center', color: 'var(--muted)'}}>
        <div className="container">© {new Date().getFullYear()} Office Attendance</div>
      </footer>
    </main>
  );
}
