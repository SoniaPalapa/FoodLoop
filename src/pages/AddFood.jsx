import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  AlertCircle,
  AlertTriangle,
  ArrowLeft,
  Calendar,
  Camera,
  CheckCircle2,
  FileText,
  Info,
  Loader2,
  MapPin,
  Package,
  PlusCircle,
  Store,
  Tag,
  Utensils,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useFood } from '../context/FoodContext';
import { CATEGORY_SAMPLE_IMAGES, FOOD_CATEGORIES } from '../data/sampleFoods';
import './AddFood.css';

const ALLERGEN_PRESETS = ['None', 'Dairy', 'Gluten', 'Nuts', 'Eggs', 'Soy'];

const DONOR_TYPES = ['Restaurant', 'Bakery', 'Grocery Store', 'Individual Donor', 'Catering'];

function getDefaultDateTimeLocal(hoursFromNow) {
  const target = new Date(Date.now() + hoursFromNow * 60 * 60 * 1000);
  const offsetMs = target.getTimezoneOffset() * 60 * 1000;
  return new Date(target.getTime() - offsetMs).toISOString().slice(0, 16);
}

function isValidImageUrl(value) {
  const trimmed = value.trim();
  return (
    trimmed.startsWith('https://') ||
    trimmed.startsWith('http://') ||
    trimmed.startsWith('data:image/')
  );
}

