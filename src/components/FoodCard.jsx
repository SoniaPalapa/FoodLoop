import { Link } from 'react-router-dom';
import { ArrowRight, Clock, MapPin, Package } from 'lucide-react';
import './FoodCard.css';

const FALLBACK_IMAGE =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='375' viewBox='0 0 600 375'%3E%3Crect width='600' height='375' fill='%23dcfce7'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-size='20' fill='%23166534'%3EFoodLoop Listing%3C/text%3E%3C/svg%3E";

function FoodCard({ food }) {
  const statusClass = `status-badge status-${food.status.toLowerCase()}`;

  return (
    <article className="food-card">
      <div className="food-card-media">
        <img
          src={food.image}
          alt={food.name}
          className="food-card-image"
          loading="lazy"
          onError={(e) => {
            e.currentTarget.src = FALLBACK_IMAGE;
          }}
        />
        <span className={`food-card-status ${statusClass}`}>{food.status}</span>
      </div>

      <div className="food-card-body">
        <div className="food-card-top">
          <span className="food-card-category">{food.category}</span>
          <span className="food-card-donor">{food.donorType}</span>
        </div>

        <h3 className="food-card-title">{food.name}</h3>

        <ul className="food-card-meta">
          <li>
            <Package size={16} aria-hidden="true" />
            <span>
              <strong>Qty:</strong> {food.quantity}
            </span>
          </li>
          <li>
            <MapPin size={16} aria-hidden="true" />
            <span>{food.location}</span>
          </li>
          <li>
            <Clock size={16} aria-hidden="true" />
            <span>
              <strong>Until:</strong> {food.availableUntil}
            </span>
          </li>
        </ul>

        <div className="food-card-footer">
          <Link to={`/food/${food.id}`} className="btn btn-primary food-card-btn">
            <span>View Details</span>
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}

export default FoodCard;