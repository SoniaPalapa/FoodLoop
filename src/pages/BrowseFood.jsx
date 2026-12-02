import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Filter, PackageX, RotateCcw, Search } from 'lucide-react';
import FoodCard from '../components/FoodCard';
import { useFood } from '../context/FoodContext';
import { FOOD_CATEGORIES, FOOD_STATUSES } from '../data/sampleFoods';
import './BrowseFood.css';

function BrowseFood() {
  const { foods, locations } = useFood();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';

  const [searchTerm, setSearchTerm] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedLocation, setSelectedLocation] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');

  useEffect(() => {
    setSearchTerm(searchParams.get('q') || '');
  }, [searchParams]);

  const handleSearchChange = (value) => {
    setSearchTerm(value);
    if (value.trim()) {
      setSearchParams({ q: value }, { replace: true });
    } else {
      setSearchParams({}, { replace: true });
    }
  };

  const handleResetFilters = () => {
    setSearchTerm('');
    setSelectedCategory('All');
    setSelectedLocation('All');
    setSelectedStatus('All');
    setSearchParams({}, { replace: true });
  };

  const hasActiveFilters =
    searchTerm.trim() !== '' ||
    selectedCategory !== 'All' ||
    selectedLocation !== 'All' ||
    selectedStatus !== 'All';

  const filteredFoods = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    return foods.filter((food) => {
      const matchesSearch =
        !query ||
        food.name.toLowerCase().includes(query) ||
        food.description.toLowerCase().includes(query) ||
        food.category.toLowerCase().includes(query);

      const matchesCategory =
        selectedCategory === 'All' || food.category === selectedCategory;

      const matchesLocation =
        selectedLocation === 'All' || food.location === selectedLocation;

      const matchesStatus =
        selectedStatus === 'All' || food.status === selectedStatus;

      return matchesSearch && matchesCategory && matchesLocation && matchesStatus;
    });
  }, [foods, searchTerm, selectedCategory, selectedLocation, selectedStatus]);

  return (
    <div className="browse-page">
      <section className="browse-header">
        <div className="container">
          <span className="section-eyebrow">Community Food Directory</span>
          <h1 className="browse-title">Browse Surplus Food</h1>
          <p className="browse-subtitle">
            Search and filter food listings by name, category, neighborhood, or availability
            status.
          </p>
        </div>
      </section>

      <section className="container browse-content">
        {/* Search & Filter Panel */}
        <div className="filter-panel" role="region" aria-label="Search and filter food listings">
          <div className="filter-panel-top">
            <div className="filter-heading">
              <Filter size={18} aria-hidden="true" />
              <span>Filter Listings</span>
            </div>
            {hasActiveFilters && (
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={handleResetFilters}
              >
                <RotateCcw size={15} aria-hidden="true" />
                <span>Clear Filters</span>
              </button>
            )}
          </div>

          <div className="filter-controls">
            <div className="filter-field filter-search">
              <label htmlFor="browse-search">Search Food Name</label>
              <div className="input-icon-wrap">
                <Search size={18} aria-hidden="true" />
                <input
                  id="browse-search"
                  type="text"
                  placeholder="e.g., Sourdough, Thali, Vegetables..."
                  value={searchTerm}
                  onChange={(e) => handleSearchChange(e.target.value)}
                />
              </div>
            </div>

            <div className="filter-field">
              <label htmlFor="filter-category">Category</label>
              <select
                id="filter-category"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
              >
                <option value="All">All Categories</option>
                {FOOD_CATEGORIES.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            <div className="filter-field">
              <label htmlFor="filter-location">Location</label>
              <select
                id="filter-location"
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
              >
                <option value="All">All Locations</option>
                {locations.map((location) => (
                  <option key={location} value={location}>
                    {location}
                  </option>
                ))}
              </select>
            </div>

            <div className="filter-field">
              <label htmlFor="filter-status">Availability</label>
              <select
                id="filter-status"
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
              >
                <option value="All">All Statuses</option>
                {FOOD_STATUSES.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Results Meta */}
        <div className="browse-results-bar">
          <p>
            Showing <strong>{filteredFoods.length}</strong> of{' '}
            <strong>{foods.length}</strong> listings
          </p>
        </div>

        {/* Listings Grid or Empty State */}
        {filteredFoods.length > 0 ? (
          <div className="browse-grid">
            {filteredFoods.map((food) => (
              <FoodCard key={food.id} food={food} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <div className="empty-state-icon" aria-hidden="true">
              <PackageX size={36} />
            </div>
            <h2>No matching food listings found</h2>
            <p>
              Try adjusting your search keywords or clearing your category, location, and status
              filters.
            </p>
            <button type="button" className="btn btn-primary" onClick={handleResetFilters}>
              <RotateCcw size={16} aria-hidden="true" />
              <span>Reset All Filters</span>
            </button>
          </div>
        )}
      </section>
    </div>
  );
}

export default BrowseFood;