// interfaces/index.ts

export interface Property {
  id: number;
  name: string;
  description: string;
  price: number;
  location: string;
  image_url: string;
  category: string[];
}

export interface Booking {
  id?: number;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  cardNumber: string;
  expirationDate: string;
  cvv: string;
  billingAddress: string;
  propertyId?: number;
  createdAt?: Date;
}

export interface Review {
  id: number;
  propertyId: number;
  author: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface User {
  id: number;
  name: string;
  email: string;
}

export interface ButtonProps {
  label: string;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  onClick?: () => void;
  className?: string;
  variant?: 'primary' | 'outline' | 'ghost';
  size?: 'small' | 'medium' | 'large';
}

export interface PillProps {
  label: string;
  isActive: boolean;
  onClick: () => void;
}

export interface CardProps {
  children: React.ReactNode;
  className?: string;
}

export interface OrderSummaryProps {
  property: Property;
}