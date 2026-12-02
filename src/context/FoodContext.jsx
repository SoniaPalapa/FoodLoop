import { createContext, useContext, useMemo, useState } from 'react';
import { sampleFoods } from '../data/sampleFoods';

const FOODS_STORAGE_KEY = 'foodloop_demo_listings';

const FoodContext = createContext(null);

function readFoodsFromStorage() {
  try {
    const raw = localStorage.getItem(FOODS_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch {
    // Fall back to default sample data if storage is unavailable or invalid
  }
  return sampleFoods;
}

function saveFoodsToStorage(foodsList) {
  try {
    localStorage.setItem(FOODS_STORAGE_KEY, JSON.stringify(foodsList));
  } catch {
    // Ignore storage quota errors in restricted browsing modes
  }
}

export function formatReadableDateTime(isoDateTime) {
  if (!isoDateTime) return '';
  const date = new Date(isoDateTime);
  if (Number.isNaN(date.getTime())) return isoDateTime;

  return date.toLocaleString('en-IN', {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
}

export function FoodProvider({ children }) {
  const [foods, setFoods] = useState(() => {
    const initial = readFoodsFromStorage();
    saveFoodsToStorage(initial);
    return initial;
  });

  const addFoodListing = (foodInput, currentUser) => {
    const formattedAvailableFrom = formatReadableDateTime(foodInput.availableFrom);
    const formattedExpiresAt = formatReadableDateTime(foodInput.expiresAt);

    const newListing = {
      id: `fl-${Date.now()}`,
      donorId: currentUser.id,
      donorName: currentUser.name,
      donorType: foodInput.donorType || 'Community Donor',
      name: foodInput.name.trim(),
      description: foodInput.description.trim(),
      category: foodInput.category,
      quantity: foodInput.quantity.trim(),
      image: foodInput.image.trim(),
      location: foodInput.location.trim(),
      availableFrom: foodInput.availableFrom,
      expiresAt: foodInput.expiresAt,
      availableFromLabel: formattedAvailableFrom,
      availableUntil: formattedExpiresAt,
      allergens: foodInput.allergens.trim(),
      status: 'Available',
      createdAt: new Date().toISOString(),
    };

    const updatedFoods = [newListing, ...foods];
    setFoods(updatedFoods);
    saveFoodsToStorage(updatedFoods);

    return newListing;
  };

  const locations = useMemo(() => {
    return [...new Set(foods.map((item) => item.location))];
  }, [foods]);

  return (
    <FoodContext.Provider
      value={{
        foods,
        locations,
        addFoodListing,
      }}
    >
      {children}
    </FoodContext.Provider>
  );
}

export function useFood() {
  const context = useContext(FoodContext);
  if (!context) {
    throw new Error('useFood must be used within a FoodProvider');
  }
  return context;
}