import React from 'react';
import FlightCard from './FlightCard';

const FlightList = ({ flights, onBook }) => {
  if (flights.length === 0) return <p>No flights found.</p>;

  return (
    <div>
      {flights.map(flight => (
        <FlightCard key={flight.id} flight={flight} onBook={onBook} />
      ))}
    </div>
  );
};

export default FlightList;
