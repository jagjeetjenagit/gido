import React from 'react';

interface TripItemProps {
  destination: string;
  date: string;
  status: 'upcoming' | 'completed';
}

export const TripItem: React.FC<TripItemProps> = ({
  destination,
  date,
  status,
}) => {
  return (
    <div className={`trip-item ${status}`}>
      <h4>{destination}</h4>
      <span>{date}</span>
      <span className="status">{status}</span>
    </div>
  );
};
