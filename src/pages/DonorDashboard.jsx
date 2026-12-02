import { Link, useLocation } from 'react-router-dom';
import {
  AlertCircle,
  CheckCircle2,
  ClipboardList,
  Clock,
  Info,
  PackageCheck,
  PlusCircle,
  Sparkles,
  Store,
  Utensils,
} from 'lucide-react';
import FoodCard from '../components/FoodCard';
import { useAuth } from '../context/AuthContext';
import { useFood } from '../context/FoodContext';
import './DonorDashboard.css';

function DonorDashboard() {
  const { currentUser } = useAuth();
  const { foods } = useFood();
  const location = useLocation();
  const newlyAddedName = location.state?.newlyAddedName || '';

  // Guard: Not signed in
  if (!currentUser) {
    return (
      <section className="container donor-guard-wrap">
        <div className="donor-guard-card">
          <span className="donor-guard-icon" aria-hidden="true">
            <Store size={26} />
          </span>
          <h1>Donor Sign-In Required</h1>
          <p>
            Please sign in with a <strong>Donor</strong> account (or try the 1-click Demo Donor
            login) to view your Donor Dashboard and share surplus food.
          </p>
          <div className="donor-guard-actions">
            <Link to="/login" className="btn btn-primary">
              Go to Login
            </Link>
            <Link to="/register" className="btn btn-outline">
              Register as Donor
            </Link>
          </div>
        </div>
      </section>
    );
  }

  // Guard: Signed in as Receiver
  if (currentUser.role !== 'Donor') {
    return (
      <section className="container donor-guard-wrap">
        <div className="donor-guard-card">
          <span className="donor-guard-icon guard-warn" aria-hidden="true">
            <AlertCircle size={26} />
          </span>
          <h1>Donor Role Required</h1>
          <p>
            You are currently signed in as <strong>{currentUser.name}</strong> (
            <strong>{currentUser.role}</strong>). Switch to a Donor account to manage donations
            and add surplus food listings.
          </p>
          <div className="donor-guard-actions">
            <Link to="/browse" className="btn btn-primary">
              Browse Available Food
            </Link>
            <Link to="/login" className="btn btn-outline">
              Switch Account
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const myListings = foods.filter((item) => item.donorId === currentUser.id);

  const totalListings = myListings.length;
  const availableCount = myListings.filter((item) => item.status === 'Available').length;
  const claimedCount = myListings.filter((item) => item.status === 'Claimed').length;
  const completedCount = myListings.filter((item) => item.status === 'Collected').length;

  return (
    <div className="donor-dashboard-page">
      {/* Header */}
      <section className="donor-header">
        <div className="container donor-header-inner">
          <div>
            <span className="section-eyebrow">Donor Workspace</span>
            <h1 className="donor-title">Welcome, {currentUser.name}</h1>
            <p className="donor-subtitle">
              Track your surplus food listings, monitor donation statuses, and post new food items
              for local pickup.
            </p>
          </div>

          <Link to="/add-food" className="btn btn-primary btn-lg">
            <PlusCircle size={19} aria-hidden="true" />
            <span>Add Food</span>
          </Link>
        </div>
      </section>

      <section className="container donor-content">
        {/* Demo Notice */}
        <div className="donor-demo-note">
          <Info size={18} aria-hidden="true" />
          <span>
            <strong>Demo Storage Mode:</strong> Listings and statistics shown here are saved in
            your browser’s <code>localStorage</code> for this MVP.
          </span>
        </div>

        {/* Newly Added Banner */}
        {newlyAddedName && (
          <div className="donor-success-banner" role="status">
            <CheckCircle2 size={20} aria-hidden="true" />
            <div>
              <strong>Listing Published!</strong> “{newlyAddedName}” is now live in your Donor
              Dashboard and visible on the Browse Food page.
            </div>
          </div>
        )}

        {/* Statistics Cards */}
        <div className="donor-stats-grid" aria-label="Donor listing statistics">
          <div className="donor-stat-card">
            <div className="stat-card-top">
              <span className="stat-label">Total Listings</span>
              <span className="stat-icon stat-icon-slate" aria-hidden="true">
                <ClipboardList size={18} />
              </span>
            </div>
            <strong className="stat-value">{totalListings}</strong>
            <span className="stat-hint">All food items you have posted</span>
          </div>

          <div className="donor-stat-card">
            <div className="stat-card-top">
              <span className="stat-label">Available Food</span>
              <span className="stat-icon stat-icon-green" aria-hidden="true">
                <Sparkles size={18} />
              </span>
            </div>
            <strong className="stat-value text-green">{availableCount}</strong>
            <span className="stat-hint">Ready to be claimed by receivers</span>
          </div>

          <div className="donor-stat-card">
            <div className="stat-card-top">
              <span className="stat-label">Claimed Food</span>
              <span className="stat-icon stat-icon-amber" aria-hidden="true">
                <Clock size={18} />
              </span>
            </div>
            <strong className="stat-value stat-amber">{claimedCount}</strong>
            <span className="stat-hint">Reserved & awaiting pickup</span>
          </div>

          <div className="donor-stat-card">
            <div className="stat-card-top">
              <span className="stat-label">Completed Donations</span>
              <span className="stat-icon stat-icon-blue" aria-hidden="true">
                <PackageCheck size={18} />
              </span>
            </div>
            <strong className="stat-value stat-blue">{completedCount}</strong>
            <span className="stat-hint">Successfully collected meals</span>
          </div>
        </div>

        {/* My Food Listings */}
        <div className="donor-listings-section">
          <div className="section-header">
            <div>
              <h2 className="section-title">My Food Listings</h2>
              <p className="section-subtitle">
                Showing {myListings.length} listing{myListings.length === 1 ? '' : 's'} created by{' '}
                {currentUser.name}.
              </p>
            </div>
            <Link to="/browse" className="btn btn-outline btn-sm">
              View Public Browse Page
            </Link>
          </div>

          {myListings.length > 0 ? (
            <div className="donor-listings-grid">
              {myListings.map((food) => (
                <div key={food.id} className="donor-card-wrapper">
                  <FoodCard food={food} />
                  {food.allergens && (
                    <div className="donor-card-extra">
                      <span>
                        <strong>Allergens:</strong> {food.allergens}
                      </span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="donor-empty-state">
              <div className="donor-empty-icon" aria-hidden="true">
                <Utensils size={32} />
              </div>
              <h3>You haven’t posted any surplus food yet</h3>
              <p>
                Click “Add Food” to publish your first surplus meal, bakery batch, or grocery
                crate for local NGOs and neighbors.
              </p>
              <Link to="/add-food" className="btn btn-primary">
                <PlusCircle size={17} aria-hidden="true" />
                <span>Add Your First Food Listing</span>
              </Link>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default DonorDashboard;