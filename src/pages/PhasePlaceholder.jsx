import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Layers } from 'lucide-react';
import { useFood } from '../context/FoodContext';
import './PhasePlaceholder.css';

function PhasePlaceholder({ title, description, phaseLabel = 'Upcoming Phase' }) {
  const { id } = useParams();
  const { foods } = useFood();
  const matchedFood = id ? foods.find((item) => item.id === id) : null;

  return (
    <section className="container placeholder-wrap">
      <div className="placeholder-card">
        <span className="placeholder-pill">
          <Layers size={15} aria-hidden="true" />
          {phaseLabel}
        </span>

        <h1>{matchedFood ? matchedFood.name : title}</h1>

        <p>
          {matchedFood
            ? `You selected "${matchedFood.name}" (${matchedFood.quantity} · ${matchedFood.location}). Full Food Details, Allergen Notes, and Receiver Claiming will be built in the next phase.`
            : description}
        </p>

        <div className="placeholder-actions">
          <Link to="/browse" className="btn btn-primary">
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Back to Browse Food</span>
          </Link>
          <Link to="/" className="btn btn-outline">
            Go to Home
          </Link>
        </div>
      </div>
    </section>
  );
}

export default PhasePlaceholder;