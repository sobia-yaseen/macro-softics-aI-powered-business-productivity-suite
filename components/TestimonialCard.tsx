import React from 'react';
import StarRating from './StarRating';

interface TestimonialCardProps {
  quote: string;
  author: string;
  title: string;
  rating: number;
}

const TestimonialCard: React.FC<TestimonialCardProps> = ({ quote, author, title, rating }) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md border border-zinc-200 h-full flex flex-col justify-between">
      <div>
        <StarRating rating={rating} />
        <blockquote className="mt-4">
          <p className="text-zinc-600 italic">"{quote}"</p>
        </blockquote>
      </div>
      <footer className="mt-6">
        <p className="font-semibold text-zinc-900">{author}</p>
        <p className="text-sm text-zinc-500">{title}</p>
      </footer>
    </div>
  );
};

export default TestimonialCard;