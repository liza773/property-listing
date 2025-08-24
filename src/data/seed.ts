import type { Property } from '../types/property';

export const SEED: Property[] = [
  {
    id: 'p1',
    name: 'Skyline Apartment',
    type: 'Apartment',
    price: 85000,
    location: 'Mumbai',
    description: '2BHK near metro',
    imageUrl: 'https://images.unsplash.com/photo-1505691723518-36a5ac3b2a59',
    coordinates: { lat: 19.076, lng: 72.877 }
  },
  {
    id: 'p2',
    name: 'Beach House',
    type: 'House',
    price: 150000,
    location: 'Goa',
    description: 'Walk to the beach',
    imageUrl: 'https://images.unsplash.com/photo-1507089947368-19c1da9775ae'
  }
];
