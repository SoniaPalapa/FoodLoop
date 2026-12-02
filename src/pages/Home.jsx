import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  HeartHandshake,
  Search,
  Sparkles,
  Utensils,
} from 'lucide-react';
import FoodCard from '../components/FoodCard';
import { useFood } from '../context/FoodContext';
import { SAMPLE_IMPACT_STATS } from '../data/sampleFoods';
import './Home.css';

function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();
  const { foods } = useFood();

  const featuredFoods = foods
    .filter((item) => item.status === 'Available')
    .slice(0, 3);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    if (trimmed) {
      navigate(`/browse?q=${encodeURIComponent(trimmed)}`);
    } else {
      navigate('/browse');
    }
  };

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container hero-grid">
          <div className="hero-content">
            <span className="hero-pill">
              <Sparkles size={15} aria-hidden="true" />
              Zero-Waste Community Food Sharing
            </span>
            <h1 className="hero-title">
              Turn Surplus Food Into <span className="text-green">Community Nourishment</span>
            </h1>
            <p className="hero-subtitle">
              FoodLoop connects restaurants, grocery stores, and individuals with excess food to
              local NGOs and community members—keeping good food out of landfills.
            </p>

            <form className="hero-search-form" onSubmit={handleSearchSubmit} role="search">
              <label htmlFor="hero-search-input" className="sr-only">
                Search available food
              </label>
              <div className="hero-search-input-wrap">
                <Search size={19} className="hero-search-icon" aria-hidden="true" />
                <input
                  id="hero-search-input"
                  type="text"
                  placeholder="Search bread, meals, vegetables..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <button type="submit" className="btn btn-primary btn-lg">
                Search Food
              </button>
            </form>

            <div className="hero-actions">
              <Link to="/register" className="btn btn-outline">
                Join FoodLoop
              </Link>
              <Link to="/about" className="hero-text-link">
                Learn how our mission works <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-card-visual">
              <img
                src="https://images.unsplash.com/photo-1488459716781-31db52582fe9?auto=format&fit=crop&w=900&q=80"
                alt="Fresh community produce ready for sharing"
                className="hero-image"
              />
              <div className="hero-floating-badge">
                <CheckCircle2 size={20} className="text-green" aria-hidden="true" />
                <div>
                  <strong>Safe Local Pickups</strong>
                  <span>Verified community coordination</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Statistics */}
      <section className="impact-section" aria-labelledby="impact-heading">
        <div className="container">
          <div className="impact-header">
            <div>
              <h2 id="impact-heading" className="impact-title">
                Community Impact Snapshot
              </h2>
              <p className="impact-caption">
                Tracking surplus rescued across local restaurants, grocers, and neighbors.
              </p>
            </div>
            <span className="demo-badge">Sample Demo Statistics</span>
          </div>

          <div className="impact-grid">
            <div className="impact-card">
              <span className="impact-value">{SAMPLE_IMPACT_STATS.totalListings}</span>
              <span className="impact-label">Total Food Listings</span>
            </div>
            <div className="impact-card">
              <span className="impact-value">{SAMPLE_IMPACT_STATS.completedDonations}</span>
              <span className="impact-label">Completed Donations</span>
            </div>
            <div className="impact-card">
              <span className="impact-value">{SAMPLE_IMPACT_STATS.foodCollectedMeals}</span>
              <span className="impact-label">Meals Collected</span>
            </div>
            <div className="impact-card">
              <span className="impact-value">{SAMPLE_IMPACT_STATS.estimatedFoodSavedKg}</span>
              <span className="impact-label">Estimated Food Saved</span>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Food Listings */}
      <section className="featured-section">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-eyebrow">Available Near You</span>
              <h2 className="section-title">Featured Food Listings</h2>
              <p className="section-subtitle">
                Fresh surplus food currently available for pickup by NGOs and community receivers.
              </p>
            </div>
            <Link to="/browse" className="btn btn-outline">
              <span>Browse All Food</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <div className="food-grid">
            {featuredFoods.map((food) => (
              <FoodCard key={food.id} food={food} />
            ))}
          </div>
        </div>
      </section>

      {/* How FoodLoop Works */}
      <section className="how-section">
        <div className="container">
          <div className="how-header">
            <span className="section-eyebrow">Simple 3-Step Flow</span>
            <h2 className="section-title">How FoodLoop Works</h2>
            <p className="section-subtitle">
              Designed to make surplus food sharing fast, transparent, and zero-waste.
            </p>
          </div>

          <div className="steps-grid">
            <div className="step-card">
              <div className="step-icon">
                <Utensils size={24} aria-hidden="true" />
              </div>
              <span className="step-number">Step 01</span>
              <h3>Donors List Surplus</h3>
              <p>
                Restaurants, grocery stores, and individuals post available food with quantity,
                pickup window, and allergen notes.
              </p>
            </div>

            <div className="step-card">
              <div className="step-icon">
                <CalendarClock size={24} aria-hidden="true" />
              </div>
              <span className="step-number">Step 02</span>
              <h3>Receivers Browse & Claim</h3>
              <p>
                NGOs and local receivers search by category or location and claim available items
                before they expire.
              </p>
            </div>

            <div className="step-card">
              <div className="step-icon">
                <HeartHandshake size={24} aria-hidden="true" />
              </div>
              <span className="step-number">Step 03</span>
              <h3>Coordinate Pickup</h3>
              <p>
                Food is safely collected within the pickup window without publicly exposing private
                contact details.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Join CTA Banner */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-box">
            <div>
              <h2>Ready to Help Build a Zero-Waste Community?</h2>
              <p>
                Whether you have surplus meals to share or represent an NGO looking for food,
                FoodLoop makes every meal count.
              </p>
            </div>
            <div className="cta-buttons">
              <Link to="/register" className="btn btn-primary btn-lg">
                Join FoodLoop
              </Link>
              <Link to="/browse" className="btn btn-ghost-white btn-lg">
                Explore Listings
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;