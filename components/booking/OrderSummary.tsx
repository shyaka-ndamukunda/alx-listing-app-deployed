// components/booking/OrderSummary.tsx
import React from 'react';
import Image from 'next/image';
import { Card } from '@/components/common/Card';
import { OrderSummaryProps } from '@/interfaces';

const OrderSummary: React.FC<OrderSummaryProps> = ({ property }) => {
  return (
    <Card className="p-6 md:p-8 bg-gray-50 flex flex-col items-center">
      <h2 className="text-2xl font-bold mb-4">Booking Summary</h2>
      <div className="w-full relative h-48 mb-4">
        <Image 
          src={property.image_url} 
          alt={property.name} 
          layout="fill" 
          objectFit="cover" 
          className="rounded-lg"
        />
      </div>
      <div className="w-full text-center">
        <h3 className="text-xl font-semibold text-gray-900">{property.name}</h3>
        <p className="text-gray-600 mb-2">{property.location}</p>
        <p className="text-lg font-bold text-blue-600">${property.price.toLocaleString()}</p>
      </div>
    </Card>
  );
};

export default OrderSummary;