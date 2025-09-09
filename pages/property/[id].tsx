// pages/property/[id].tsx
import React, { useState } from 'react';
import { useRouter } from 'next/router';
import PropertyDetail from '@/components/properties/PropertyDetail';
import BookingForm from '@/components/booking/BookingForm';
import ReviewList from '@/components/reviews/ReviewList';
import { PROPERTIES } from '@/constants';
import { Property } from '@/interfaces';

const PropertyDetailsPage = () => {
  const router = useRouter();
  const { id } = router.query;
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [bookingError, setBookingError] = useState(false);

  const property = PROPERTIES.find(p => p.id === Number(id));

  const handleBook = (property: Property) => {
    setShowBookingForm(true);
  };

  const handleBookingSuccess = (bookingId: string) => {
    setShowBookingForm(false);
    setBookingSuccess(true);
  };

  const handleBookingError = (message: string) => {
    setShowBookingForm(false);
    setBookingError(true);
  };

  const handleClose = () => {
    router.push('/properties');
  };

  if (!property) {
    return <div className="text-center mt-20">Property not found.</div>;
  }

  const reviews = [
    { id: 1, propertyId: 1, author: "Jane Doe", rating: 5, comment: "Absolutely loved this place!", createdAt: "2023-01-15T10:00:00Z" },
    { id: 2, propertyId: 1, author: "John Smith", rating: 4, comment: "Great location and very clean.", createdAt: "2023-01-18T12:30:00Z" },
  ];

  return (
    <PropertyDetail property={property} onBook={handleBook} onClose={handleClose}>
      {showBookingForm ? (
        <BookingForm onSuccess={handleBookingSuccess} onError={handleBookingError} />
      ) : (
        <>
          <ReviewList reviews={reviews} />
        </>
      )}
      {bookingSuccess && (
        <div className="mt-4 p-4 bg-green-100 text-green-700 rounded-md">
          Booking successful! Thank you.
        </div>
      )}
      {bookingError && (
        <div className="mt-4 p-4 bg-red-100 text-red-700 rounded-md">
          Booking failed. Please try again.
        </div>
      )}
    </PropertyDetail>
  );
};

export default PropertyDetailsPage;