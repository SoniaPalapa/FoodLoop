export const FOOD_CATEGORIES = [
  'Cooked Meals',
  'Bakery & Bread',
  'Fresh Produce',
  'Dairy & Eggs',
  'Packaged & Pantry',
];

export const FOOD_STATUSES = [
  'Available',
  'Claimed',
  'Collected',
  'Expired',
  'Cancelled',
];

export const SAMPLE_IMPACT_STATS = {
  isDemoData: true,
  totalListings: 148,
  completedDonations: 112,
  foodCollectedMeals: '3,450+',
  estimatedFoodSavedKg: '1,280 kg',
};

export const CATEGORY_SAMPLE_IMAGES = {
  'Cooked Meals':
    'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80',
  'Bakery & Bread':
    'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80',
  'Fresh Produce':
    'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=800&q=80',
  'Dairy & Eggs':
    'https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=800&q=80',
  'Packaged & Pantry':
    'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=800&q=80',
};

export const sampleFoods = [
  {
    id: 'fl-101',
    donorId: 'sample-donor-crust',
    name: 'Artisan Sourdough & Multigrain Loaves',
    category: 'Bakery & Bread',
    quantity: '14 loaves',
    location: 'Indiranagar, Bengaluru',
    availableUntil: 'Today, 8:30 PM',
    status: 'Available',
    donorName: 'Crust & Crumb Bakery',
    donorType: 'Bakery',
    allergens: 'Gluten, Wheat',
    description:
      'Freshly baked sourdough and multigrain loaves unsold at closing prep. Individually paper-bagged and ready for NGO or community pickup.',
    image:
      'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'fl-102',
    donorId: 'demo-donor-1',
    name: 'Vegetarian Thali Meal Boxes',
    category: 'Cooked Meals',
    quantity: '25 meal boxes',
    location: 'Koramangala, Bengaluru',
    availableUntil: 'Today, 9:00 PM',
    status: 'Available',
    donorName: 'GreenLeaf Kitchen',
    donorType: 'Restaurant',
    allergens: 'Dairy (Ghee), Nuts',
    description:
      'Hygienically packed vegetarian meals containing dal, sabzi, steamed rice, and chapatis from a corporate lunch surplus.',
    image:
      'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'fl-103',
    donorId: 'sample-donor-harvest',
    name: 'Organic Seasonal Vegetable Crate',
    category: 'Fresh Produce',
    quantity: '18 kg assorted',
    location: 'Jayanagar, Bengaluru',
    availableUntil: 'Tomorrow, 11:00 AM',
    status: 'Available',
    donorName: 'Harvest Fresh Mart',
    donorType: 'Grocery Store',
    allergens: 'None',
    description:
      'Surplus tomatoes, carrots, spinach, and bell peppers in clean crates. Slightly cosmetically imperfect but completely fresh.',
    image:
      'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'fl-104',
    donorId: 'sample-donor-roast',
    name: 'Assorted Croissants & Muffins Box',
    category: 'Bakery & Bread',
    quantity: '30 pieces',
    location: 'HSR Layout, Bengaluru',
    availableUntil: 'Today, 7:45 PM',
    status: 'Claimed',
    donorName: 'Morning Roast Cafe',
    donorType: 'Restaurant',
    allergens: 'Gluten, Dairy, Eggs',
    description:
      'Same-day butter croissants, blueberry muffins, and cinnamon rolls packed neatly in food-grade boxes.',
    image:
      'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'fl-105',
    donorId: 'sample-donor-ananya',
    name: 'Packaged Basmati Rice & Toor Dal',
    category: 'Packaged & Pantry',
    quantity: '20 kg (10 packs)',
    location: 'Whitefield, Bengaluru',
    availableUntil: 'Nov 20, 6:00 PM',
    status: 'Available',
    donorName: 'Ananya Sharma',
    donorType: 'Individual Donor',
    allergens: 'None',
    description:
      'Unopened, sealed 1 kg packs of basmati rice and yellow lentils donated ahead of a household relocation.',
    image:
      'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'fl-106',
    donorId: 'sample-donor-daily',
    name: 'Fresh Fruit Basket (Bananas & Apples)',
    category: 'Fresh Produce',
    quantity: '12 kg',
    location: 'Indiranagar, Bengaluru',
    availableUntil: 'Tomorrow, 2:00 PM',
    status: 'Available',
    donorName: 'DailyBasket Grocers',
    donorType: 'Grocery Store',
    allergens: 'None',
    description:
      'Ripe bananas and crisp apples rotated out before new stock arrives. Ideal for community shelters and schools.',
    image:
      'https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'fl-107',
    donorId: 'sample-donor-dairy',
    name: 'Chilled Milk Cartons & Fresh Paneer',
    category: 'Dairy & Eggs',
    quantity: '16 packs',
    location: 'Koramangala, Bengaluru',
    availableUntil: 'Today, 6:30 PM',
    status: 'Collected',
    donorName: 'PureDairy Express',
    donorType: 'Grocery Store',
    allergens: 'Dairy',
    description:
      'Refrigerated milk cartons and sealed paneer packs stored at 4°C, approaching short-dated retail window.',
    image:
      'https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'fl-108',
    donorId: 'sample-donor-dakshin',
    name: 'Idli & Sambar Breakfast Packs',
    category: 'Cooked Meals',
    quantity: '40 servings',
    location: 'HSR Layout, Bengaluru',
    availableUntil: 'Today, 12:30 PM',
    status: 'Available',
    donorName: 'Dakshin Spice Catering',
    donorType: 'Restaurant',
    allergens: 'Mustard Seeds',
    description:
      'Surplus freshly steamed idlis with hot sambar and coconut chutney packed in sealed containers from a morning event.',
    image:
      'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'fl-109',
    donorId: 'demo-donor-1',
    name: 'Herbed Focaccia & Lentil Soup Bowls',
    category: 'Cooked Meals',
    quantity: '12 meal combos',
    location: 'Koramangala, Bengaluru',
    availableUntil: 'Today, 7:00 PM',
    status: 'Claimed',
    donorName: 'GreenLeaf Kitchen',
    donorType: 'Restaurant',
    allergens: 'Gluten, Garlic',
    description:
      'Warm roasted lentil soup paired with rosemary focaccia slices packed from afternoon café service.',
    image:
      'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'fl-110',
    donorId: 'demo-donor-1',
    name: 'Vegetable Pulao & Raita Catering Trays',
    category: 'Cooked Meals',
    quantity: '35 servings',
    location: 'Koramangala, Bengaluru',
    availableUntil: 'Yesterday, 8:00 PM',
    status: 'Collected',
    donorName: 'GreenLeaf Kitchen',
    donorType: 'Restaurant',
    allergens: 'Dairy (Yogurt), Cashews',
    description:
      'Untouched catering trays from an evening workshop, safely collected by a local shelter volunteer.',
    image:
      'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80',
  },
];

export const SAMPLE_LOCATIONS = [
  ...new Set(sampleFoods.map((item) => item.location)),
];