function AddFood() {
  const { currentUser } = useAuth();
  const { addFoodListing } = useFood();
  const navigate = useNavigate();
  const redirectTimerRef = useRef(null);

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    category: 'Cooked Meals',
    donorType: 'Restaurant',
    quantity: '',
    image: '',
    location: '',
    availableFrom: getDefaultDateTimeLocal(0),
    expiresAt: getDefaultDateTimeLocal(5),
    allergens: '',
  });

  const [fieldErrors, setFieldErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [previewBroken, setPreviewBroken] = useState(false);

  useEffect(() => {
    return () => {
      if (redirectTimerRef.current) {
        clearTimeout(redirectTimerRef.current);
      }
    };
  }, []);

  if (!currentUser || currentUser.role !== 'Donor') {
    return (
      <section className="container add-food-guard-wrap">
        <div className="add-food-guard-card">
          <span className="add-food-guard-icon" aria-hidden="true">
            <Store size={26} />
          </span>
          <h1>{!currentUser ? 'Donor Login Required' : 'Donor Role Required'}</h1>
          <p>
            {!currentUser
              ? 'Please sign in as a Donor (or use Demo Donor on the Login page) to publish surplus food listings.'
              : `You are currently signed in as a Receiver (${currentUser.name}). Only Donor accounts can post new food listings.`}
          </p>
          <div className="add-food-guard-actions">
            <Link to="/login" className="btn btn-primary">
              Go to Login
            </Link>
            <Link to="/browse" className="btn btn-outline">
              Browse Food
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const handleFieldChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (field === 'image') {
      setPreviewBroken(false);
    }
    if (fieldErrors[field]) {
      setFieldErrors((prev) => ({ ...prev, [field]: '' }));
    }
    if (formError) {
      setFormError('');
    }
  };

  const handleUseSampleImage = () => {
    const presetUrl =
      CATEGORY_SAMPLE_IMAGES[formData.category] || CATEGORY_SAMPLE_IMAGES['Cooked Meals'];
    handleFieldChange('image', presetUrl);
  };

  const handleAllergenPresetClick = (preset) => {
    if (preset === 'None') {
      handleFieldChange('allergens', 'None');
      return;
    }

    const current = formData.allergens.trim();
    if (!current || current.toLowerCase() === 'none') {
      handleFieldChange('allergens', preset);
      return;
    }

    const existingList = current
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean);

    if (existingList.some((item) => item.toLowerCase() === preset.toLowerCase())) {
      return;
    }

    handleFieldChange('allergens', `${existingList.join(', ')}, ${preset}`);
  };

  const validateForm = () => {
    const errors = {};

    const name = formData.name.trim();
    const description = formData.description.trim();
    const quantity = formData.quantity.trim();
    const image = formData.image.trim();
    const location = formData.location.trim();
    const allergens = formData.allergens.trim();

    if (!name) {
      errors.name = 'Food name is required.';
    } else if (name.length < 3) {
      errors.name = 'Food name must be at least 3 characters.';
    }

    if (!description) {
      errors.description = 'Description is required.';
    } else if (description.length < 10) {
      errors.description = 'Please enter at least 10 characters describing the food.';
    }

    if (!formData.category) {
      errors.category = 'Please choose a food category.';
    }

    if (!quantity) {
      errors.quantity = 'Quantity is required (e.g., "15 meal boxes" or "8 kg").';
    } else if (quantity.length < 2) {
      errors.quantity = 'Please enter a clear quantity.';
    }

    if (!image) {
      errors.image = 'Food image URL is required (or click "Use Sample Photo" below).';
    } else if (!isValidImageUrl(image)) {
      errors.image = 'Enter a valid image URL starting with https:// or http://.';
    }

    if (!location) {
      errors.location = 'Pickup location is required.';
    } else if (location.length < 3) {
      errors.location = 'Please provide a clear neighborhood or pickup area.';
    }

    if (!formData.availableFrom) {
      errors.availableFrom = 'Available date and time is required.';
    }

    if (!formData.expiresAt) {
      errors.expiresAt = 'Expiry date and time is required.';
    } else {
      const availableDate = new Date(formData.availableFrom);
      const expiryDate = new Date(formData.expiresAt);
      const now = new Date();

      if (Number.isNaN(expiryDate.getTime())) {
        errors.expiresAt = 'Please enter a valid expiry date and time.';
      } else if (expiryDate <= now) {
        errors.expiresAt = 'Expiry date and time must be in the future.';
      } else if (
        formData.availableFrom &&
        !Number.isNaN(availableDate.getTime()) &&
        expiryDate <= availableDate
      ) {
        errors.expiresAt = 'Expiry date and time must be after the available time.';
      }
    }

    if (!allergens) {
      errors.allergens = 'Allergen information is required (select "None" if allergen-free).';
    }

    return errors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormError('');

    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setFormError('Please fix the highlighted fields before publishing your food listing.');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    setIsSubmitting(true);

    redirectTimerRef.current = setTimeout(() => {
      const created = addFoodListing(formData, currentUser);
      setIsSubmitting(false);

      navigate('/donor-dashboard', {
        state: { newlyAddedName: created.name },
      });
    }, 450);
  };

  const showLivePreview = isValidImageUrl(formData.image) && !previewBroken;

  return (
    <div className="add-food-page">
      <section className="add-food-header">
        <div className="container">
          <Link to="/donor-dashboard" className="back-link">
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Back to Donor Dashboard</span>
          </Link>
          <h1>Add Surplus Food Listing</h1>
          <p>
            Provide clear food details, pickup window, and allergen notes so receivers can safely
            claim and collect your donation.
          </p>
        </div>
      </section>

      <section className="container add-food-content">
        <div className="add-food-card">
          <div className="add-food-demo-banner">
            <Info size={18} aria-hidden="true" />
            <span>
              <strong>Demo Mode:</strong> Submitted listings are stored in browser{' '}
              <code>localStorage</code> and appear immediately on your Donor Dashboard and Browse
              Food.
            </span>
          </div>

          {formError && (
            <div className="add-food-alert" role="alert">
              <AlertCircle size={18} aria-hidden="true" />
              <span>{formError}</span>
            </div>
          )}

          <form className="add-food-form" onSubmit={handleSubmit} noValidate>
            {/* Food Name */}
            <div className="af-field">
              <label htmlFor="food-name">Food Name *</label>
              <div className="af-input-wrap">
                <Utensils size={18} className="af-icon" aria-hidden="true" />
                <input
                  id="food-name"
                  type="text"
                  placeholder="e.g., Fresh Vegetable Pulao Boxes"
                  value={formData.name}
                  onChange={(e) => handleFieldChange('name', e.target.value)}
                  className={fieldErrors.name ? 'is-invalid' : ''}
                  aria-invalid={Boolean(fieldErrors.name)}
                />
              </div>
              {fieldErrors.name && (
                <p className="field-error" role="alert">
                  {fieldErrors.name}
                </p>
              )}
            </div>

            {/* Description */}
            <div className="af-field">
              <label htmlFor="food-description">Description *</label>
              <div className="af-textarea-wrap">
                <FileText size={18} className="af-textarea-icon" aria-hidden="true" />
                <textarea
                  id="food-description"
                  rows={3}
                  placeholder="Describe packaging, freshness, storage condition, or pickup instructions..."
                  value={formData.description}
                  onChange={(e) => handleFieldChange('description', e.target.value)}
                  className={fieldErrors.description ? 'is-invalid' : ''}
                  aria-invalid={Boolean(fieldErrors.description)}
                />
              </div>
              {fieldErrors.description && (
                <p className="field-error" role="alert">
                  {fieldErrors.description}
                </p>
              )}
            </div>

            {/* Category, Donor Type & Quantity */}
            <div className="af-grid-3">
              <div className="af-field">
                <label htmlFor="food-category">Category *</label>
                <div className="af-input-wrap">
                  <Tag size={17} className="af-icon" aria-hidden="true" />
                  <select
                    id="food-category"
                    value={formData.category}
                    onChange={(e) => handleFieldChange('category', e.target.value)}
                    className={fieldErrors.category ? 'is-invalid' : ''}
                  >
                    {FOOD_CATEGORIES.map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                </div>
                {fieldErrors.category && (
                  <p className="field-error" role="alert">
                    {fieldErrors.category}
                  </p>
                )}
              </div>

              <div className="af-field">
                <label htmlFor="donor-type">Donor Type</label>
                <div className="af-input-wrap">
                  <Store size={17} className="af-icon" aria-hidden="true" />
                  <select
                    id="donor-type"
                    value={formData.donorType}
                    onChange={(e) => handleFieldChange('donorType', e.target.value)}
                  >
                    {DONOR_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="af-field">
                <label htmlFor="food-quantity">Quantity *</label>
                <div className="af-input-wrap">
                  <Package size={17} className="af-icon" aria-hidden="true" />
                  <input
                    id="food-quantity"
                    type="text"
                    placeholder="e.g., 20 meal boxes or 10 kg"
                    value={formData.quantity}
                    onChange={(e) => handleFieldChange('quantity', e.target.value)}
                    className={fieldErrors.quantity ? 'is-invalid' : ''}
                    aria-invalid={Boolean(fieldErrors.quantity)}
                  />
                </div>
                {fieldErrors.quantity && (
                  <p className="field-error" role="alert">
                    {fieldErrors.quantity}
                  </p>
                )}
              </div>
            </div>

            {/* Pickup Location */}
            <div className="af-field">
              <label htmlFor="food-location">Pickup Location (Area / Neighborhood) *</label>
              <div className="af-input-wrap">
                <MapPin size={18} className="af-icon" aria-hidden="true" />
                <input
                  id="food-location"
                  type="text"
                  placeholder="e.g., Indiranagar, Bengaluru"
                  value={formData.location}
                  onChange={(e) => handleFieldChange('location', e.target.value)}
                  className={fieldErrors.location ? 'is-invalid' : ''}
                  aria-invalid={Boolean(fieldErrors.location)}
                />
              </div>
              <p className="field-hint">
                Share only the neighborhood or general pickup landmark publicly—do not share private
                phone numbers here.
              </p>
              {fieldErrors.location && (
                <p className="field-error" role="alert">
                  {fieldErrors.location}
                </p>
              )}
            </div>

            {/* Availability & Expiry Date/Time */}
            <div className="af-grid-2">
              <div className="af-field">
                <label htmlFor="available-from">Available Date & Time *</label>
                <div className="af-input-wrap">
                  <Calendar size={17} className="af-icon" aria-hidden="true" />
                  <input
                    id="available-from"
                    type="datetime-local"
                    value={formData.availableFrom}
                    onChange={(e) => handleFieldChange('availableFrom', e.target.value)}
                    className={fieldErrors.availableFrom ? 'is-invalid' : ''}
                    aria-invalid={Boolean(fieldErrors.availableFrom)}
                  />
                </div>
                {fieldErrors.availableFrom && (
                  <p className="field-error" role="alert">
                    {fieldErrors.availableFrom}
                  </p>
                )}
              </div>

              <div className="af-field">
                <label htmlFor="expires-at">Expiry Date & Time *</label>
                <div className="af-input-wrap">
                  <Calendar size={17} className="af-icon" aria-hidden="true" />
                  <input
                    id="expires-at"
                    type="datetime-local"
                    value={formData.expiresAt}
                    onChange={(e) => handleFieldChange('expiresAt', e.target.value)}
                    className={fieldErrors.expiresAt ? 'is-invalid' : ''}
                    aria-invalid={Boolean(fieldErrors.expiresAt)}
                  />
                </div>
                {fieldErrors.expiresAt && (
                  <p className="field-error" role="alert">
                    {fieldErrors.expiresAt}
                  </p>
                )}
              </div>
            </div>

            {/* Food Image URL + Sample Preset Helper + Preview */}
            <div className="af-field">
              <div className="af-label-row">
                <label htmlFor="food-image">Food Image URL *</label>
                <button
                  type="button"
                  className="sample-photo-btn"
                  onClick={handleUseSampleImage}
                >
                  Use Sample {formData.category} Photo
                </button>
              </div>
              <div className="af-input-wrap">
                <Camera size={18} className="af-icon" aria-hidden="true" />
                <input
                  id="food-image"
                  type="url"
                  placeholder="https://images.unsplash.com/..."
                  value={formData.image}
                  onChange={(e) => handleFieldChange('image', e.target.value)}
                  className={fieldErrors.image ? 'is-invalid' : ''}
                  aria-invalid={Boolean(fieldErrors.image)}
                />
              </div>
              {fieldErrors.image && (
                <p className="field-error" role="alert">
                  {fieldErrors.image}
                </p>
              )}

              {showLivePreview && (
                <div className="image-preview-box">
                  <img
                    src={formData.image}
                    alt="Food listing preview"
                    onError={() => setPreviewBroken(true)}
                  />
                  <span>
                    <CheckCircle2 size={15} aria-hidden="true" />
                    Image preview loaded
                  </span>
                </div>
              )}

              {previewBroken && (
                <p className="field-error" role="alert">
                  Could not load preview from this URL—please check the link or use a sample photo.
                </p>
              )}
            </div>

            {/* Allergen Information */}
            <div className="af-field">
              <label htmlFor="food-allergens">Allergen Information *</label>
              <div className="af-input-wrap">
                <AlertTriangle size={18} className="af-icon" aria-hidden="true" />
                <input
                  id="food-allergens"
                  type="text"
                  placeholder="e.g., Dairy, Gluten, Nuts (or type None)"
                  value={formData.allergens}
                  onChange={(e) => handleFieldChange('allergens', e.target.value)}
                  className={fieldErrors.allergens ? 'is-invalid' : ''}
                  aria-invalid={Boolean(fieldErrors.allergens)}
                />
              </div>

              <div className="allergen-chips" aria-label="Quick allergen tags">
                <span className="chips-label">Quick add:</span>
                {ALLERGEN_PRESETS.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    className="allergen-chip"
                    onClick={() => handleAllergenPresetClick(preset)}
                  >
                    + {preset}
                  </button>
                ))}
              </div>

              {fieldErrors.allergens && (
                <p className="field-error" role="alert">
                  {fieldErrors.allergens}
                </p>
              )}
            </div>

            {/* Submit Actions */}
            <div className="af-actions">
              <Link to="/donor-dashboard" className="btn btn-outline">
                Cancel
              </Link>
              <button
                type="submit"
                className="btn btn-primary btn-lg"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 size={18} className="spin-icon" aria-hidden="true" />
                    <span>Publishing Listing...</span>
                  </>
                ) : (
                  <>
                    <PlusCircle size={18} aria-hidden="true" />
                    <span>Publish Food Listing</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}

export default AddFood;