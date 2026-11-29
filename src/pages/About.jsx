import { Link } from 'react-router-dom';
import {
  ArrowRight,
  HeartHandshake,
  Leaf,
  ShieldCheck,
  Store,
  Users,
  Utensils,
} from 'lucide-react';
import './About.css';

function About() {
  return (
    <div className="about-page">
      {/* Page Hero */}
      <section className="about-hero">
        <div className="container">
          <span className="section-eyebrow">Our Mission</span>
          <h1 className="about-title">Bridging Surplus Food & Community Need</h1>
          <p className="about-lead">
            Every day, edible food goes to waste while local NGOs and families work hard to put
            nutritious meals on the table. FoodLoop builds a fast, trustworthy bridge between the
            two.
          </p>
        </div>
      </section>

      {/* Problem & Solution */}
      <section className="about-mission-section">
        <div className="container about-mission-grid">
          <div className="about-card">
            <div className="about-card-icon">
              <Leaf size={24} aria-hidden="true" />
            </div>
            <h2>Why FoodLoop Exists</h2>
            <p>
              Restaurants, bakeries, and grocery stores often end the day with safe, fresh surplus
              food. Meanwhile, individuals also have excess pantry staples after events or moves.
              Without a simple local coordination tool, that food often gets discarded.
            </p>
          </div>

          <div className="about-card">
            <div className="about-card-icon">
              <ShieldCheck size={24} aria-hidden="true" />
            </div>
            <h2>Responsible Food Sharing</h2>
            <p>
              FoodLoop focuses on clarity and safety: every listing includes category, quantity,
              pickup deadlines, and allergen details. Once claimed, only one receiver can collect
              an item—preventing duplicate trips and confusion.
            </p>
          </div>
        </div>
      </section>

      {/* Who We Connect */}
      <section className="about-stakeholders">
        <div className="container">
          <div className="about-center-header">
            <span className="section-eyebrow">Who Uses FoodLoop</span>
            <h2 className="section-title">One Platform, Four Community Pillars</h2>
          </div>

          <div className="pillars-grid">
            <div className="pillar-card">
              <Utensils size={26} className="pillar-icon" aria-hidden="true" />
              <h3>Restaurants & Cafes</h3>
              <p>Share freshly prepared meals and baked goods before closing hours.</p>
            </div>
            <div className="pillar-card">
              <Store size={26} className="pillar-icon" aria-hidden="true" />
              <h3>Grocery Stores</h3>
              <p>Donate surplus produce, dairy, and short-dated retail stock responsibly.</p>
            </div>
            <div className="pillar-card">
              <Users size={26} className="pillar-icon" aria-hidden="true" />
              <h3>Individual Donors</h3>
              <p>Pass along unopened pantry goods and event leftovers to nearby neighbors.</p>
            </div>
            <div className="pillar-card">
              <HeartHandshake size={26} className="pillar-icon" aria-hidden="true" />
              <h3>NGOs & Receivers</h3>
              <p>Discover real-time available food nearby and coordinate smooth pickups.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="about-cta-section">
        <div className="container about-cta-box">
          <div>
            <h2>See What’s Available in the Community</h2>
            <p>Browse current sample listings or join FoodLoop to participate.</p>
          </div>
          <div className="about-cta-actions">
            <Link to="/browse" className="btn btn-primary btn-lg">
              <span>Browse Available Food</span>
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <Link to="/register" className="btn btn-outline btn-lg">
              Join FoodLoop
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;