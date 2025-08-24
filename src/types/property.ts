export type PropertyType = 'Apartment' | 'House' | 'Studio' | 'Villa' | 'Office';

export interface Property {
  id: string;
  name: string;
  type: PropertyType;
  price: number;
  location: string;
  description: string;
  imageUrl?: string;
  coordinates?: { lat: number; lng: number };
}
