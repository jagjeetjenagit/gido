import React from 'react';

interface HotelCardProps {
  name: string;
  rating: number;
  price: string;
  imageUrl: string;
}

export const HotelCard: React.FC<HotelCardProps> = ({
  name,
  rating,
  price,
  imageUrl,
}) => {
  return (
    <div className="hotel-card">
      <img src={imageUrl} alt={name} />
      <h3>{name}</h3>
      <div className="rating">Rating: {rating}/5</div>
      <span className="price">{price}</span>
    </div>
  );
};
