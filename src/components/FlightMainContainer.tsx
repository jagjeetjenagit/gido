import React from 'react';

interface FlightMainContainerProps {
  children: React.ReactNode;
}

export const FlightMainContainer: React.FC<FlightMainContainerProps> = ({ children }) => {
  return <div className="flight-main-container">{children}</div>;
};
