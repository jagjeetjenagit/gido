import React from 'react';

interface HolidayCardProps {
  title: string;
  destination: string;
  duration: string;
  imageUrl: string;
}

export const HolidayCard: React.FC<HolidayCardProps> = ({
  title,
  destination,
  duration,
  imageUrl,
}) => {
  return (
    <div className="holiday-card">
      <img src={imageUrl} alt={title} />
      <h3>{title}</h3>
      <p>{destination}</p>
      <span>{duration}</span>
    </div>
  );
};
