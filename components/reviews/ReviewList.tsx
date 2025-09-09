// components/reviews/ReviewList.tsx
import React from 'react';
import { Card } from '@/components/common/Card';
import { Review } from '@/interfaces';

interface ReviewListProps {
  reviews: Review[];
}

const ReviewList: React.FC<ReviewListProps> = ({ reviews }) => {
  if (!reviews || reviews.length === 0) {
    return <p className="text-gray-500 text-center">No reviews yet. Be the first to leave one!</p>;
  }

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900">Reviews ({reviews.length})</h2>
      {reviews.map((review) => (
        <Card key={review.id} className="p-4">
          <div className="flex items-center mb-2">
            <div className="text-yellow-400">
              {'★'.repeat(review.rating)}
              {'☆'.repeat(5 - review.rating)}
            </div>
            <p className="text-sm text-gray-600 ml-2 font-semibold">{review.author}</p>
          </div>
          <p className="text-gray-700">{review.comment}</p>
        </Card>
      ))}
    </div>
  );
};

export default ReviewList;