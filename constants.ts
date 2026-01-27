
import { MenuItem, Review, BusinessInfo } from './types';

export const BUSINESS_INFO: BusinessInfo = {
  name: "Camille's Sidewalk Cafe",
  aka: "Clark's Kitchen Catering",
  phone: "(251) 343-0200",
  address: "5817 Old Shell Rd, Mobile, AL 36608",
  website: "http://www.clarkskitchencatering.com",
  slogan: "Eat, Relax, Enjoy",
  yearsInBusiness: 30,
  hours: {
    "Mon - Fri": "7:30 am - 8:00 pm",
    "Sat": "10:00 am - 3:00 pm",
    "Sun": "11:00 am - 3:00 pm"
  }
};

export const MENU_ITEMS: MenuItem[] = [
  // Wraps
  {
    id: '1',
    name: 'Bangkok Thai Wrap',
    description: 'Fresh grilled chicken, crunchy noodles, sliced almonds, and peanut dressing in a soft spinach tortilla.',
    price: '$9.95',
    category: 'Wraps',
    image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'w2',
    name: 'Spicy Chipotle Chicken',
    description: 'Grilled chicken breast, pepper jack cheese, black beans, corn, and chipotle ranch.',
    price: '$10.25',
    category: 'Wraps',
    image: 'https://images.unsplash.com/photo-1564834724105-918b73d1b9e0?auto=format&fit=crop&w=800&q=80'
  },
  // Sandwiches
  {
    id: '2',
    name: 'Tuscany Panini',
    description: 'Grilled chicken, roasted red peppers, provolone cheese, and pesto mayo on sourdough.',
    price: '$10.50',
    category: 'Sandwiches',
    image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: '6',
    name: 'Apple Walnut Chicken Salad',
    description: 'Our signature chicken salad with crisp apples and walnuts served on a buttery croissant.',
    price: '$9.75',
    category: 'Sandwiches',
    image: 'https://images.unsplash.com/photo-1550507992-eb63ffe080e9?auto=format&fit=crop&w=800&q=80'
  },
  // Salads
  {
    id: '3',
    name: 'Napa Valley Salad',
    description: 'Spring mix, grilled chicken, grapes, apples, walnuts, and gorgonzola cheese with balsamic vinaigrette.',
    price: '$11.25',
    category: 'Salads',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 's2',
    name: 'Mediterranean Greek',
    description: 'Crisp romaine, Kalamata olives, feta cheese, cucumbers, tomatoes, and red onions with greek dressing.',
    price: '$10.95',
    category: 'Salads',
    image: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=800&q=80'
  },
  // Smoothies
  {
    id: '4',
    name: 'Mango Me Crazy',
    description: 'A refreshing blend of real mango, pineapple juice, and non-fat yogurt.',
    price: '$6.75',
    category: 'Smoothies',
    image: 'https://images.unsplash.com/photo-1505252585461-04db1eb84625?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'sm2',
    name: 'Strawberry Banana',
    description: 'Classic combination of fresh strawberries, bananas, and apple juice.',
    price: '$6.75',
    category: 'Smoothies',
    image: 'https://images.unsplash.com/photo-1623595619134-2e2e71d607e1?auto=format&fit=crop&w=800&q=80'
  },
  // Breakfast
  {
    id: '5',
    name: 'The Early Bird Wrap',
    description: 'Scrambled eggs, bacon, cheddar cheese, and salsa in a toasted flour tortilla.',
    price: '$7.50',
    category: 'Breakfast',
    image: 'https://images.unsplash.com/photo-1533089862017-ec937a4e610d?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'b2',
    name: 'Sunrise Panini',
    description: 'Egg, ham, and swiss cheese grilled to perfection on sourdough bread.',
    price: '$8.25',
    category: 'Breakfast',
    image: 'https://images.unsplash.com/photo-1525351462161-d21d2c57c0b0?auto=format&fit=crop&w=800&q=80'
  }
];

export const MOCK_REVIEWS: Review[] = [
  {
    id: '1',
    author: 'Sarah M.',
    rating: 5,
    comment: "Best wraps in Mobile! I've been coming here for years and the Bangkok Thai Wrap is legendary. The atmosphere is so cozy.",
    date: '2 weeks ago'
  },
  {
    id: '2',
    author: 'James D.',
    rating: 4,
    comment: 'Great healthy options. The smoothies are fresh and not too sweet. Perfect spot for a quick lunch break.',
    date: '1 month ago'
  },
  {
    id: '3',
    author: 'Emily R.',
    rating: 5,
    comment: 'I love their attention to detail. The Tuscany Panini is to die for, and the staff is always smiling!',
    date: '3 weeks ago'
  },
  {
    id: '4',
    author: 'Michael B.',
    rating: 5,
    comment: 'Catering service was excellent for our office party. Everyone loved the variety of sandwiches.',
    date: '2 months ago'
  }
];
