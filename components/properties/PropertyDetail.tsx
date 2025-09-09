// components/properties/PropertyDetail.tsx
import React from 'react';
import Image from 'next/image';
import { Card } from '@/components/common/Card';
import { Button } from '@/components/common/Button';
import { Property } from '@/interfaces';

interface PropertyDetailProps {
  property: Property;
  onBook: (property: Property) => void;
  onClose: () => void;
  children: React.ReactNode;
}

const PropertyDetail: React.FC<PropertyDetailProps> = ({ property, onBook, onClose, children }) => {
  return (
    <div className="fixed inset-0 bg-gray-900 bg-opacity-75 flex items-center justify-center p-4 z-50 overflow-y-auto">
      <Card className="max-w-4xl w-full mx-auto my-8 p-6 md:p-8 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 transition-colors"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
        <div className="flex flex-col md:flex-row gap-6 md:gap-8">
          <div className="md:w-1/2">
            <div className="relative w-full h-64 sm:h-80 md:h-96 mb-6 rounded-lg overflow-hidden shadow-lg">
              <Image
                src={property.image_url}
                alt={property.name}
                layout="fill"
                objectFit="cover"
              />
            </div>
          </div>
          <div className="md:w-1/2 flex flex-col">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">{property.name}</h2>
            <p className="text-gray-600 text-lg mb-4">{property.location}</p>
            <p className="text-blue-600 text-2xl font-bold mb-4">${property.price.toLocaleString()}</p>
            <p className="text-gray-700 mb-6 flex-grow">{property.description}</p>
            
            <div className="flex flex-wrap gap-2 mb-6">
              {property.category.map((cat, index) => (
                <span key={index} className="px-3 py-1 bg-gray-200 text-gray-800 rounded-full text-sm font-medium">
                  {cat}
                </span>
              ))}
            </div>

            {children} {/* This line now renders the BookingForm and ReviewList */}
          </div>
        </div>
      </Card>
    </div>
  );
};

export default PropertyDetail;