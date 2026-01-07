import React from 'react';

interface DestinationCardProps {
  title: string;
  description: string;
  imageUrl: string;
  price?: string;
}

export const DestinationCard: React.FC<DestinationCardProps> = ({
  title,
  description,
  imageUrl,
  price,
}) => {
  return (
    <div className="destination-card">
      <img src={imageUrl} alt={title} />
      <h3>{title}</h3>
      <p>{description}</p>
      {price && <span className="price">{price}</span>}
    </div>
  );
};
