// constants.ts
import { Property } from './interfaces';

export const HERO_BG_IMAGE = '/images/Hero Background.png';

export const PROPERTIES: Property[] = [
  {
    id: '1',
    name: 'Cozy Beachfront Cottage',
    location: 'Malibu, CA',
    price: 250,
    rating: 4.8,
    image_url: '/images/image 2.png',
    tags: ['Beach', 'Cottage'],
    category: ['All', 'Beach house'],
    description: 'A charming cottage right on the beach, perfect for a relaxing getaway. Enjoy stunning ocean views and a peaceful atmosphere.',
  },
  {
    id: '2',
    name: 'Modern Downtown Apartment',
    location: 'New York, NY',
    price: 150,
    rating: 4.6,
    image_url: '/images/image 3.png',
    tags: ['City', 'Modern'],
    category: ['All', 'Apartment'],
    description: 'Stylish and modern apartment in the heart of the city. Close to all major attractions, restaurants, and public transport.',
  },
  {
    id: '3',
    name: 'Rustic Mountain Cabin',
    location: 'Aspen, CO',
    price: 180,
    rating: 4.9,
    image_url: '/images/image 4.png',
    tags: ['Mountain', 'Cabin'],
    category: ['All', 'Cabins', 'Countryside'],
    description: 'Escape to the mountains in this cozy, rustic cabin. Features a fireplace, private deck, and breathtaking forest views.',
  },
  {
    id: '4',
    name: 'Luxury Villa with Pool',
    location: 'Miami, FL',
    price: 500,
    rating: 5.0,
    image_url: '/images/image 5.png',
    tags: ['Luxury', 'Villa'],
    category: ['All', 'Villa', 'Amazing pool'],
    description: 'An exclusive villa with a private swimming pool, spacious garden, and high-end amenities. Ideal for a luxurious holiday.',
  },
  {
    id: '5',
    name: 'Secluded Forest Retreat',
    location: 'Portland, OR',
    price: 120,
    rating: 4.7,
    image_url: '/images/image 6.png',
    tags: ['Forest', 'Retreat'],
    category: ['All', 'House', 'Countryside'],
    description: 'Find tranquility in this private retreat nestled deep within the forest. Perfect for nature lovers and a peaceful escape.',
  },
  {
    id: '6',
    name: 'Sunny Coastal Condo',
    location: 'San Diego, CA',
    price: 200,
    rating: 4.5,
    image_url: '/images/image 7.png',
    tags: ['Coastal', 'Condo'],
    category: ['All', 'Apartment', 'Beach house'],
    description: 'A bright and airy condo with panoramic views of the coast. Steps away from the sand and local shops.',
  },
  {
    id: '7',
    name: 'Historic City Loft',
    location: 'Boston, MA',
    price: 160,
    rating: 4.6,
    image_url: '/images/image 8.png',
    tags: ['Historic', 'City'],
    category: ['All', 'Apartment'],
    description: 'Experience history in this beautifully preserved loft with exposed brick walls and high ceilings. Located in a vibrant historic district.',
  },
  {
    id: '8',
    name: 'Chalet with Ski-in Access',
    location: 'Whistler, BC',
    price: 300,
    rating: 4.9,
    image_url: '/images/image 9.png',
    tags: ['Ski', 'Chalet'],
    category: ['All', 'House', 'Countryside'],
    description: 'Enjoy the ultimate ski vacation with this charming chalet that offers direct access to the slopes.',
  },
  {
    id: '9',
    name: 'Lakeside Log Cabin',
    location: 'Lake Tahoe, CA',
    price: 190,
    rating: 4.8,
    image_url: '/images/image 10.png',
    tags: ['Lake', 'Cabin'],
    category: ['All', 'House', 'Lakefront'],
    description: 'A classic log cabin situated on a serene lake. Enjoy fishing, kayaking, and stunning sunset views from your private dock.',
  },
];// constants/index.ts

export const APP_NAME = "ALX Listing App";

export const HERO_BG_IMAGE = "/images/hero-bg.jpg";

export const NAVIGATION_LINKS = [
  { href: "/", label: "Home" },
  { href: "/properties", label: "Properties" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];

export const FILTER_LABELS = [
  'All',
  'Apartment',
  'House',
  'Condo',
  'Villa',
  'Townhouse',
];

export const PROPERTIES = [
  {
    "id": 1,
    "name": "Cozy Beachfront Cottage",
    "description": "A charming cottage right on the beach, perfect for a relaxing getaway. Enjoy stunning ocean views and a peaceful atmosphere.",
    "price": 250,
    "location": "Malibu, CA",
    "image_url": "/images/property-1.jpg",
    "category": ["Beachfront", "Cottage"]
  },
  {
    "id": 2,
    "name": "Modern Downtown Apartment",
    "description": "Stylish and modern apartment in the heart of the city. Close to all major attractions, restaurants, and public transport.",
    "price": 150,
    "location": "New York, NY",
    "image_url": "/images/property-2.jpg",
    "category": ["Apartment", "Urban"]
  },
  {
    "id": 3,
    "name": "Rustic Mountain Cabin",
    "description": "Escape to the mountains in this cozy, rustic cabin. Features a fireplace, private deck, and breathtaking forest views.",
    "price": 180,
    "location": "Aspen, CO",
    "image_url": "/images/property-3.jpg",
    "category": ["Cabin", "Mountain"]
  },
  {
    "id": 4,
    "name": "Luxury Villa with Pool",
    "description": "An exclusive villa with a private swimming pool, spacious garden, and high-end amenities. Ideal for a luxurious holiday.",
    "price": 500,
    "location": "Miami, FL",
    "image_url": "/images/property-4.jpg",
    "category": ["Villa", "Luxury"]
  },
  {
    "id": 5,
    "name": "Secluded Forest Retreat",
    "description": "Find tranquility in this private retreat nestled deep within the forest. Perfect for nature lovers and a peaceful escape.",
    "price": 120,
    "location": "Portland, OR",
    "image_url": "/images/property-5.jpg",
    "category": ["Cabin", "Nature"]
  },
  {
    "id": 6,
    "name": "Sunny Coastal Condo",
    "description": "A bright and airy condo with panoramic views of the coast. Steps away from the sand and local shops.",
    "price": 200,
    "location": "San Diego, CA",
    "image_url": "/images/property-6.jpg",
    "category": ["Apartment", "Beachfront"]
  },
  {
    "id": 7,
    "name": "Historic City Loft",
    "description": "Experience history in this beautifully preserved loft with exposed brick walls and high ceilings. Located in a vibrant historic district.",
    "price": 160,
    "location": "Boston, MA",
    "image_url": "/images/property-7.jpg",
    "category": ["Apartment", "Urban"]
  },
  {
    "id": 8,
    "name": "Chalet with Ski-in Access",
    "description": "Enjoy the ultimate ski vacation with this charming chalet that offers direct access to the slopes.",
    "price": 300,
    "location": "Whistler, BC",
    "image_url": "/images/property-8.jpg",
    "category": ["Chalet", "Mountain"]
  },
  {
    "id": 9,
    "name": "Lakeside Log Cabin",
    "description": "A classic log cabin situated on a serene lake. Enjoy fishing, kayaking, and stunning sunset views from your private dock.",
    "price": 190,
    "location": "Lake Tahoe, CA",
    "image_url": "/images/property-9.jpg",
    "category": ["Cabin", "Lakefront"]
  }
];