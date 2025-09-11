// components/properties/PropertyCard.tsx
import React from 'react';
import Image from 'next/image';
import { Card } from '@/components/common/Card';
import { Button } from '@/components/common/Button';
import { Property } from '@/interfaces';

interface PropertyCardProps {
  property: Property;
  onBook: (property: Property) => void;
}

const PropertyCard: React.FC<PropertyCardProps> = ({ property, onBook }) => {
  const handleBookClick = () => {
    onBook(property);
  };

  return (
    <Card className="flex flex-col h-full overflow-hidden">
      <div className="relative w-full h-48 sm:h-56 md:h-64 lg:h-72 mb-4">
        <Image
          src={property.image_url}
          alt={property.name}
          layout="fill"
          objectFit="cover"
          className="rounded-t-lg"
        />
      </div>
      <div className="flex flex-col flex-grow p-4">
        <h3 className="text-xl font-semibold text-gray-900 truncate mb-1">{property.name}</h3>
        <p className="text-sm text-gray-500 truncate mb-2">{property.location}</p>
        <p className="text-gray-700 text-sm flex-grow mb-4">{property.description}</p>
        <div className="mt-auto">
          <p className="text-lg font-bold text-blue-600 mb-2">${property.price.toLocaleString()}</p>
          <Button
            label="Book Now"
            onClick={handleBookClick}
            className="w-full"
          />
        </div>
      </div>
    </Card>
  );
};

export default PropertyCard;
